import React from 'react';
import './Footer.scss';

const DEFAULT_FOOTER_LINKS = [
  { label: 'Featured Book', href: '#featured-book' },
  { label: 'Our Story', href: '#our-story' },
  { label: "What You'll Learn", href: '#what-youll-learn' },
  { label: "What's Included", href: '#whats-included' },
  { label: 'Buy Book', href: '#buy-now' },
];

function Footer({
  links = DEFAULT_FOOTER_LINKS,
  contactEmail = 'info@jervix.com',
}) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <span className="site-footer__brand-name">Jervix Publications</span>
          <p className="site-footer__brand-text">
            Creating high-quality, practical, and inspiring books that help
            readers learn, grow, and achieve their goals.
          </p>
        </div>

        <div className="site-footer__links">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="site-footer__link"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="site-footer__meta">
          <span>{contactEmail}</span>
          <span>&copy; {new Date().getFullYear()} Jervix Publications.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
