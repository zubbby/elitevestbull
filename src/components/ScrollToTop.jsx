import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scroll window to top on every route change (SPA default keeps scroll position).
 */
const ScrollToTop = () => {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if (typeof window.history.scrollRestoration !== 'undefined') {
      window.history.scrollRestoration = 'manual';
    }

    if (hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, search, hash]);

  return null;
};

export default ScrollToTop;
