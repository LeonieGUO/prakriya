import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpenText,
  ExternalLink,
  Eye,
  EyeOff,
  FolderOpen,
  Headphones,
  Music2,
  Play,
  Repeat,
  Volume2,
} from 'lucide-react';
import {
  buildSoundCloudEmbedUrl,
  MST_INTRO_TRACKS,
  MST_LESSON_AUDIO,
  ROUTLEDGE_SAMUELS_AUDIO_URL,
  SAMUELS_UNIT_TRACKS,
  SHAMBHALA_DISC1_PLAYLIST,
  SHAMBHALA_DISC2_PLAYLIST,
  UNIT_TO_MST_LESSONS,
  type MstLessonAudio,
  type SamuelsTrackRef,
} from '../data/lhasa_textbook_audio';

export interface MstDialogueLine {
  speaker: string;
  tib: string;
  wylie: string;
  lhasa: string;
  zh: string;
}

export interface MstDialogueEntry {
  lesson: number;
  titleTib: string;
  titleEn: string;
  titleZh: string;
  sceneZh: string;
  lines: MstDialogueLine[];
}

interface LocalSamuelsAudioStatus {
  available: boolean;
  files: string[];
}

let mstDialoguesCache: Record<number, MstDialogueEntry> | null = null;
let mstDialoguesPromise: Promise<Record<number, MstDialogueEntry>> | null = null;

function useMstDialogues(): Record<number, MstDialogueEntry> {
  const [map, setMap] = useState<Record<number, MstDialogueEntry>>(() => mstDialoguesCache || {});

  useEffect(() => {
    if (mstDialoguesCache) {
      setMap(mstDialoguesCache);
      return;
    }
    if (!mstDialoguesPromise) {
      mstDialoguesPromise = fetch('./textbook_corpora/mst_dialogues.json')
        .then(async (res) => {
          if (!res.ok) return {};
          const data = (await res.json()) as { lessons?: MstDialogueEntry[] };
          const dict: Record<number, MstDialogueEntry> = {};
          for (const item of data.lessons || []) {
            dict[item.lesson] = item;
          }
          mstDialoguesCache = dict;
          return dict;
        })
        .catch(() => ({}));
    }
    let cancelled = false;
    void mstDialoguesPromise.then((d) => {
      if (!cancelled) setMap(d);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return map;
}

function useLocalSamuelsAudio(): LocalSamuelsAudioStatus {
  const [status, setStatus] = useState<LocalSamuelsAudioStatus>({ available: false, files: [] });

  useEffect(() => {
    let cancelled = false;
    fetch('./api/lhasa-audio/status')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled && d?.ok && Array.isArray(d.files)) {
          setStatus({ available: d.files.length > 0, files: d.files });
        }
      })
      .catch(() => {
        // static mode or offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return status;
}

function findMatchingLocalFile(files: string[], cd: number, track: number): string | null {
  const pad2 = String(track).padStart(2, '0');
  const candidates = [
    new RegExp(`(?:cd|audio|disc)[\\s_-]*0?${cd}[\\s_-]*(?:track|tr|t)?[\\s_-]*0?${track}\\b`, 'i'),
    new RegExp(`^0?${cd}[\\s_-]+0?${track}\\b`, 'i'),
    new RegExp(`(?:track|tr)[\\s_-]*0?${track}\\b`, 'i'),
    new RegExp(`^${pad2}[\\s._-]`, 'i'),
  ];
  for (const re of candidates) {
    const found = files.find((f) => re.test(f));
    if (found) return found;
  }
  return null;
}

function LocalMp3ShadowPlayer({
  src,
  label,
}: {
  src: string;
  label: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [rate, setRate] = useState<number>(1.0);
  const [loop, setLoop] = useState<boolean>(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
      audioRef.current.loop = loop;
    }
  }, [rate, loop, src]);

  return (
    <div
      className="rounded-xl p-3 space-y-2"
      style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--success-border)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
        <span className="font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--emerald)' }}>
          <Volume2 className="w-3.5 h-3.5" />
          <span>{label}</span>
        </span>
        <div className="flex items-center gap-1">
          {[0.65, 0.8, 1.0, 1.15].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRate(r)}
              className="px-2 py-0.5 rounded text-[11px] font-mono cursor-pointer"
              style={{
                backgroundColor: rate === r ? 'var(--success-soft)' : 'var(--bg-subtle)',
                color: rate === r ? 'var(--emerald)' : 'var(--text-muted)',
              }}
            >
              {r}x
            </button>
          ))}
          <button
            type="button"
            onClick={() => setLoop((v) => !v)}
            className="px-2 py-0.5 rounded text-[11px] inline-flex items-center gap-1 cursor-pointer"
            style={{
              backgroundColor: loop ? 'var(--accent-soft)' : 'var(--bg-subtle)',
              color: loop ? 'var(--accent)' : 'var(--text-muted)',
            }}
            title="循環跟讀"
          >
            <Repeat className="w-3 h-3" />
            <span>循環</span>
          </button>
        </div>
      </div>
      <audio ref={audioRef} controls preload="none" src={src} className="w-full h-9" />
    </div>
  );
}

/**
 * Reusable single MST Lesson Card: pairs Shambhala official Normal & Slow SoundCloud studio tracks
 * directly with the lesson's Tibetan Unicode + Lhasa phonetic + Chinese dialogue text.
 */
export function MstLessonAudioDialogueCard({
  lessonAudio,
  dialogue,
  fontCssClass = 'tib-uchen',
  onOpenReader,
}: {
  lessonAudio: MstLessonAudio;
  dialogue?: MstDialogueEntry;
  fontCssClass?: string;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const [selectedTrackIdx, setSelectedTrackIdx] = useState(0);
  const [playerLoaded, setPlayerLoaded] = useState(true);
  const [hideZh, setHideZh] = useState(false);
  const [showWylie, setShowWylie] = useState(false);
  const [revealedIdx, setRevealedIdx] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setSelectedTrackIdx(0);
    setPlayerLoaded(true);
    setRevealedIdx({});
  }, [lessonAudio.lesson]);

  const activeTrack = lessonAudio.tracks[selectedTrackIdx] || lessonAudio.tracks[0];

  return (
    <div
      className="paper-card rounded-2xl p-4 sm:p-5 space-y-4"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
            <span
              className="font-mono font-semibold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1"
              style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)' }}
            >
              <Headphones className="w-3 h-3" />
              <span>MST 第 {lessonAudio.lesson} 課 · 官方原音</span>
            </span>
            <span style={{ color: 'var(--text-muted)' }}>
              Tournadre &amp; Dorje《Manual of Standard Tibetan》p.{lessonAudio.readerPage}
            </span>
          </div>
          {dialogue ? (
            <>
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h4 className="text-[15.5px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  {dialogue.titleZh}
                </h4>
                <span className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                  {dialogue.titleEn}
                </span>
              </div>
              {dialogue.titleTib && (
                <div className={`${fontCssClass} text-[19px]`} style={{ color: 'var(--emerald)' }}>
                  {dialogue.titleTib}
                </div>
              )}
              {dialogue.sceneZh && (
                <p className="text-[12.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
                  {dialogue.sceneZh}
                </p>
              )}
            </>
          ) : (
            <h4 className="text-[15px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
              Manual of Standard Tibetan · Lesson {lessonAudio.lesson}
            </h4>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {dialogue && dialogue.lines.length > 0 && (
            <>
              <button
                type="button"
                onClick={() => {
                  setHideZh((v) => !v);
                  setRevealedIdx({});
                }}
                className="soft-cta px-2.5 py-1 text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                {hideZh ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                <span>{hideZh ? '顯示中文' : '遮中文練聽力'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowWylie((v) => !v)}
                className="ghost-btn px-2.5 py-1 text-[11.5px] cursor-pointer"
                style={{ border: '1px solid var(--border-hairline)' }}
              >
                {showWylie ? '隱藏 Wylie' : '顯示 Wylie'}
              </button>
            </>
          )}
          {onOpenReader && (
            <button
              type="button"
              onClick={() => onOpenReader('book-lh-tournadre', lessonAudio.readerPage)}
              className="soft-cta px-2.5 py-1 text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <BookOpenText className="w-3 h-3" />
              <span>原書 p.{lessonAudio.readerPage}</span>
            </button>
          )}
        </div>
      </div>

      {/* Track selector (Normal Speed vs Slow Speed) + Official Shambhala SoundCloud Player */}
      {lessonAudio.tracks.length > 0 && activeTrack && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {lessonAudio.tracks.map((tr, idx) => {
                const active = idx === selectedTrackIdx;
                return (
                  <button
                    key={tr.id}
                    type="button"
                    onClick={() => {
                      setSelectedTrackIdx(idx);
                      setPlayerLoaded(true);
                    }}
                    className="px-3 py-1 rounded-full text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? tr.isSlow
                          ? 'var(--accent-soft)'
                          : 'var(--success-soft)'
                        : 'var(--bg-subtle)',
                      color: active
                        ? tr.isSlow
                          ? 'var(--accent)'
                          : 'var(--emerald)'
                        : 'var(--text-secondary)',
                      border: `1px solid ${
                        active
                          ? tr.isSlow
                            ? 'var(--border-accent)'
                            : 'var(--success-border)'
                          : 'var(--border-hairline)'
                      }`,
                    }}
                  >
                    <Play className="w-3 h-3" />
                    <span>{tr.labelZh}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-[11px]">
              <a
                href={activeTrack.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
                style={{ color: 'var(--text-muted)' }}
              >
                <span>Shambhala SoundCloud</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              {lessonAudio.mandalaUrl && (
                <a
                  href={lessonAudio.mandalaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span>UVa 備用音檔</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>

          {playerLoaded && (
            <div
              className="rounded-xl overflow-hidden"
              style={{ border: '1px solid var(--border-hairline)', backgroundColor: 'var(--bg-subtle)' }}
            >
              <iframe
                key={activeTrack.url}
                title={`MST Lesson ${lessonAudio.lesson} - ${activeTrack.labelZh}`}
                width="100%"
                height="112"
                scrolling="no"
                frameBorder="no"
                allow="autoplay"
                src={buildSoundCloudEmbedUrl(activeTrack.url)}
              />
            </div>
          )}
        </div>
      )}

      {/* Editorial Conversational Script (Synced with Shambhala Official Audio) */}
      {dialogue && dialogue.lines.length > 0 && (() => {
        const speakers = Array.from(new Set(dialogue.lines.map((l) => l.speaker)));
        return (
          <div
            className="rounded-2xl divide-y overflow-hidden"
            style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
          >
            {dialogue.lines.map((line, i) => {
              const speakerIdx = speakers.indexOf(line.speaker);
              const accent = speakerIdx % 2 === 0 ? 'var(--emerald)' : 'var(--accent)';
              const showTranslation = !hideZh || Boolean(revealedIdx[i]);
              return (
                <div
                  key={i}
                  onClick={() => hideZh && setRevealedIdx((p) => ({ ...p, [i]: !p[i] }))}
                  className={`px-4 py-3.5 flex items-start gap-3.5 ${hideZh ? 'cursor-pointer' : ''}`}
                  style={{
                    borderColor: 'var(--border-hairline)',
                    borderLeft: `3px solid ${accent}`,
                    backgroundColor: speakerIdx % 2 === 1 ? 'rgba(255, 255, 255, 0.018)' : 'transparent',
                  }}
                >
                  <div className="w-20 sm:w-24 shrink-0 pt-1">
                    <span className="text-[11.5px] font-semibold block truncate" style={{ color: accent }}>
                      {line.speaker}
                    </span>
                    <span className="font-mono text-[10px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      #{String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className={`${fontCssClass} text-[21px] leading-relaxed`} style={{ color: 'var(--text-primary)' }}>
                      {line.tib}
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-[12.5px]">
                      <span className="font-mono font-medium" style={{ color: accent }}>
                        {line.lhasa}
                      </span>
                      {showWylie && line.wylie && (
                        <span className="iast-text text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                          {line.wylie}
                        </span>
                      )}
                    </div>
                    {showTranslation ? (
                      <div className="text-[13.5px] leading-relaxed pt-0.5" style={{ color: 'var(--text-secondary)' }}>
                        {line.zh}
                      </div>
                    ) : (
                      <div className="text-[11.5px] italic pt-0.5" style={{ color: 'var(--text-muted)' }}>
                        點擊核對中文譯文…
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })()}
    </div>
  );
}

/**
 * Unit-Level Companion Audio & Dialogue Panel
 * Embedded directly inside each Spoken Lhasa Tibetan Unit (bo-lh-u01..bo-lh-u15)
 * right alongside the Samuels Dialogue card.
 */
export function UnitLhasaAudioPanel({
  unitId,
  fontCssClass = 'tib-uchen',
  onOpenReader,
}: {
  unitId: string;
  fontCssClass?: string;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const mstDialogues = useMstDialogues();
  const localSamuels = useLocalSamuelsAudio();
  const [activeIntroIdx, setActiveIntroIdx] = useState(0);

  const samuelsTracks: SamuelsTrackRef[] = SAMUELS_UNIT_TRACKS[unitId] || [];
  const mstNums = UNIT_TO_MST_LESSONS[unitId] || [];
  const mstItems = useMemo(
    () =>
      mstNums
        .map((n) => MST_LESSON_AUDIO.find((m) => m.lesson === n))
        .filter((x): x is MstLessonAudio => Boolean(x)),
    [mstNums],
  );

  return (
    <div className="space-y-4">
      {/* 1. Samuels Official Track Map + Automatic Local MP3 Player */}
      {samuelsTracks.length > 0 && (
        <div
          className="paper-card rounded-2xl p-4 sm:p-5 space-y-3"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5">
              <div className="text-[13.5px] font-semibold inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                <Music2 className="w-4 h-4" style={{ color: 'var(--emerald)' }} />
                <span>Samuels《Colloquial Tibetan》本課原版錄音軌號</span>
              </div>
              <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                {localSamuels.available
                  ? `已偵測到本機音檔資料夾（共 ${localSamuels.files.length} 軌），支援 0.65x–1.15x 慢速跟讀與循環。`
                  : 'Routledge 免費伴隨音檔（將下載的 MP3 放入 data/lhasa_audio/samuels/ 即自動內嵌播放）'}
              </div>
            </div>
            <a
              href={ROUTLEDGE_SAMUELS_AUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="soft-cta px-3 py-1 text-[11.5px] font-medium inline-flex items-center gap-1"
            >
              <span>Routledge 官方音檔頁</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="flex flex-wrap gap-2">
            {samuelsTracks.map((tr) => {
              const matchedFile = localSamuels.available
                ? findMatchingLocalFile(localSamuels.files, tr.cd, tr.track)
                : null;
              return (
                <div key={tr.id} className={matchedFile ? 'w-full' : ''}>
                  {matchedFile ? (
                    <LocalMp3ShadowPlayer
                      src={`./api/lhasa-audio/samuels/${encodeURIComponent(matchedFile)}`}
                      label={`Samuels ${tr.title}（CD${tr.cd} Track ${tr.track}）`}
                    />
                  ) : (
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[12px] font-mono"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-hairline)',
                      }}
                    >
                      <Headphones className="w-3.5 h-3.5" style={{ color: 'var(--emerald)' }} />
                      <span>
                        {tr.title} · Audio {tr.cd}, Track {tr.track}
                      </span>
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {!localSamuels.available && (
            <div
              className="rounded-xl px-3.5 py-2.5 text-[12px] leading-relaxed flex items-start gap-2"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
            >
              <FolderOpen className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
              <span>
                註：Routledge 伴隨音檔站（<code className="font-mono">routledgetextbooks.com</code>）若偶發維護，從官網取得免費 MP3 後放入本機{' '}
                <code className="font-mono">data/lhasa_audio/samuels/</code>（如 <code className="font-mono">CD1_Track15.mp3</code>），重新整理即自動出現內建變速播放器；下方已直接內嵌{' '}
                <strong style={{ color: 'var(--text-primary)' }}>Tournadre &amp; Dorje《MST》官方常速＋慢速母語錄音</strong>，可直接點擊聆聽！
              </span>
            </div>
          )}
        </div>
      )}

      {/* 2. Unit 1 Special: MST Official Introduction Phonology & Tone Audio Tracks (1-01..1-10) */}
      {unitId === 'bo-lh-u01' && (
        <div className="paper-card rounded-2xl p-4 sm:p-5 space-y-3.5">
          <div className="space-y-1">
            <div className="text-[11.5px] font-mono font-semibold" style={{ color: 'var(--emerald)' }}>
              Tournadre &amp; Dorje《Manual of Standard Tibetan》官方母語語音導論（10 軌）
            </div>
            <h3 className="text-[15.5px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
              拉薩口語三十字母、高低聲調與音節拼讀原音示範
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {MST_INTRO_TRACKS.map((tr, idx) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => setActiveIntroIdx(idx)}
                className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                style={{
                  backgroundColor: activeIntroIdx === idx ? 'var(--success-soft)' : 'var(--bg-subtle)',
                  color: activeIntroIdx === idx ? 'var(--emerald)' : 'var(--text-secondary)',
                  border: `1px solid ${activeIntroIdx === idx ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                }}
              >
                導論 1-{String(idx + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
          <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border-hairline)' }}>
            <iframe
              key={MST_INTRO_TRACKS[activeIntroIdx].url}
              title={MST_INTRO_TRACKS[activeIntroIdx].labelZh}
              width="100%"
              height="112"
              scrolling="no"
              frameBorder="no"
              allow="autoplay"
              src={buildSoundCloudEmbedUrl(MST_INTRO_TRACKS[activeIntroIdx].url)}
            />
          </div>
        </div>
      )}

      {/* 3. Matched MST Lesson Dialogues + Official Shambhala Normal/Slow Audio Players */}
      {mstItems.length > 0 && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[15px] font-semibold m-0 inline-flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Headphones className="w-4 h-4" style={{ color: 'var(--emerald)' }} />
              <span>配套 MST 原版對話課文與母語音頻（Tournadre &amp; Dorje · 常速／慢速）</span>
            </h3>
          </div>
          {mstItems.map((m) => (
            <MstLessonAudioDialogueCard
              key={m.lesson}
              lessonAudio={m}
              dialogue={mstDialogues[m.lesson]}
              fontCssClass={fontCssClass}
              onOpenReader={onOpenReader}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Full 41-Lesson MST Audio & Dialogue Studio (Tab ④ inside SpokenTibetanStudioView)
 */
export function MstFullAudioStudio({
  fontCssClass = 'tib-uchen',
  onOpenReader,
}: {
  fontCssClass?: string;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const mstDialogues = useMstDialogues();
  const [selectedLesson, setSelectedLesson] = useState<number>(1);
  const [mode, setMode] = useState<'lessons' | 'intro'>('lessons');
  const [introIdx, setIntroIdx] = useState(0);

  const activeLessonAudio =
    MST_LESSON_AUDIO.find((m) => m.lesson === selectedLesson) || MST_LESSON_AUDIO[0];

  return (
    <div className="space-y-4">
      <div className="paper-card rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="text-[16px] font-semibold m-0 inline-flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Headphones className="w-4 h-4" style={{ color: 'var(--emerald)' }} />
              <span>《Manual of Standard Tibetan》全 41 課官方母語錄音與課文工坊</span>
            </h3>
            <p className="text-[12px] m-0" style={{ color: 'var(--text-muted)' }}>
              完整串聯 Shambhala Publications 官方 SoundCloud（導論 10 軌 ＋ 第 1–41 課 78 軌常速／慢速錄音）與原書藏文／拉薩音標／中文課文。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
            <a
              href={SHAMBHALA_DISC1_PLAYLIST}
              target="_blank"
              rel="noopener noreferrer"
              className="soft-cta px-2.5 py-1 inline-flex items-center gap-1"
            >
              <span>Disc 1 全集</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={SHAMBHALA_DISC2_PLAYLIST}
              target="_blank"
              rel="noopener noreferrer"
              className="soft-cta px-2.5 py-1 inline-flex items-center gap-1"
            >
              <span>Disc 2 全集</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('lessons')}
            className="px-3 py-1 rounded-full text-[12px] font-medium cursor-pointer"
            style={{
              backgroundColor: mode === 'lessons' ? 'var(--success-soft)' : 'var(--bg-subtle)',
              color: mode === 'lessons' ? 'var(--emerald)' : 'var(--text-secondary)',
              border: `1px solid ${mode === 'lessons' ? 'var(--success-border)' : 'var(--border-hairline)'}`,
            }}
          >
            第 1–41 課對話與課文（78 軌）
          </button>
          <button
            type="button"
            onClick={() => setMode('intro')}
            className="px-3 py-1 rounded-full text-[12px] font-medium cursor-pointer"
            style={{
              backgroundColor: mode === 'intro' ? 'var(--success-soft)' : 'var(--bg-subtle)',
              color: mode === 'intro' ? 'var(--emerald)' : 'var(--text-secondary)',
              border: `1px solid ${mode === 'intro' ? 'var(--success-border)' : 'var(--border-hairline)'}`,
            }}
          >
            語音導論（聲母・韻母・聲調 10 軌）
          </button>
        </div>

        {mode === 'lessons' ? (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {MST_LESSON_AUDIO.map((m) => {
              const active = m.lesson === selectedLesson;
              const d = mstDialogues[m.lesson];
              return (
                <button
                  key={m.lesson}
                  type="button"
                  onClick={() => setSelectedLesson(m.lesson)}
                  title={d ? `L${m.lesson}: ${d.titleZh} (${d.titleEn})` : `Lesson ${m.lesson}`}
                  className="px-2.5 py-1 rounded-lg text-[12px] font-mono cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--success-soft)' : 'var(--bg-subtle)',
                    color: active ? 'var(--emerald)' : 'var(--text-secondary)',
                    border: `1px solid ${active ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                  }}
                >
                  L{String(m.lesson).padStart(2, '0')}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {MST_INTRO_TRACKS.map((tr, idx) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => setIntroIdx(idx)}
                className="px-2.5 py-1 rounded-lg text-[12px] font-mono cursor-pointer"
                style={{
                  backgroundColor: introIdx === idx ? 'var(--success-soft)' : 'var(--bg-subtle)',
                  color: introIdx === idx ? 'var(--emerald)' : 'var(--text-secondary)',
                  border: `1px solid ${introIdx === idx ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                }}
              >
                Intro 1-{String(idx + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
        )}
      </div>

      {mode === 'lessons' ? (
        <MstLessonAudioDialogueCard
          lessonAudio={activeLessonAudio}
          dialogue={mstDialogues[activeLessonAudio.lesson]}
          fontCssClass={fontCssClass}
          onOpenReader={onOpenReader}
        />
      ) : (
        <div className="paper-card rounded-2xl p-5 space-y-3">
          <div className="text-[14.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            {MST_INTRO_TRACKS[introIdx].labelZh}
          </div>
          <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border-hairline)' }}>
            <iframe
              key={MST_INTRO_TRACKS[introIdx].url}
              title={MST_INTRO_TRACKS[introIdx].labelZh}
              width="100%"
              height="120"
              scrolling="no"
              frameBorder="no"
              allow="autoplay"
              src={buildSoundCloudEmbedUrl(MST_INTRO_TRACKS[introIdx].url)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
