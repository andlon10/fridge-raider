import { Link, Outlet } from '@tanstack/react-router';
import SoupKitchenIcon from '@mui/icons-material/SoupKitchen';

import { PageTabs } from './PageTabs';

export function RootLayout() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="app-navbar-shell">
        <div className="app-navbar">
          <Link to="/" className="app-navbar-home" aria-label="Go to home page">
            <SoupKitchenIcon className="app-navbar-icon" fontSize="small" aria-hidden="true" />
            <span className="app-navbar-title">Fridge Raider</span>
          </Link>
          <PageTabs />
        </div>
      </header>
      <main id="main-content" className="app-shell" tabIndex={-1}>
        <Outlet />
      </main>
    </>
  );
}
