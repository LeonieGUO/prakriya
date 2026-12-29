#import <Foundation/Foundation.h>
#import <PDFKit/PDFKit.h>
#import <Vision/Vision.h>
#import <CoreGraphics/CoreGraphics.h>

static NSString *ocrCGImage(CGImageRef img, NSArray<NSString *> *langs) {
    if (!img) return @"";
    VNRecognizeTextRequest *req = [[VNRecognizeTextRequest alloc] init];
    req.recognitionLevel = VNRequestTextRecognitionLevelAccurate;
    req.recognitionLanguages = langs;
    req.usesLanguageCorrection = YES;
    VNImageRequestHandler *handler = [[VNImageRequestHandler alloc] initWithCGImage:img options:@{}];
    NSError *err = nil;
    [handler performRequests:@[req] error:&err];
    if (err || !req.results) return @"";

    // Sort observations top-to-bottom (Vision origin is bottom-left), then left-to-right
    NSArray<VNRecognizedTextObservation *> *sorted = [req.results sortedArrayUsingComparator:^NSComparisonResult(VNRecognizedTextObservation *a, VNRecognizedTextObservation *b) {
        CGFloat ay = a.boundingBox.origin.y + a.boundingBox.size.height * 0.5;
        CGFloat by = b.boundingBox.origin.y + b.boundingBox.size.height * 0.5;
        if (fabs(ay - by) > 0.012) {
            return (ay > by) ? NSOrderedAscending : NSOrderedDescending;
        }
        return (a.boundingBox.origin.x < b.boundingBox.origin.x) ? NSOrderedAscending : NSOrderedDescending;
    }];

    NSMutableArray<NSString *> *lines = [NSMutableArray arrayWithCapacity:sorted.count];
    for (VNRecognizedTextObservation *obs in sorted) {
        VNRecognizedText *top = [[obs topCandidates:1] firstObject];
        if (top && top.string.length > 0) {
            [lines addObject:top.string];
        }
    }
    return [lines componentsJoinedByString:@"\n"];
}

static CGImageRef renderPdfPageRegion(PDFPage *page, CGRect mediaRect, CGRect cropRect, CGFloat scale) {
    size_t w = (size_t)MAX(1.0, round(cropRect.size.width * scale));
    size_t h = (size_t)MAX(1.0, round(cropRect.size.height * scale));
    // Cap huge scans at ~2400px on longest side for fast, crisp OCR
    CGFloat maxDim = (CGFloat)MAX(w, h);
    if (maxDim > 2400.0) {
        CGFloat factor = 2400.0 / maxDim;
        scale *= factor;
        w = (size_t)MAX(1.0, round(cropRect.size.width * scale));
        h = (size_t)MAX(1.0, round(cropRect.size.height * scale));
    }
    CGColorSpaceRef cs = CGColorSpaceCreateDeviceRGB();
    CGContextRef ctx = CGBitmapContextCreate(NULL, w, h, 8, 0, cs, kCGImageAlphaPremultipliedLast);
    if (!ctx) {
        CGColorSpaceRelease(cs);
        return NULL;
    }
    CGContextSetRGBFillColor(ctx, 1.0, 1.0, 1.0, 1.0);
    CGContextFillRect(ctx, CGRectMake(0, 0, (CGFloat)w, (CGFloat)h));
    CGContextScaleCTM(ctx, scale, scale);
    CGContextTranslateCTM(ctx, -cropRect.origin.x, -cropRect.origin.y);
    [page drawWithBox:kPDFDisplayBoxMediaBox toContext:ctx];
    CGImageRef img = CGBitmapContextCreateImage(ctx);
    CGContextRelease(ctx);
    CGColorSpaceRelease(cs);
    return img;
}

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        if (argc < 4) {
            fprintf(stderr, "Usage: %s <pdf_path> <out_json_path> <lang_mode: en|zh> [max_threads]\n", argv[0]);
            return 1;
        }
        NSString *pdfPath = [NSString stringWithUTF8String:argv[1]];
        NSString *outPath = [NSString stringWithUTF8String:argv[2]];
        NSString *langMode = [NSString stringWithUTF8String:argv[3]];
        int maxThreads = (argc >= 5) ? MAX(1, MIN(8, atoi(argv[4]))) : 4;

        NSArray<NSString *> *langs = [langMode isEqualToString:@"zh"]
            ? @[@"zh-Hant", @"zh-Hans", @"en-US"]
            : @[@"en-US", @"de-DE"];

        PDFDocument *doc = [[PDFDocument alloc] initWithURL:[NSURL fileURLWithPath:pdfPath]];
        if (!doc) {
            fprintf(stderr, "ERROR: Failed to open PDF: %s\n", argv[1]);
            return 1;
        }

        NSInteger pageCount = doc.pageCount;
        fprintf(stderr, "[OCR] %s | %ld pages | lang=%s | threads=%d\n",
                [[pdfPath lastPathComponent] UTF8String], (long)pageCount, [langMode UTF8String], maxThreads);

        NSMutableArray<NSString *> *results = [NSMutableArray arrayWithCapacity:pageCount];
        for (NSInteger i = 0; i < pageCount; i++) [results addObject:@""];

        // PDFKit rendering is safest per-page with a lock around page.draw, while Vision runs concurrently
        NSLock *pdfLock = [[NSLock alloc] init];
        NSLock *resLock = [[NSLock alloc] init];
        __block NSInteger completed = 0;
        dispatch_semaphore_t sem = dispatch_semaphore_create(maxThreads);
        dispatch_queue_t q = dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0);
        dispatch_group_t grp = dispatch_group_create();

        for (NSInteger idx = 0; idx < pageCount; idx++) {
            dispatch_semaphore_wait(sem, DISPATCH_TIME_FOREVER);
            dispatch_group_async(grp, q, ^{
                @autoreleasepool {
                    CGImageRef imgLeft = NULL;
                    CGImageRef imgRight = NULL;
                    BOOL isSpread = NO;

                    [pdfLock lock];
                    PDFPage *page = [doc pageAtIndex:idx];
                    if (page) {
                        CGRect rect = [page boundsForBox:kPDFDisplayBoxMediaBox];
                        CGFloat aspect = rect.size.width / MAX(1.0, rect.size.height);
                        // Scale dynamically: small PDF points (595x842) -> 2.2x; huge scanned points (3112x2501) -> 1.0x
                        CGFloat baseScale = (rect.size.height < 1200.0) ? 2.2 : 1.0;
                        if (aspect > 1.15) {
                            isSpread = YES;
                            CGRect leftCrop = CGRectMake(rect.origin.x, rect.origin.y, rect.size.width * 0.505, rect.size.height);
                            CGRect rightCrop = CGRectMake(rect.origin.x + rect.size.width * 0.495, rect.origin.y, rect.size.width * 0.505, rect.size.height);
                            imgLeft = renderPdfPageRegion(page, rect, leftCrop, baseScale);
                            imgRight = renderPdfPageRegion(page, rect, rightCrop, baseScale);
                        } else {
                            imgLeft = renderPdfPageRegion(page, rect, rect, baseScale);
                        }
                    }
                    [pdfLock unlock];

                    NSString *pageText = @"";
                    if (isSpread) {
                        NSString *tL = ocrCGImage(imgLeft, langs);
                        NSString *tR = ocrCGImage(imgRight, langs);
                        if (tL.length > 0 && tR.length > 0) {
                            pageText = [NSString stringWithFormat:@"%@\n\n%@", tL, tR];
                        } else {
                            pageText = tL.length > 0 ? tL : tR;
                        }
                    } else {
                        pageText = ocrCGImage(imgLeft, langs);
                    }

                    if (imgLeft) CGImageRelease(imgLeft);
                    if (imgRight) CGImageRelease(imgRight);

                    [resLock lock];
                    results[idx] = pageText ?: @"";
                    completed++;
                    if (completed % 25 == 0 || completed == pageCount) {
                        fprintf(stderr, "  progress: %ld / %ld pages\n", (long)completed, (long)pageCount);
                    }
                    [resLock unlock];
                }
                dispatch_semaphore_signal(sem);
            });
        }

        dispatch_group_wait(grp, DISPATCH_TIME_FOREVER);

        NSDictionary *payload = @{
            @"pdfPath": [pdfPath lastPathComponent],
            @"totalPages": @(pageCount),
            @"langMode": langMode,
            @"pages": results
        };
        NSError *jsonErr = nil;
        NSData *jsonData = [NSJSONSerialization dataWithJSONObject:payload options:0 error:&jsonErr];
        if (jsonErr || !jsonData) {
            fprintf(stderr, "ERROR serializing JSON: %s\n", [[jsonErr localizedDescription] UTF8String]);
            return 1;
        }
        [jsonData writeToFile:outPath atomically:YES];
        fprintf(stderr, "[DONE] Saved %ld OCR pages to %s\n", (long)pageCount, [outPath UTF8String]);
    }
    return 0;
}
