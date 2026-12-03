import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider, useLang } from './context/LanguageContext';
import SiteHeader from './components/layout/SiteHeader';
import SiteFooter from './components/layout/SiteFooter';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

/**
 * Scrolls to the in-page anchor carried in the URL (#quote, #capability, #insights)
 * and resets to the top on ordinary route changes.
 */
function RouteScroll() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname, location.hash, location.key]);

  return null;
}

function SkipLink() {
  const { t } = useLang();
  return (
    <a className="skip-link" href="#main">
      {t.nav.skip}
    </a>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <SkipLink />
        <RouteScroll />
        <SiteHeader />
        <main id="main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <SiteFooter />
      </BrowserRouter>
    </LanguageProvider>
  );
}
