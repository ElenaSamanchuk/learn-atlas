import { Link, useParams } from 'react-router-dom';
import { chapterManifest } from '../lib/chapters';
import { isChapterComplete } from '../lib/progress';

type ChapterSidebarProps = {
  trackId: string;
  currentChapterId?: string;
};

export function ChapterSidebar({ trackId, currentChapterId }: ChapterSidebarProps) {
  const params = useParams();
  const activeId = currentChapterId ?? params.chapterId;

  return (
    <aside className="glass-panel p-4">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
        Главы HTML
      </p>
      <ol className="space-y-1">
        {chapterManifest.map((chapter, index) => {
          const complete = isChapterComplete(chapter.id);
          const isActive = chapter.id === activeId;

          return (
            <li key={chapter.id}>
              <Link
                to={`/${trackId}/${chapter.id}`}
                className={`flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                  isActive
                    ? 'bg-accent-soft text-accent'
                    : 'text-muted hover:bg-elevated hover:text-ink'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                    complete
                      ? 'bg-accent text-page'
                      : isActive
                        ? 'border border-accent/50 text-accent'
                        : 'border border-line text-muted'
                  }`}
                  aria-hidden
                >
                  {complete ? '✓' : index + 1}
                </span>
                <span className="leading-snug">{chapter.title}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
