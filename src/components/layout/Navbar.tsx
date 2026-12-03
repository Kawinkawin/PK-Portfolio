import { useEffect, useState, type MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { CONTACT_DETAILS, NAV_ITEMS } from '../../config/site';
import { useTheme } from '../../context/ThemeContext';
import { EASE_DRAWER, SPRING_SNAPPY } from '../../motion/tokens';
import './Navbar.css';

interface NavbarProps {
  activeSection: string;
  isScrolled: boolean;
}

export function Navbar({ activeSection, isScrolled }: NavbarProps) {
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    event.preventDefault();
    setMenuOpen(false);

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
    <header className={`navbar${isScrolled ? ' scrolled' : ''}`}>
      <div className="container nav-container">
        <a
          href="#home"
          className="nav-logo"
          aria-label="Kawin Prabhakaran — Home"
          onClick={(e) => handleLinkClick(e, '#home', 'home')}
        >
          <span className="logo-mark" aria-hidden="true">
            PK
          </span>
          <span className="logo-wordmark">Kawin Prabhakaran</span>
        </a>

        <nav aria-label="Main navigation" className="nav-desktop">
          <ul className="nav-menu">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id && location.pathname === '/';
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`nav-link${isActive ? ' active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleLinkClick(e, item.href, item.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav-active-pill"
                        transition={SPRING_SNAPPY}
                      />
                    )}
                    <span className="nav-link-text">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <a
            href={CONTACT_DETAILS.resumeUrl}
            className="btn btn-secondary nav-resume-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fas fa-file-alt" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <motion.button
            type="button"
            className="theme-toggle"
            id="themeToggle"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            whileTap={{ scale: 0.96 }}
            onClick={toggleTheme}
          >
            <i className={`fas ${isDark ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true" />
            <span className="theme-toggle-label">{isDark ? 'Light' : 'Dark'}</span>
          </motion.button>

          <motion.button
            type="button"
            className={`nav-toggle${menuOpen ? ' active' : ''}`}
            id="navToggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobileNavDrawer"
            whileTap={{ scale: 0.96 }}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`} aria-hidden="true" />
          </motion.button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        className="nav-scroll-progress"
        aria-hidden="true"
        style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }}
      />

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobileNavDrawer"
            className="nav-mobile-drawer"
            aria-label="Mobile navigation"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_DRAWER }}
          >
            <div className="container">
              <ul className="nav-mobile-list">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id && location.pathname === '/';
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        className={`nav-mobile-link${isActive ? ' active' : ''}`}
                        onClick={(e) => handleLinkClick(e, item.href, item.id)}
                      >
                        <span>{item.label}</span>
                        <i className="fas fa-arrow-right" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
