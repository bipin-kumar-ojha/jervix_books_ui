import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants';
import { SITE_CONFIG } from '../../config';
import './AuthLayout.scss';

const AUTH_BENEFITS = [
  'Access your purchased Jervix eBooks & chapter toolkits',
  'Build & customize ATS-friendly resumes with curated themes',
  'Discover featured & upcoming career publications',
];

function AuthLayout({ children }) {
  return (
    <div className="auth-layout">
      <aside className="auth-layout__brand-panel">
        <Link
          to={ROUTES.HOME}
          className="auth-layout__back-link"
          aria-label="Back to Jervix Publications home"
        >
          &larr; Back to Home
        </Link>

        <div className="auth-layout__brand-body">
          <div className="auth-layout__logo-card">
            <img
              className="auth-layout__logo"
              src={SITE_CONFIG.logoSrc}
              alt={SITE_CONFIG.brandName}
            />
          </div>

          <span className="auth-layout__eyebrow">READER PORTAL</span>
          <h1 className="auth-layout__headline">{SITE_CONFIG.motto}</h1>
          <p className="auth-layout__subcopy">
            Sign in or create your Jervix Publications account to access your
            eBook library and build ATS-ready resumes.
          </p>

          <ul className="auth-layout__benefits">
            {AUTH_BENEFITS.map((benefit) => (
              <li key={benefit} className="auth-layout__benefit-item">
                <span className="auth-layout__benefit-dot" aria-hidden="true">
                  &#10003;
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="auth-layout__footer-note">
          {SITE_CONFIG.brandName} &middot; {SITE_CONFIG.contactEmail}
        </p>
      </aside>

      <main className="auth-layout__form-panel">
        <div className="auth-layout__form-container">{children}</div>
      </main>
    </div>
  );
}

export default AuthLayout;
