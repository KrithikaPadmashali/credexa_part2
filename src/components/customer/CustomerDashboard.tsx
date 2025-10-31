import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { Home, Package, Briefcase, Calculator, Settings, LogOut } from 'lucide-react';

// Customer navigation items
const navItems = [
  { icon: Home, label: 'Dashboard', path: '/customer' },
  { icon: Package, label: 'Products', path: '/customer/products' },
  { icon: Briefcase, label: 'My FDs', path: '/customer/my-fds' },
  { icon: Calculator, label: 'Calculator', path: '/customer/calculator' },
];

export default function CustomerDashboard() {
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [dropdownOpen]);

  return (
    <div className="customer-dashboard">
      <style>{`
        /* Use CredexaHome dark purple theme */
        .customer-dashboard {
          min-height: 100vh;
          background: linear-gradient(180deg, #140131ff 0%, #2b073aff 100%);
          color: #e6eef9;
        }

        .top-navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.54), rgba(255, 255, 255, 0.13));
          border-bottom: 1px solid rgba(31, 30, 31, 0.69);
          position: sticky;
          top: 0;
          z-index: 1000;
          backdrop-filter: blur(10px);
        }

        .navbar-left {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1.25rem;
          font-weight: 700;
          color: #fff;
          text-decoration: none;
        }

        .brand img {
          height: 32px;
          width: auto;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          color: rgba(230,238,249,0.9);
          text-decoration: none;
          border-radius: 8px;
          transition: all 0.3s ease;
          font-weight: 500;
        }

        .nav-link:hover {
          background: rgba(69, 4, 93, 0.4);
          color: #fff;
        }

        .nav-link.active {
          background: linear-gradient(90deg, rgba(149, 9, 243, 0.65), rgba(79,195,220,0.06));
          color: #ffffffff;
          box-shadow: inset 0 0 20px rgba(212, 197, 250, 0.23);
        }

        .profile-menu {
          position: relative;
        }

        .profile-trigger {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem;
          cursor: pointer;
          border-radius: 8px;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .profile-trigger:hover {
          background: rgba(70, 0, 98, 0.83);
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg,#7C3AED,#4FC3DC);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }

        .profile-info {
          text-align: left;
        }

        .profile-name {
          font-weight: 500;
          color: #ffffffff;
          font-size: 0.875rem;
        }

        .profile-role {
          font-size: 0.75rem;
          color: #bcc3cfff;
        }

        .dropdown-menu {
          position: absolute;
          top: calc(100% + 0.5rem);
          right: 0;
          background: linear-gradient(180deg,#0f0720,#12071a);
          border-radius: 8px;
          box-shadow: 0 10px 30px rgba(7, 7, 7, 0.63);
          padding: 0.5rem;
          min-width: 220px;
          transform-origin: top right;
          animation: slideDown 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid rgba(124,58,237,0.08);
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          color: rgba(230,238,249,0.9);
          text-decoration: none;
          border-radius: 6px;
          transition: all 0.12s ease;
          cursor: pointer;
        }

        .dropdown-item:hover {
          background: rgba(124,58,237,0.06);
          color: #fff;
        }

        .main-content {
          padding: 2rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(-8px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
          
          .navbar-left {
            gap: 1rem;
          }
        }
      `}</style>

      {/* Top Navigation Bar */}
      <nav className="top-navbar">
        <div className="navbar-left">
          <Link to="/customer" className="brand">
            <img src="/src/assets/credexa_logo.png" alt="Credexa" />
            <span>Credexa</span>
          </Link>

          <div className="nav-links">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="profile-menu" ref={dropdownRef}>
          <div 
            className="profile-trigger"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <div className="avatar">C</div>
            <div className="profile-info">
              <div className="profile-name">Customer</div>
              <div className="profile-role">Account Holder</div>
            </div>
          </div>

          {dropdownOpen && (
            <div className="dropdown-menu">
              <Link to="/customer/settings" className="dropdown-item">
                <Settings size={18} />
                <span>Settings</span>
              </Link>
              <Link to="/logout" className="dropdown-item">
                <LogOut size={18} />
                <span>Logout</span>
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}