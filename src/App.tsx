import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom';
import { ChatbotWidget } from './components/ChatbotWidget';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OrganizationSchema } from './components/OrganizationSchema';
import { PageBanner } from './components/PageBanner';
import { getLegacyPageDestination, resolveProjectSlugByToken, routes } from './config/routes';
import { projects } from './data/projects';
import { usePageMeta } from './hooks/usePageMeta';
import { Home } from './pages/Home';
import type { LegalDoc } from './components/LegalContent';

const LegalModal = lazy(() =>
  import('./components/LegalModal').then((m) => ({ default: m.LegalModal }))
);
const Legal = lazy(() => import('./pages/Legal').then((m) => ({ default: m.Legal })));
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

function PageFallback() {
  return (
    <div className="page-fallback" role="status" aria-live="polite">
      <span className="eyebrow">
        <span className="eyebrow__dot" aria-hidden="true" />
        Loading
      </span>
    </div>
  );
}

function NotFound() {
  const { pathname } = useLocation();
  usePageMeta({
    title: 'Page Not Found | NEK LABS',
    description: 'The requested page could not be found on the NEK LABS website.',
    path: pathname,
    index: false,
  });

  return (
    <PageBanner
      index="404"
      label="Not Found"
      title="THIS PAGE DOES NOT EXIST."
      lead="The address may have moved. Return to the studio homepage to continue."
    >
      <div style={{ marginTop: 36 }}>
        <a className="btn" href={routes.home}>
          Back to home
        </a>
      </div>
    </PageBanner>
  );
}

function LegacyPageRedirect() {
  const { token } = useParams<{ token: string }>();
  const destination = getLegacyPageDestination(token);
  return destination ? <Navigate to={destination} replace /> : <NotFound />;
}

function LegacyWorkRedirect() {
  const { token } = useParams<{ token: string }>();
  const slug = resolveProjectSlugByToken(
    token,
    projects.map((p) => p.slug)
  );
  return slug ? <Navigate to={routes.work(slug)} replace /> : <NotFound />;
}

export function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDoc | null>(null);
  const closeLegal = useCallback(() => setLegalDoc(null), []);

  return (
    <BrowserRouter>
      <OrganizationSchema />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main-content">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path={routes.home} element={<Home />} />
            <Route path={routes.about} element={<About />} />
            <Route path={routes.services} element={<Services />} />
            <Route path={routes.standard} element={<Standard />} />
            <Route path={routes.contact} element={<Contact />} />
            <Route path={routes.privacy} element={<Legal doc="privacy" />} />
            <Route path={routes.terms} element={<Legal doc="terms" />} />
            <Route path="/work/:slug" element={<ProjectDetail />} />
            <Route path="/p/:token" element={<LegacyPageRedirect />} />
            <Route path="/w/:token" element={<LegacyWorkRedirect />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer onOpenLegal={setLegalDoc} />
      {legalDoc && (
        <Suspense fallback={null}>
          <LegalModal doc={legalDoc} onClose={closeLegal} />
        </Suspense>
      )}
      <ChatbotWidget />
    </BrowserRouter>
  );
}

export default App;
