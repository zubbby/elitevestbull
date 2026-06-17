import { useEffect, useRef, useState } from 'react';
import './GoogleTranslate.css';

const SCRIPT_ID = 'google-translate-script';

const LANGUAGES = [
  { label: 'English', code: 'en' },
  { label: 'Māori', code: 'mi' },
  { label: 'Chinese (Simplified)', code: 'zh-CN' },
  { label: 'Chinese (Traditional)', code: 'zh-TW' },
  { label: 'Japanese', code: 'ja' },
  { label: 'Korean', code: 'ko' },
  { label: 'French', code: 'fr' },
  { label: 'German', code: 'de' },
  { label: 'Spanish', code: 'es' },
  { label: 'Portuguese', code: 'pt' },
  { label: 'Arabic', code: 'ar' },
  { label: 'Hindi', code: 'hi' },
  { label: 'Russian', code: 'ru' },
];

const GoogleIcon = () => (
  <svg className="google-translate-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

function clearGoogTransCookies() {
  const host = window.location.hostname;
  const expires = 'Thu, 01 Jan 1970 00:00:01 GMT';
  document.cookie = `googtrans=;expires=${expires};path=/`;
  if (host) {
    document.cookie = `googtrans=;expires=${expires};path=/;domain=${host}`;
    document.cookie = `googtrans=;expires=${expires};path=/;domain=.${host}`;
  }
}

function setGoogTransCookie(langCode) {
  const host = window.location.hostname;
  const value = `/en/${langCode}`;
  document.cookie = `googtrans=${value};path=/`;
  if (host) {
    document.cookie = `googtrans=${value};path=/;domain=${host}`;
    document.cookie = `googtrans=${value};path=/;domain=.${host}`;
  }
}

const GoogleTranslate = ({ className = '' }) => {
  const wrapRef = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return;
      const el = document.getElementById('google_translate_element');
      if (!el || el.childElementCount > 0) return;
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: LANGUAGES.map((l) => l.code).join(','),
          autoDisplay: false,
        },
        'google_translate_element'
      );
    };

    if (!document.getElementById(SCRIPT_ID)) {
      const script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.src =
        'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    } else if (window.google?.translate?.TranslateElement) {
      window.googleTranslateElementInit();
    }
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const applyLanguage = (code) => {
    setOpen(false);
    if (code === 'en') {
      clearGoogTransCookies();
    } else {
      setGoogTransCookie(code);
    }
    window.location.reload();
  };

  return (
    <div ref={wrapRef} className={`google-translate-wrap ${className}`.trim()}>
      <button
        type="button"
        className="google-translate-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Translate this page"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <GoogleIcon />
        <span className="google-translate-text">Translate</span>
      </button>

      {open && (
        <ul className="google-translate-menu" role="listbox" aria-label="Choose language">
          {LANGUAGES.map((lang) => (
            <li key={lang.code} role="option">
              <button type="button" onClick={() => applyLanguage(lang.code)}>
                {lang.label}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Required for Google Translate engine; not shown in UI */}
      <div id="google_translate_element" className="google-translate-host" aria-hidden="true" />
    </div>
  );
};

export default GoogleTranslate;
