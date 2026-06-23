import { Link } from 'react-router-dom';
import type { Chapter } from '../types';

type ChapterNavProps = {
  trackId: string;
  prev?: Chapter;
  next?: Chapter;
};

export function ChapterNav({ trackId, prev, next }: ChapterNavProps) {
  return (
    <nav
      className="mt-12 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:items-stretch sm:justify-between"
      aria-label="Переход между главами"
    >
      {prev ? (
        <Link
          to={`/${trackId}/${prev.id}`}
          className="btn-ghost flex-1 justify-start text-left sm:max-w-[48%]"
        >
          <span className="block text-xs text-muted">← Предыдущая</span>
          <span className="block truncate font-medium text-ink">{prev.title}</span>
        </Link>
      ) : (
        <div className="hidden flex-1 sm:block" />
      )}

      {next ? (
        <Link
          to={`/${trackId}/${next.id}`}
          className="btn-ghost flex-1 justify-end text-right sm:max-w-[48%]"
        >
          <span className="block text-xs text-muted">Следующая →</span>
          <span className="block truncate font-medium text-ink">{next.title}</span>
        </Link>
      ) : (
        <Link to={`/${trackId}`} className="btn-primary sm:ml-auto">
          К списку глав
        </Link>
      )}
    </nav>
  );
}
