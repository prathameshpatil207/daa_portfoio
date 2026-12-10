import { NavLink, useLocation } from 'react-router-dom';
import { THEORY_ROUTES, LAB_ROUTES } from '../data/routes';

export default function Layout({ children }) {
  const location = useLocation();

  const isTheory = location.pathname.startsWith('/theory');
  const isLab = location.pathname.startsWith('/lab');
  const activeTopics = isLab ? LAB_ROUTES : isTheory ? THEORY_ROUTES : [];

  return (
    <div className="app-shell">
      {activeTopics.length > 0 && (
        <header className="top-navbar">
          <nav className="navbar-topics" aria-label="Topic navigation">
            <div className="navbar-topics-inner">
              {activeTopics.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `topic-tab ${isActive ? 'active' : ''}`}
                >
                  {item.shortTitle}
                </NavLink>
              ))}
            </div>
          </nav>
        </header>
      )}

      <main className="main-area">{children}</main>
    </div>
  );
}
