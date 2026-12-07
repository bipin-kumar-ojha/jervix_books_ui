import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context';
import { ROUTES } from '../../../constants';
import { SITE_CONFIG } from '../../../config';
import './Header.scss';

const DEFAULT_NAV_LINKS = [
  { label: 'Featured Book', href: '/#featured-book' },
  { label: 'Our Story', href: '/#our-story' },
  { label: "What You'll Learn", href: '/#what-youll-learn' },
  { label: 'Catalog', href: '/#catalog' },
];

function Header({
  navLinks = DEFAULT_NAV_LINKS,
  ctaLabel = 'Get Your Copy',
  ctaHref = '/#buy-now',
  brandHref = ROUTES.HOME,
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setMobileNavOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate(ROUTES.HOME);
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link
          to={brandHref}
          className="site-header__brand"
          aria-label="Jervix Publications Home"
          onClick={closeMenu}
        >
          <img
            className="site-header__logo"
            src={SITE_CONFIG.logoSrc}
            alt={SITE_CONFIG.brandName}
          />
        </Link>

        <nav
          className={`site-header__nav ${
            mobileNavOpen ? 'site-header__nav--open' : ''
          }`}
          aria-label="Primary Navigation"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="site-header__nav-link"
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}

          <div className="site-header__auth-actions">
            {isAuthenticated ? (
              <>
                <Link
                  to={ROUTES.DASHBOARD}
                  className="site-header__login-btn"
                  onClick={closeMenu}
                >
                  Dashboard ({user.fullName.split(' ')[0]})
                </Link>
                <button
                  type="button"
                  className="site-header__logout-btn"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to={ROUTES.LOGIN}
                  className="site-header__login-btn"
                  onClick={closeMenu}
                >
                  Login
                </Link>
                <a
                  href={ctaHref}
                  className="site-header__nav-cta"
                  onClick={closeMenu}
                >
                  {ctaLabel}
                </a>
              </>
            )}
          </div>
        </nav>

        <button
          type="button"
          className="site-header__menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileNavOpen}
          onClick={() => setMobileNavOpen((prev) => !prev)}
        >
          <span className="site-header__menu-line" />
          <span className="site-header__menu-line" />
        </button>
      </div>
    </header>
  );
}

export default Header;
