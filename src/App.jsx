import { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigationType, Navigate } from 'react-router-dom';
import mountInteractions from './lib/interactions';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import { InquiryProvider } from './components/common/Inquiry';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CategoryPage from './pages/CategoryPage';
import ProductPage from './pages/ProductPage';
import AboutPage from './pages/AboutPage';
import QualityPage from './pages/QualityPage';
import ShowroomPage from './pages/ShowroomPage';
import CasesPage from './pages/CasesPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';
import CollectionPage from './pages/CollectionPage';
import NotFoundPage from './pages/NotFoundPage';

const LISTING_ROUTE = /^\/products\/category\/[^/]+(?:\/page\/\d+)?\/?$/;
const isListing = (p) => LISTING_ROUTE.test(p);
const pageOf = (p) => {
  const m = p.match(/\/page\/(\d+)\/?$/);
  return m ? Number(m[1]) : 1;
};

// The stylesheet enables smooth scrolling site-wide for in-page anchors.
// Route changes must be instantaneous, otherwise every navigation renders a
// long, visible "scrolling up" animation.
function jumpTo(top) {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, Math.max(0, Math.round(top)));
  root.style.scrollBehavior = previous;
}

/**
 * Route-aware scroll behaviour.
 * - Real page navigation: jump straight to the top.
 * - Category / series / page switches inside the product listing: keep the
 *   reader in the grid instead of yanking them back to the hero banner.
 * - Browser back/forward: stay out of the way so native scroll restoration
 *   can put the reader back where they were.
 */
function ScrollManager() {
  const { pathname, search } = useLocation();
  const navType = useNavigationType();
  const key = pathname + search;
  const first = useRef(true);
  const prev = useRef({ pathname, key });

  useEffect(() => {
    const from = prev.current;
    prev.current = { pathname, key };

    if (first.current) { first.current = false; return; }
    if (from.key === key) return;          // StrictMode replay / no real navigation
    if (navType === 'POP') return;         // let the browser restore its own position

    if (isListing(from.pathname) && isListing(pathname)) {
      const listing = document.querySelector('[data-component="category-listing"]');
      const headerH = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--header-h')
      ) || 72;
      const anchor = listing
        ? listing.getBoundingClientRect().top + window.scrollY - headerH - 12
        : 0;

      if (pageOf(from.pathname) !== pageOf(pathname)) {
        jumpTo(anchor);                     // paging: start at the first product
      } else if (window.scrollY < anchor - 24) {
        jumpTo(anchor);                     // still up in the hero: align to the filter bar
      }
      // already browsing the grid: do not scroll at all
    } else {
      jumpTo(0);
    }
  }, [pathname, search, key, navType]);

  return null;
}

function Motion() {
  const { pathname } = useLocation();
  useEffect(() => {
    const cleanup = mountInteractions();
    return () => { if (cleanup) cleanup(); };
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <InquiryProvider>
        <div className="min-h-screen flex flex-col">
          <ScrollManager />
          <Motion />
          <a className="fr-skip" href="#main">Skip to content</a>
          <Header />
          <main id="main" className="flex-grow" style={{ minHeight: '60vh' }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/category/:slug" element={<CategoryPage />} />
              <Route path="/products/category/:slug/page/:page" element={<CategoryPage />} />
              <Route path="/products/:slug" element={<ProductPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/quality" element={<QualityPage />} />
              <Route path="/showroom" element={<ShowroomPage />} />
              <Route path="/cases" element={<CasesPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/category/:slug" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/news" element={<Navigate to="/blog" replace />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/collections/:slug" element={<CollectionPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </InquiryProvider>
    </Router>
  );
}

export default App;
