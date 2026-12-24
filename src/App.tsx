import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LegalModal } from './components/LegalModal';
import type { LegalDoc } from './components/LegalModal';
import { PageBanner } from './components/PageBanner';
import { routes } from './config/routes';
import { Home } from './pages/Home';

const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const ProjectDetail = lazy(() =>
  import('./pages/ProjectDetail').then((m) => ({ default: m.ProjectDetail }))
);
const Services = lazy(() => import('./pages/Services').then((m) => ({ default: m.Services })));
const Standard = lazy(() => import('./pages/Standard').then((m) => ({ default: m.Standard })));

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

function NotFound() {
  return (
    <PageBanner
      index="404"
      label="Not Found"
      title="THIS PAGE DOES NOT EXIST."
      lead="The address may have moved. Return to the studio homepage to continue."
    >
      <div style={{ marginTop: 36 }}>
        <a className="btn" href="/">
          Back to home
        </a>
      </div>
    </PageBanner>
  );
}

export function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDoc | null>(null);
  const closeLegal = useCallback(() => setLegalDoc(null), []);

  return (
    <BrowserRouter>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main-content">
        <Suspense fallback={<div style={{ minHeight: '60vh' }} aria-hidden="true" />}>
          <Routes>
            <Route path={routes.home} element={<Home />} />
            <Route path={routes.about} element={<About />} />
            <Route path={routes.services} element={<Services />} />
            <Route path={routes.standard} element={<Standard />} />
            <Route path={routes.contact} element={<Contact />} />
            <Route path="/w/:slug" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer onOpenLegal={setLegalDoc} />
      <LegalModal doc={legalDoc} onClose={closeLegal} />
    </BrowserRouter>
  );
}

export default App;
