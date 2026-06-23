import { Link, Navigate, useParams } from 'react-router-dom';
import { ChapterSidebar } from '../components/ChapterSidebar';
import { chapterManifest } from '../lib/chapters';
import { countCompleted, isChapterComplete, progressPercent } from '../lib/progress';
import { getTrack } from '../lib/tracks';

export function TrackPage() {
  const { trackId = 'html' } = useParams();
  const track = getTrack(trackId);

  if (!track) {
    return <Navigate to="/" replace />;
  }

  if (track.status === 'soon') {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <p className="text-4xl" aria-hidden>
          {track.icon}
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold text-ink">{track.title}</h1>
        <p className="mt-3 text-muted">{track.description}</p>
        <p className="mt-6 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-muted">
          Этот трек ещё в разработке. Пока доступен HTML‑курс.
        </p>
        <Link to="/html" className="btn-primary mt-8 inline-flex">
          Перейти к HTML
        </Link>
      </main>
    );
  }

  const chapterIds = track.chapterIds ?? [];
  const completed = countCompleted(chapterIds);
  const percent = progressPercent(chapterIds);
  const firstIncomplete = chapterManifest.find((chapter) => !isChapterComplete(chapter.id));

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            Трек · {track.title}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            {track.subtitle}
          </h1>
          <p className="mt-3 text-muted">{track.description}</p>
        </div>

        <div className="glass-panel min-w-[240px] p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Прогресс</span>
            <span className="font-semibold text-ink">
              {completed}/{chapterIds.length}
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-elevated">
            <div
              className="h-full rounded-full bg-accent transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>
          <Link
            to={`/${trackId}/${(firstIncomplete ?? chapterManifest[0]).id}`}
            className="btn-primary mt-4 w-full"
          >
            {completed === 0 ? 'Начать обучение' : 'Продолжить'}
          </Link>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <ChapterSidebar trackId={trackId} />

        <section className="space-y-4">
          {chapterManifest.map((chapter, index) => {
            const done = isChapterComplete(chapter.id);
            return (
              <article
                key={chapter.id}
                className="glass-panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">
                    {chapter.eyebrow}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-semibold text-ink">
                    <Link
                      to={`/${trackId}/${chapter.id}`}
                      className="hover:text-accent"
                    >
                      {chapter.title}
                    </Link>
                  </h2>
                  {chapter.duration && (
                    <p className="mt-1 text-sm text-muted">≈ {chapter.duration}</p>
                  )}
                  <p
                    className="mt-2 line-clamp-2 text-sm text-muted"
                    dangerouslySetInnerHTML={{ __html: chapter.lede }}
                  />
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {done && (
                    <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
                      Пройдено
                    </span>
                  )}
                  <Link to={`/${trackId}/${chapter.id}`} className="btn-ghost">
                    Глава {index + 1} →
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
