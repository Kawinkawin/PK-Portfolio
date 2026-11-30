import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { NAV_ITEMS } from '../../config/site';
import { useScrollNavigation } from '../../hooks/useScrollNavigation';
import { BackToTop } from '../common/BackToTop';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

const ParticleCanvas = lazy(() =>
  import('../common/ParticleCanvas').then((m) => ({ default: m.ParticleCanvas }))
);

export function MainLayout() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const { activeSection, isScrolled, showBackToTop } = useScrollNavigation(sectionIds);
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowParticles(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {showParticles && (
        <Suspense fallback={null}>
          <ParticleCanvas />
        </Suspense>
      )}
      <Navbar activeSection={activeSection} isScrolled={isScrolled} />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BackToTop visible={showBackToTop} />
    </>
  );
}
