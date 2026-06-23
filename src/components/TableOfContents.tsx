import type { TocItem } from '../types';

type TableOfContentsProps = {
  items: TocItem[];
  activeId?: string;
};

export function TableOfContents({ items, activeId }: TableOfContentsProps) {
  return (
    <nav aria-label="Содержание главы">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
        На этой странице
      </p>
      <ol className="space-y-1">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`block rounded-lg px-3 py-2 text-sm transition ${
                  isActive
                    ? 'bg-accent-soft font-medium text-accent'
                    : 'text-muted hover:bg-elevated hover:text-ink'
                }`}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
