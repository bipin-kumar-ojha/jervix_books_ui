import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context';
import { ROUTES } from '../../constants';
import { SITE_CONFIG } from '../../config';
import './DashboardLayout.scss';

const SIDEBAR_ITEMS = [
  { label: 'Overview', to: ROUTES.DASHBOARD, end: true },
  { label: 'My Purchased Books', to: ROUTES.DASHBOARD_LIBRARY },
  { label: 'ATS Resume Builder', to: ROUTES.DASHBOARD_RESUME_BUILDER },
  { label: 'Featured & Related Books', to: ROUTES.DASHBOARD_BOOKS },
];

function DashboardLayout({ title, subtitle, actions, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.HOME);
  };

  return (
    <div className="dashboard-layout">
      <aside
        className={`dashboard-layout__sidebar ${
          sidebarOpen ? 'dashboard-layout__sidebar--open' : ''
        }`}
        aria-label="Dashboard Navigation"
      >
        <div className="dashboard-layout__brand-wrap">
          <Link
            to={ROUTES.HOME}
            className="dashboard-layout__brand"
            onClick={() => setSidebarOpen(false)}
          >
            <img
              className="dashboard-layout__logo"
              src={SITE_CONFIG.logoSrc}
              alt={SITE_CONFIG.brandName}
            />
          </Link>
          <button
            type="button"
            className="dashboard-layout__close-btn"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            &times;
          </button>
        </div>

        <nav className="dashboard-layout__nav">
          {SIDEBAR_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `dashboard-layout__nav-item ${
                  isActive ? 'dashboard-layout__nav-item--active' : ''
                }`
              }
              onClick={() => setSidebarOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="dashboard-layout__sidebar-footer">
          <div className="dashboard-layout__user-badge">
            <span className="dashboard-layout__avatar" aria-hidden="true">
              {(user?.fullName || 'J')[0].toUpperCase()}
            </span>
            <div className="dashboard-layout__user-meta">
              <strong className="dashboard-layout__user-name">
                {user?.fullName || 'Jervix Reader'}
              </strong>
              <span className="dashboard-layout__user-email">
                {user?.email}
              </span>
            </div>
          </div>

          <div className="dashboard-layout__footer-actions">
            <Link to={ROUTES.HOME} className="dashboard-layout__home-link">
              &larr; Public Website
            </Link>
            <button
              type="button"
              className="dashboard-layout__logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="dashboard-layout__main">
        <header className="dashboard-layout__topbar">
          <div className="dashboard-layout__topbar-left">
            <button
              type="button"
              className="dashboard-layout__menu-btn"
              aria-label="Open navigation menu"
              onClick={() => setSidebarOpen(true)}
            >
              &#9776;
            </button>
            <div>
              <h1 className="dashboard-layout__title">{title}</h1>
              {subtitle && (
                <p className="dashboard-layout__subtitle">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="dashboard-layout__topbar-actions">
            {actions || (
              <Link
                to={ROUTES.DASHBOARD_RESUME_BUILDER}
                className="btn btn--primary"
              >
                + Build ATS Resume
              </Link>
            )}
          </div>
        </header>

        <main className="dashboard-layout__content">{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
