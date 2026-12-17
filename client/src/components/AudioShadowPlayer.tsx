import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Repeat, Volume2, Youtube } from 'lucide-react';
import type { YouTubeRecitationItem } from '../data/sanskrit_lessons_content';
import { assetUrl } from '../utils/assetUrl';

/** Compact inline button to play a Master Bandeng MP3 directly inside vocab lists or lessons */
export function InlineAudioButton({
  src,
  label,
  speed = 1,
}: {
  src: string;
  label?: string;
  speed?: number;
}) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const resolvedSrc = assetUrl(src);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) {
      const a = new Audio(resolvedSrc);
      a.onended = () => setPlaying(false);
      a.onerror = () => setPlaying(false);
      audioRef.current = a;
    }
    const a = audioRef.current;
    a.playbackRate = speed;
    if (playing) {
      a.pause();
      a.currentTime = 0;
      setPlaying(false);
    } else {
      a.currentTime = 0;
      void a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11.5px] font-medium cursor-pointer transition-colors"
      style={{
        backgroundColor: playing ? 'var(--cta-bg-hover)' : 'var(--bg-subtle)',
        color: playing ? 'var(--accent)' : 'var(--text-secondary)',
        border: `1px solid ${playing ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
      }}
      title="播放北塔般燈法師標準發音"
    >
      {playing ? <Pause className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
      {label && <span>{label}</span>}
    </button>
  );
}

/** Academic Shadowing Audio Bar with 0.5x / 0.75x / 1.0x / 1.25x speed + Repeat Loop */
export function AcademicShadowPlayer({
  title,
  subtitle,
  src,
}: {
  title: string;
  subtitle?: string;
  src: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [looping, setLooping] = useState(false);
  const [progress, setProgress] = useState(0);
  const resolvedSrc = assetUrl(src);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.playbackRate = speed;
    a.loop = looping;
  }, [speed, looping]);

  useEffect(() => {
    setPlaying(false);
    setProgress(0);
  }, [resolvedSrc]);

  const togglePlay = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.playbackRate = speed;
      a.loop = looping;
      void a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  return (
    <div
      className="rounded-xl p-4 flex flex-col gap-3"
      style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-hairline)',
      }}
    >
      <audio
        ref={audioRef}
        src={resolvedSrc}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          if (el.duration) setProgress((el.currentTime / el.duration) * 100);
        }}
        onEnded={() => {
          if (!looping) setPlaying(false);
        }}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={togglePlay}
            className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer shrink-0 transition-transform active:scale-95"
            style={{
              backgroundColor: 'var(--cta-bg)',
              color: 'var(--accent)',
              border: '1px solid var(--border-accent)',
            }}
            aria-label={playing ? '暫停' : '播放'}
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>
          <div className="min-w-0">
            <div className="text-[13.5px] font-semibold script-safe truncate" style={{ color: 'var(--text-primary)' }}>
              {title}
            </div>
            {subtitle && (
              <div className="text-[11.5px] truncate" style={{ color: 'var(--text-muted)' }}>
                {subtitle}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="apple-segmented inline-flex items-center text-[11px]">
            {[0.5, 0.75, 1, 1.25].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                data-active={speed === s}
                className="apple-segmented-item px-2 py-0.5 font-mono cursor-pointer"
              >
                {s}x
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setLooping((v) => !v)}
            data-active={looping}
            className="ghost-btn px-2 py-1 text-[11px] inline-flex items-center gap-1 cursor-pointer"
            title="單詞／單句循環跟讀"
          >
            <Repeat className="w-3.5 h-3.5" style={{ color: looping ? 'var(--accent)' : undefined }} />
            <span>循環</span>
          </button>
        </div>
      </div>

      <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
        <div
          className="h-full rounded-full transition-all duration-150"
          style={{ width: `${progress}%`, backgroundColor: 'var(--accent)' }}
        />
      </div>
    </div>
  );
}

/** Curated Timestamped YouTube Sanskrit Recitation Player */
export function YouTubeRecitationCard({ item }: { item: YouTubeRecitationItem }) {
  const [embedOpen, setEmbedOpen] = useState(false);

  return (
    <div
      className="rounded-xl p-4 sm:p-5 space-y-3"
      style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-hairline)',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Youtube className="w-4 h-4" style={{ color: 'var(--vermilion)' }} />
            <h4 className="text-[14px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
              {item.titleZh}
            </h4>
          </div>
          <div className="text-[11.5px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
            {item.titleEn} · 格律：{item.meter} · 片段 {item.startSec}s–{item.endSec}s
          </div>
        </div>
        <button
          type="button"
          onClick={() => setEmbedOpen((v) => !v)}
          className="soft-cta px-3 py-1.5 text-[12px] font-medium cursor-pointer"
        >
          {embedOpen ? '收合播放器' : '載入 YouTube 吟誦'}
        </button>
      </div>

      {embedOpen && (
        <div className="aspect-video w-full rounded-lg overflow-hidden border" style={{ borderColor: 'var(--border-subtle)' }}>
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${item.videoId}?start=${item.startSec}&end=${item.endSec}&rel=0`}
            title={item.titleEn}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      <div className="space-y-2 pt-1">
        {item.verses.map((v, i) => (
          <div
            key={i}
            className="rounded-lg p-3 space-y-1"
            style={{ backgroundColor: 'var(--bg-subtle)' }}
          >
            <div className="devanagari-text text-[17px]" style={{ color: 'var(--text-primary)' }}>
              {v.dev}
            </div>
            <div className="iast-text text-[13.5px]" style={{ color: 'var(--accent)' }}>
              {v.iast}
            </div>
            <div className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
              {v.zh}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
