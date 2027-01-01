import { useState, useCallback, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MusicPlayer from '@/components/MusicPlayer';
import HomePage from '@/pages/HomePage';
import BusinessUnitPage from '@/pages/BusinessUnitPage';
import EscuelaPage from '@/pages/EscuelaPage';
import { businessUnits } from '@/data/businessUnits';
import { SITE_URL, homeSeo, unitSeo, pageSeo } from '@/data/seo';

type Route =
  | { page: 'home' }
  | { page: 'escuela' }
  | { page: 'unit'; unitId: number };

function parseLocation(): Route {
  // Compatibilidad con enlaces viejos: #/unidad/3 -> /unidad/climatizacion-hvac
  const hash = window.location.hash;
  if (hash.startsWith('#/unidad/')) {
    const id = parseInt(hash.replace('#/unidad/', ''));
    const unit = businessUnits.find((u) => u.id === id);
    if (unit) {
      window.history.replaceState(null, '', `/unidad/${unit.slug}`);
      return { page: 'unit', unitId: unit.id };
    }
  }
  if (/^\/escuela-de-oficios\/?$/.test(window.location.pathname)) return { page: 'escuela' };
  const m = window.location.pathname.match(/^\/unidad\/([^/]+)\/?$/);
  if (m) {
    const key = decodeURIComponent(m[1]);
    const unit = businessUnits.find((u) => u.slug === key || String(u.id) === key);
    if (unit) return { page: 'unit', unitId: unit.id };
  }
  return { page: 'home' };
}

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

function applySeo(route: Route) {
  let title = homeSeo.title;
  let description = homeSeo.description;
  let url = `${SITE_URL}/`;
  if (route.page === 'unit') {
    const unit = businessUnits.find((u) => u.id === route.unitId);
    if (unit && unitSeo[unit.slug]) {
      title = unitSeo[unit.slug].title;
      description = unitSeo[unit.slug].description;
      url = `${SITE_URL}/unidad/${unit.slug}`;
    }
  }
  if (route.page === 'escuela' && pageSeo['escuela-de-oficios']) {
    title = pageSeo['escuela-de-oficios'].title;
    description = pageSeo['escuela-de-oficios'].description;
    url = `${SITE_URL}/escuela-de-oficios`;
  }
  document.title = title;
  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', url);
  setMeta('link[rel="canonical"]', 'href', url);
}

export default function App() {
  const [route, setRoute] = useState<Route>(parseLocation());

  useEffect(() => {
    const handle = () => setRoute(parseLocation());
    window.addEventListener('popstate', handle);
    window.addEventListener('hashchange', handle);
    return () => {
      window.removeEventListener('popstate', handle);
      window.removeEventListener('hashchange', handle);
    };
  }, []);

  useEffect(() => {
    applySeo(route);
  }, [route]);

  const navigateHome = useCallback((_page: 'home', section?: string) => {
    if (section) {
      window.history.pushState(null, '', `/${section}`);
      setRoute({ page: 'home' });
      setTimeout(() => {
        const el = document.querySelector(section);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.history.pushState(null, '', '/');
      setRoute({ page: 'home' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateUnit = useCallback((unitId: number) => {
    const unit = businessUnits.find((u) => u.id === unitId);
    window.history.pushState(null, '', `/unidad/${unit ? unit.slug : unitId}`);
    setRoute({ page: 'unit', unitId });
  }, []);

  const navigateHomeFromUnit = useCallback(() => {
    window.history.pushState(null, '', '/');
    setRoute({ page: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header onNavigate={navigateHome} />
      <div className="flex-1">
        {route.page === 'escuela' ? (
          <EscuelaPage onNavigateHome={navigateHomeFromUnit} />
        ) : route.page === 'home' ? (
          <HomePage
            onNavigate={navigateHome}
            onNavigateUnit={navigateUnit}
          />
        ) : (
          <BusinessUnitPage
            unitId={route.unitId}
            onNavigateHome={navigateHomeFromUnit}
          />
        )}
      </div>
      <Footer onNavigate={navigateHome} />
      <MusicPlayer />
    </div>
  );
}
