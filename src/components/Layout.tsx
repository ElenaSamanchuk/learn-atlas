import { NavLink, Outlet } from 'react-router-dom';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-accent-soft text-accent' : 'text-muted hover:text-ink'
  }`;

export function Layout() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-line bg-page/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <NavLink to="/" className="group flex items-center gap-3">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-lg text-accent"
              aria-hidden
            >
              ◈
            </span>
            <div>
              <div className="font-display text-lg font-semibold leading-tight text-ink group-hover:text-accent">
                Learn Atlas
              </div>
              <div className="text-xs text-muted">HTML · CSS · JS · Node</div>
            </div>
          </NavLink>

          <nav className="flex items-center gap-1" aria-label="Основная навигация">
            <NavLink to="/" end className={navLinkClass}>
              Треки
            </NavLink>
            <NavLink to="/html" className={navLinkClass}>
              HTML
            </NavLink>
          </nav>
        </div>
      </header>

      <Outlet />
    </div>
  );
}
