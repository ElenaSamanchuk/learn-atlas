import { useCallback, useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { ChapterNav } from '../components/ChapterNav';
import { ChapterSidebar } from '../components/ChapterSidebar';
import { ProseContent } from '../components/ProseContent';
import { TableOfContents } from '../components/TableOfContents';
import { getAdjacentChapters, getChapter } from '../lib/chapters';
import { isChapterComplete, setChapterComplete } from '../lib/progress';
import { getTrack } from '../lib/tracks';

export function ChapterPage() {
  const { trackId = 'html', chapterId = '' } = useParams();
  const track = getTrack(trackId);
  const chapter = getChapter(chapterId);
  const [complete, setComplete] = useState(() => isChapterComplete(chapterId));
  const [activeSection, setActiveSection] = useState<string>();

  const { prev, next } = getAdjacentChapters(chapterId);

  useEffect(() => {
    setComplete(isChapterComplete(chapterId));
  }, [chapterId]);

  useEffect(() => {
    if (!chapter) return;

    const sectionIds = chapter.toc.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.25, 0.5, 1] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [chapter]);

  const toggleComplete = useCallback(() => {
    const nextValue = !complete;
    setComplete(nextValue);
    setChapterComplete(chapterId, nextValue);
  }, [chapterId, complete]);

  if (!track || track.status !== 'available') {
    return <Navigate to="/" replace />;
  }

  if (!chapter) {
    return <Navigate to={`/${trackId}`} replace />;
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid gap-8 xl:grid-cols-[240px_minmax(0,1fr)_220px]">
        <div className="hidden xl:block">
          <div className="sticky top-24">
            <ChapterSidebar trackId={trackId} currentChapterId={chapterId} />
          </div>
        </div>

        <article className="min-w-0">
          <header className="mb-8 border-b border-line pb-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              {chapter.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
              {chapter.title}
            </h1>
            {chapter.duration && (
              <p className="mt-2 text-sm text-muted">Примерное время: {chapter.duration}</p>
            )}
            <p
              className="mt-4 text-lg leading-relaxed text-muted"
              dangerouslySetInnerHTML={{ __html: chapter.lede }}
            />

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={toggleComplete}
                className={complete ? 'btn-ghost' : 'btn-primary'}
              >
                {complete ? 'Снять отметку «пройдено»' : 'Отметить главу пройденной'}
              </button>
            </div>
          </header>

          <ProseContent html={chapter.bodyHtml} trackId={trackId} />

          <ChapterNav trackId={trackId} prev={prev} next={next} />
        </article>

        <aside className="hidden xl:block">
          <div className="sticky top-24">
            <TableOfContents items={chapter.toc} activeId={activeSection} />
          </div>
        </aside>
      </div>

      <details className="glass-panel mt-8 p-4 xl:hidden">
        <summary className="cursor-pointer text-sm font-medium text-ink">
          Содержание главы
        </summary>
        <div className="mt-4">
          <TableOfContents items={chapter.toc} activeId={activeSection} />
        </div>
      </details>
    </main>
  );
}
