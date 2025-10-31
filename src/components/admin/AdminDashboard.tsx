import React, { useState, useEffect, useRef } from 'react';
// import { Link, useLocation } from 'react-router-dom';
import { TrendingUp, Users, Database, BarChart2, Clock, Settings, LogOut } from 'lucide-react';
import { Link, useLocation, Outlet } from 'react-router-dom';
// Admin navigation items
const navItems = [
  { icon: TrendingUp, label: 'Dashboard', path: '/admin' },
  { icon: Database, label: 'Products', path: '/admin/products' },
  { icon: Users, label: 'Customers', path: '/admin/customers' },
  { icon: BarChart2, label: 'Analytics', path: '/admin/analytics' },
  { icon: Clock, label: 'Time Travel', path: '/admin/time-travel' },
  { icon: Settings, label: 'Batch Processing', path: '/admin/batch-processing' },
];


export default function AdminDashboard() { {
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
    <div className="admin-dashboard">
      <style>{`
        /* Use CredexaHome dark purple theme */
        .admin-dashboard {
          display: grid;
          grid-template-columns: 240px 1fr;
          min-height: 100vh;
          background: linear-gradient(180deg, #140131ff 0%, #2b073aff 100%);
          color: #e6eef9;
        }

        .sidebar {
          background: linear-gradient(180deg, #0f0520 0%, #1a0f2e 100%);
          color: #e6eef9;
          padding: 2rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          border-right: 1px solid rgba(189, 173, 216, 0.03);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem 1rem;
          font-size: 1.25rem;
          font-weight: 700;
          color: #fff;
          text-decoration: none;
          margin-bottom: 2rem;
        }

        .brand img {
          height: 32px;
          width: auto;
        }

        .nav-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          color: rgba(230,238,249,0.9);
          text-decoration: none;
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .nav-item:hover {
          background: rgba(69, 4, 93, 0.63);
          color: #fff;
        }

        .nav-item.active {
          background: linear-gradient(90deg, rgba(149, 9, 243, 0.65), rgba(79,195,220,0.06));
          color: #ffffffff;
          box-shadow: inset 0 0 20px rgba(212, 197, 250, 0.23);
        }

        .content-wrapper {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        .main-content {
          flex: 1;
          padding: 2rem;
          overflow-y: auto;
        }

        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.54), rgba(255, 255, 255, 0.13));
          border-bottom: 1px solid rgba(31, 30, 31, 0.69);
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .page-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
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
      `}</style>

      {/* Sidebar */}
      <nav className="sidebar">
        <Link to="/admin" className="brand">
          <img src="/src/assets/credexa_logo.png" alt="Credexa" />
          <span>Credexa</span>
        </Link>

        <div className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="content-wrapper">
        {/* Top Bar */}
        <div className="top-bar">
          <h1 className="page-title">
            {navItems.find(item => item.path === location.pathname)?.label || 'Dashboard'}
          </h1>

          <div className="profile-menu" ref={dropdownRef}>
            <div 
              className="profile-trigger"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <div className="avatar">A</div>
              <div className="profile-info">
                <div className="profile-name">Admin</div>
                <div className="profile-role">Administrator</div>
              </div>
            </div>

            {dropdownOpen && (
              <div className="dropdown-menu">
                <Link to="/admin/settings" className="dropdown-item">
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
        </div>

        {/* Main Content */}
    <main className="main-content">
  <Outlet />
</main>
      </div>
    </div>
  );
}
}
