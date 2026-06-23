import { Link } from 'react-router-dom';
import type { Track } from '../types';
import { countCompleted, progressPercent } from '../lib/progress';

type TrackCardProps = {
  track: Track;
};

export function TrackCard({ track }: TrackCardProps) {
  const completed =
    track.chapterIds && track.status === 'available'
      ? countCompleted(track.chapterIds)
      : 0;
  const total = track.chapterIds?.length ?? 0;
  const percent =
    track.chapterIds && track.status === 'available'
      ? progressPercent(track.chapterIds)
      : 0;

  const body = (
    <article
      className={`glass-panel group relative overflow-hidden p-6 transition ${
        track.status === 'available'
          ? 'hover:border-accent/30 hover:shadow-glow'
          : 'opacity-75'
      }`}
      style={{ borderColor: track.status === 'available' ? undefined : undefined }}
    >
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-20 blur-2xl"
        style={{ backgroundColor: track.accent }}
        aria-hidden
      />

      <div className="flex items-start justify-between gap-4">
        <span
          className="flex h-11 w-11 items-center justify-center rounded-xl text-xl"
          style={{ backgroundColor: `${track.accent}22`, color: track.accent }}
          aria-hidden
        >
          {track.icon}
        </span>
        {track.status === 'soon' ? (
          <span className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-muted">
            Скоро
          </span>
        ) : (
          <span className="rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
            {total} глав
          </span>
        )}
      </div>

      <h2 className="mt-5 font-display text-2xl font-semibold text-ink group-hover:text-accent">
        {track.title}
      </h2>
      <p className="mt-1 text-sm font-medium text-muted">{track.subtitle}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{track.description}</p>

      {track.status === 'available' && total > 0 && (
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-xs text-muted">
            <span>Прогресс</span>
            <span>
              {completed}/{total} · {percent}%
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-elevated">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${percent}%`, backgroundColor: track.accent }}
            />
          </div>
        </div>
      )}

      {track.status === 'available' && (
        <p className="mt-5 text-sm font-semibold text-accent">Открыть трек →</p>
      )}
    </article>
  );

  if (track.status === 'available') {
    return (
      <Link to={`/${track.id}`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
        {body}
      </Link>
    );
  }

  return body;
}
