const SESSION_KEY = 'elitevestbull_visitor_session';
const API_BASE = 'https://api.ElitevestBull.com/api/tracking/beacon/';

function getSessionKey() {
  let key = sessionStorage.getItem(SESSION_KEY);
  if (!key) {
    key = crypto.randomUUID?.() || `sess_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    sessionStorage.setItem(SESSION_KEY, key);
  }
  return key;
}

let pageEnteredAt = Date.now();
let lastPath = typeof window !== 'undefined' ? window.location.pathname : '/';

function sendBeacon(payload) {
  const body = JSON.stringify({
    session_key: getSessionKey(),
    referrer: document.referrer || '',
    ...payload,
  });
  if (navigator.sendBeacon) {
    navigator.sendBeacon(API_BASE, new Blob([body], { type: 'application/json' }));
    return;
  }
  fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: true,
  }).catch(() => {});
}

export function trackPageView(path) {
  const now = Date.now();
  const duration = Math.round((now - pageEnteredAt) / 1000);
  if (lastPath && lastPath !== path && duration > 0) {
    sendBeacon({
      event: 'pageview',
      path: lastPath,
      duration_seconds: duration,
    });
  }
  pageEnteredAt = now;
  lastPath = path;
  sendBeacon({ event: 'pageview', path, duration_seconds: 0 });
}

export function trackLeave() {
  const duration = Math.round((Date.now() - pageEnteredAt) / 1000);
  sendBeacon({
    event: 'leave',
    path: lastPath,
    duration_seconds: duration,
  });
}

export function initVisitorTracking() {
  if (typeof window === 'undefined') return () => {};
  trackPageView(window.location.pathname);
  const onLeave = () => trackLeave();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') onLeave();
  });
  window.addEventListener('pagehide', onLeave);
  return onLeave;
}

