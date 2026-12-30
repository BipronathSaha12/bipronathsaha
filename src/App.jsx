import { Component, lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { SITE_URL, getSeoForPath } from './data/seo';

const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));

function updateMetaTag(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

function RouteEffects() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Support legacy HashRouter URLs (e.g. /#/projects -> /projects)
    if (window.location.hash && window.location.hash.startsWith('#/')) {
      const target = window.location.hash.slice(1);
      navigate(target, { replace: true });
      return;
    }

    window.scrollTo(0, 0);

    const seo = getSeoForPath(pathname);
    const canonicalUrl = `${SITE_URL}${seo.path === '/' ? '/' : seo.path}`;

    document.title = seo.title;
    updateMetaTag('meta[name="description"]', 'content', seo.description);
    updateMetaTag('link[rel="canonical"]', 'href', canonicalUrl);
    updateMetaTag('meta[property="og:title"]', 'content', seo.title);
    updateMetaTag('meta[property="og:description"]', 'content', seo.description);
    updateMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
    updateMetaTag('meta[name="twitter:title"]', 'content', seo.title);
    updateMetaTag('meta[name="twitter:description"]', 'content', seo.description);
  }, [pathname, navigate]);

  return null;
}

class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center px-4 text-center pt-16">
          <h2 className="text-2xl font-bold text-white mb-3">Failed to load this page</h2>
          <p className="text-gray-400 mb-6">Please check your connection and try reloading.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function RouteFallback() {
  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center pt-16">
      <div
        className="w-8 h-8 border-2 border-dark-700 border-t-primary-500 rounded-full animate-spin"
        role="status"
        aria-label="Loading page"
      />
    </div>
  );
}

export function AppLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}

function App() {
  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';

  return (
    <Router basename={basePath}>
      <RouteEffects />
      <AppLayout>
        <RouteErrorBoundary>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </RouteErrorBoundary>
      </AppLayout>
    </Router>
  );
}

export default App;
