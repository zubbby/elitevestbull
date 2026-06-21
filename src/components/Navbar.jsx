import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon, LogOut, Menu, X, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import './Navbar.css';

const Navbar = ({ theme, toggleTheme }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCompactLogo, setIsCompactLogo] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const update = () => setIsCompactLogo(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = () => setIsMenuOpen((open) => !open);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/plans', label: 'Plans' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/security', label: 'Security' },
    { path: '/testimonials', label: 'Clients' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <div className={`navbar-wrapper${isMenuOpen ? ' navbar-wrapper--open' : ''}`}>
      {isMenuOpen && (
        <button
          type="button"
          className="mobile-menu-backdrop"
          onClick={closeMenu}
          aria-label="Close menu"
        />
      )}

      <nav
        className={`navbar navbar--capsule${isMenuOpen ? ' navbar--menu-open' : ''}`}
        aria-label="Main navigation"
      >
        <div className="navbar-inner">
          <Link to="/" className="navbar-brand" onClick={closeMenu}>
            <Logo size={isCompactLogo ? 30 : 28} variant={isCompactLogo ? 'icon' : 'full'} />
          </Link>

          <div className="navbar-menu">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="navbar-actions">
            <button
              onClick={toggleTheme}
              className="theme-toggle theme-toggle--desktop"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <div className="navbar-actions-desktop">
              {user ? (
                <>
                  <Link to="/dashboard" className="navbar-cta">
                    Dashboard
                  </Link>
                  <button onClick={logout} className="theme-toggle text-danger" title="Logout">
                    <LogOut size={16} />
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="navbar-login">
                    Log In
                  </Link>
                  <Link to="/register" className="navbar-cta">
                    <Sparkles size={14} aria-hidden="true" />
                    Open account
                  </Link>
                </>
              )}
            </div>

            <button
              type="button"
              className="mobile-toggle"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-panel"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div
          id="mobile-nav-panel"
          className={`mobile-menu-dropdown${isMenuOpen ? ' open' : ''}`}
          aria-hidden={!isMenuOpen}
        >
          <div className="mobile-menu-inner">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}

            <div className="mobile-menu-footer">
              <button
                type="button"
                onClick={toggleTheme}
                className="mobile-theme-toggle"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                {theme === 'dark' ? 'Light mode' : 'Dark mode'}
              </button>

              {user ? (
                <>
                  <Link to="/dashboard" className="navbar-cta mobile-menu-cta" onClick={closeMenu}>
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      logout();
                    }}
                    className="mobile-logout-btn"
                  >
                    <LogOut size={17} /> Log Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="mkt-btn mkt-btn--outline mobile-menu-cta" onClick={closeMenu}>
                    Log In
                  </Link>
                  <Link to="/register" className="navbar-cta mobile-menu-cta" onClick={closeMenu}>
                    <Sparkles size={14} aria-hidden="true" />
                    Open account
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
