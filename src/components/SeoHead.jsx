import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  DEFAULT_KEYWORDS,
  OG_IMAGE,
  SITE_LOCALE,
  SITE_NAME,
  getSeoForPath,
} from '../content/seo';

const setMeta = (attr, key, content) => {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setLink = (rel, href, extra = {}) => {
  if (!href) return;
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
  Object.entries(extra).forEach(([k, v]) => el.setAttribute(k, v));
};

const SeoHead = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description, canonical, noindex } = getSeoForPath(pathname);

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'keywords', DEFAULT_KEYWORDS);
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    setMeta('name', 'author', SITE_NAME);
    setMeta('name', 'geo.region', 'NZ');
    setMeta('name', 'geo.placename', 'Auckland');

    setLink('canonical', canonical);

    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:locale', SITE_LOCALE);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:image', OG_IMAGE);

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', OG_IMAGE);
  }, [pathname]);

  return null;
};

export default SeoHead;
