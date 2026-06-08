import { Link, useRouterState } from '@tanstack/react-router';

const routes = [
  { path: '/', label: 'Home' },
  { path: '/builder', label: 'Recipe Builder' },
  { path: '/history', label: 'History' },
] as const;

export function PageTabs() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const isActive = (path: '/' | '/builder' | '/history') => pathname === path;

  return (
    <nav className="page-tabs" aria-label="Primary">
      <ul className="page-tabs-list">
        {routes.map((route) => {
          const active = isActive(route.path);

          return (
            <li key={route.path}>
              <Link
                to={route.path}
                className={active ? 'page-tab active' : 'page-tab'}
                aria-current={active ? 'page' : undefined}
              >
                {route.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
