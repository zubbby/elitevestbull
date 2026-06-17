import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import {
  LayoutDashboard, PieChart, Wallet, ArrowRightLeft,
  ArrowDownLeft, ArrowUpRight,
  Settings, Menu, LogOut, Sun, Moon, Bell, Users, X, Search, ChevronRight
} from 'lucide-react';
import Logo from './Logo';
import './DashboardLayout.css';

const navLinks = [
  {
    section: 'Main',
    items: [
      { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
      { name: 'Analytics', path: '/analytics', icon: <PieChart size={18} /> },
    ]
  },
  {
    section: 'Finance',
    items: [
      { name: 'Investments', path: '/dashboard/investments', icon: <Wallet size={18} /> },
      { name: 'Deposit', path: '/deposit', icon: <ArrowDownLeft size={18} /> },
      { name: 'Withdrawal', path: '/withdrawal', icon: <ArrowUpRight size={18} /> },
      { name: 'Transactions', path: '/dashboard/transactions', icon: <ArrowRightLeft size={18} /> },
    ]
  },
  {
    section: 'Partner',
    items: [
      { name: 'Affiliate', path: '/affiliate', icon: <Users size={18} /> },
    ]
  },
  {
    section: 'Account',
    items: [
      { name: 'Settings', path: '/dashboard/settings', icon: <Settings size={18} /> },
    ]
  }
];

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="dash-overlay"
          onClick={onClose}
        />
      )}

      <aside className={`dash-sidebar ${isOpen ? 'open' : ''}`}>
        {/* Brand */}
        <div className="dash-sidebar-brand">
          <a href="https://evalrexportfolio.com" className="dash-sidebar-brand-link" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <Logo size={28} variant="full" />
          </a>
          <button className="dash-sidebar-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="dash-nav">
          {navLinks.map((group) => (
            <div key={group.section}>
              <p className="dash-nav-section">{group.section}</p>
              {group.items.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={onClose}
                    className={`dash-nav-link ${isActive ? 'active' : ''}`}
                  >
                    <span className="link-icon">{link.icon}</span>
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Sidebar Footer - User */}
        <div className="dash-sidebar-footer">
          <div className="dash-sidebar-user">
            <div className="dash-avatar">{user?.full_name?.charAt(0) || 'U'}</div>
            <div style={{ minWidth: 0 }}>
              <p className="dash-sidebar-username">{user?.full_name || 'Investor'}</p>
              <p className="dash-sidebar-email">{user?.email}</p>
            </div>
          </div>
          <button onClick={logout} className="dash-logout-btn">
            <LogOut size={15} /> Log Out
          </button>
        </div>
      </aside>
    </>
  );
};

export const DashboardLayout = ({ children, title, theme, toggleTheme }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="dash-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="dash-main">
        {/* Top Bar */}
        <header className="dash-topbar">
          <div className="dash-topbar-left">
            <button
              className="dash-mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <h1 className="dash-topbar-title">{title}</h1>
          </div>

          <div className="dash-topbar-right">
            {toggleTheme && (
              <button onClick={toggleTheme} className="dash-topbar-btn" aria-label="Toggle theme">
                {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              </button>
            )}
            <button className="dash-topbar-btn dash-notif-btn" aria-label="Notifications">
              <Bell size={17} />
              <span className="dash-notif-dot" />
            </button>

            <div className="dash-user-chip">
              <div className="dash-avatar">{user?.full_name?.charAt(0) || 'U'}</div>
              <span className="dash-user-name">
                {user?.full_name?.split(' ')[0] || 'Investor'}
              </span>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <div className="dash-body">
          <div className="dash-body-inner">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
