import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import mountInteractions from './lib/interactions';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import CategoryPage from './pages/CategoryPage';
import ProductPage from './pages/ProductPage';
import AboutPage from './pages/AboutPage';
import QualityPage from './pages/QualityPage';
import ShowroomPage from './pages/ShowroomPage';
import CasesPage from './pages/CasesPage';
import NewsPage from './pages/NewsPage';
import ContactPage from './pages/ContactPage';
import CollectionPage from './pages/CollectionPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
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
      <div className="min-h-screen flex flex-col">
        <ScrollToTop />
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
            <Route path="/news" element={<NewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/collections/:slug" element={<CollectionPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
