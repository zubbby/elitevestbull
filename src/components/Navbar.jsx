import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon, LogOut, Menu, X } from 'lucide-react';
import { Icon } from '@iconify/react';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import './Navbar.css';

const Navbar = ({ theme, toggleTheme }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { path: '/', label: 'Home', icon: 'mdi:home-outline' },
    { path: '/plans', label: 'Plans', icon: 'mdi:chart-timeline-variant' },
    { path: '/about', label: 'About', icon: 'mdi:domain' },
    { path: '/services', label: 'Services', icon: 'mdi:briefcase-outline' },
    { path: '/security', label: 'Security', icon: 'mdi:shield-check-outline' },
    { path: '/testimonials', label: 'Clients', icon: 'mdi:account-group-outline' },
    { path: '/contact', label: 'Contact', icon: 'mdi:email-outline' },
  ];

  return (
    <div className="navbar-wrapper">
      <nav className={`navbar ${scrolled || isMenuOpen ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <a href="https://evalrexportfolio.com" className="navbar-brand">
            <Logo size={30} variant="full" />
          </a>

          {/* Desktop Menu */}
          <div className="navbar-menu">
            {navLinks.map(link => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                <span className="nav-link-with-icon">
                  <Icon icon={link.icon} width={16} height={16} aria-hidden="true" />
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="navbar-actions flex items-center gap-2">
            <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <div className="navbar-actions-desktop items-center gap-3">
              {user ? (
                <>
                  <Link to="/dashboard" className="btn btn-primary" style={{padding: '0.5rem 1.15rem', fontSize: '0.85rem'}}>Dashboard</Link>
                  <button onClick={logout} className="btn-icon text-danger" title="Logout">
                    <LogOut size={17} />
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="nav-link font-medium">Log In</Link>
                  <Link to="/register" className="btn btn-primary" style={{padding: '0.5rem 1.15rem', fontSize: '0.85rem'}}>Open account</Link>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button className="mobile-toggle" onClick={toggleMenu}>
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <div className={`mobile-menu-dropdown ${isMenuOpen ? 'open' : ''}`}>
          <div className="mobile-menu-inner">
            {navLinks.map(link => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                <span className="nav-link-with-icon">
                  <Icon icon={link.icon} width={18} height={18} aria-hidden="true" />
                  {link.label}
                </span>
              </Link>
            ))}
            <div className="mobile-menu-footer">
              {user ? (
                <>
                  <Link to="/dashboard" className="btn btn-primary w-full">Dashboard</Link>
                  <button onClick={logout} className="flex items-center justify-center gap-2 text-danger font-medium p-3">
                    <LogOut size={17} /> Log Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline w-full">Log In</Link>
                  <Link to="/register" className="btn btn-primary w-full">Open account</Link>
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
