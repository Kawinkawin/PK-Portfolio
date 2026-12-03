import { Outlet } from 'react-router-dom';
import { TRACKED_SECTION_IDS } from '../../config/site';
import { useScrollNavigation } from '../../hooks/useScrollNavigation';
import { BackToTop } from '../common/BackToTop';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function MainLayout() {
  const { activeSection, isScrolled, showBackToTop } = useScrollNavigation(TRACKED_SECTION_IDS);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar activeSection={activeSection} isScrolled={isScrolled} />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <BackToTop visible={showBackToTop} />
    </>
  );
}
