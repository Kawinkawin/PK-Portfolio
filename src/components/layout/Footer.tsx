import type { MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CONTACT_DETAILS, FOOTER_LINKS, SOCIAL_LINKS } from '../../config/site';
import './Footer.css';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleFooterClick = (event: MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    event.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/${href}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="hairline-grid footer-grid">
          <div className="hairline-cell footer-brand-cell">
            <div className="footer-brand-top">
              <span className="logo-mark" aria-hidden="true">
                PK
              </span>
              <div>
                <p className="footer-brand-name">Kawin Prabhakaran</p>
                <p className="footer-brand-role">AI/ML Engineer · Teceze Ltd</p>
              </div>
            </div>
            <p className="footer-summary">
              RAG pipelines, LLM workflow tooling, Model Context Protocol (MCP) integrations, and
              Python backend systems.
            </p>
          </div>

          <div className="hairline-cell footer-nav-cell">
            <h3 className="footer-col-title">Sections</h3>
            <ul className="footer-link-list">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="footer-link"
                    onClick={(e) => handleFooterClick(e, link.href, link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/about" className="footer-link">
                  Full Biography
                </Link>
              </li>
            </ul>
          </div>

          <div className="hairline-cell footer-connect-cell">
            <h3 className="footer-col-title">Direct &amp; Profiles</h3>
            <ul className="footer-link-list">
              <li>
                <a href={`mailto:${CONTACT_DETAILS.email}`} className="footer-link">
                  {CONTACT_DETAILS.email}
                </a>
              </li>
              <li>
                <a href={CONTACT_DETAILS.phoneHref} className="footer-link">
                  {CONTACT_DETAILS.phoneDisplay}
                </a>
              </li>
              {SOCIAL_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Kawin Prabhakaran. All rights reserved.</p>
          <p className="footer-location">{CONTACT_DETAILS.location}</p>
        </div>
      </div>
    </footer>
  );
}
