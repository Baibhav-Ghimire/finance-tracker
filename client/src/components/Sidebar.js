import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const getInitials = (name) => {
    return name
      ?.split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase() || 'U';
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <Link to="/" className="sidebar-brand">
          💰 FinTrack
        </Link>
      </div>

      <nav className="sidebar-nav">
        <Link
          to="/"
          className={`sidebar-item ${isActive('/') ? 'active' : ''}`}
        >
          📊 Dashboard
        </Link>
        <Link
          to="/"
          className={`sidebar-item ${isActive('/expenses') ? 'active' : ''}`}
        >
          💳 Expenses
        </Link>
        <Link
          to="/"
          className={`sidebar-item ${isActive('/analytics') ? 'active' : ''}`}
        >
          📈 Analytics
        </Link>
        <Link
          to="/"
          className={`sidebar-item ${isActive('/settings') ? 'active' : ''}`}
        >
          ⚙️ Settings
        </Link>
      </nav>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="user-avatar">{getInitials(user?.name)}</div>
          <div className="user-info">
            <span className="user-name">{user?.name}</span>
            <span className="user-email">{user?.email}</span>
          </div>
        </div>
        <button className="sidebar-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
