import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './DashboardHeader.css';

export default function DashboardHeader({ role }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { currentUser, logout, messages } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const unreadCount = messages.filter(
    m => m.toRole === role && m.toId === currentUser?.id && !m.read
  ).length;

  const getNavItems = () => {
    if (role === 'owner') {
      return [
        { path: '/owner', label: 'Home', icon: '🏠' },
        { path: '/owner/edit-profile', label: 'Edit Profile', icon: '✏️' },
        { path: '/owner/view-rides', label: 'View Rides', icon: '🛣️' },
        { path: '/owner/assign-trainer', label: 'Assign Trainer', icon: '👨‍🏫' },
        { path: '/owner/inbox', label: `Inbox ${unreadCount > 0 ? `(${unreadCount})` : ''}`, icon: '📬' },
        { path: '/owner/vehicles', label: 'Vehicles', icon: '🚗' },
        { path: '/owner/trainers', label: 'Trainer Accounts', icon: '👥' },
      ];
    }
    if (role === 'trainer') {
      return [
        { path: '/trainer', label: 'Home', icon: '🏠' },
        { path: '/trainer/edit-profile', label: 'Edit Profile', icon: '✏️' },
        { path: '/trainer/ride-log', label: 'Ride Log', icon: '📋' },
        { path: '/trainer/complete-ride', label: 'Complete Ride', icon: '✅' },
        { path: '/trainer/inbox', label: `Inbox ${unreadCount > 0 ? `(${unreadCount})` : ''}`, icon: '📬' },
        { path: '/trainer/tips', label: 'Tips', icon: '💡' },
      ];
    }
    if (role === 'trainee') {
      return [
        { path: '/trainee', label: 'Home', icon: '🏠' },
        { path: '/trainee/edit-profile', label: 'Edit Profile', icon: '✏️' },
        { path: '/trainee/compose', label: 'Compose', icon: '✍️' },
        { path: '/trainee/inbox', label: `Inbox ${unreadCount > 0 ? `(${unreadCount})` : ''}`, icon: '📬' },
        { path: '/trainee/trainer-details', label: 'Trainer Details', icon: '👨‍🏫' },
      ];
    }
    return [];
  };

  const roleLabels = { owner: 'Owner', trainer: 'Trainer', trainee: 'Trainee' };
  const roleColors = { owner: '#2563eb', trainer: '#10b981', trainee: '#f59e0b' };

  return (
    <header className="dash-header" id={`${role}-header`}>
      <div className="dash-header-inner container">
        <Link to={`/${role}`} className="dash-logo" id={`${role}-logo`}>
          <div className="dash-logo-icon">🚗</div>
          <div className="dash-logo-text">
            <span className="dash-logo-name">Driving Mitra</span>
            <span className="dash-logo-role" style={{ color: roleColors[role] }}>
              {roleLabels[role]} Dashboard
            </span>
          </div>
        </Link>

        <nav className={`dash-nav ${menuOpen ? 'open' : ''}`} id={`${role}-nav`}>
          {getNavItems().map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`dash-nav-link ${isActive(item.path) ? 'active' : ''}`}
              id={`nav-${item.path.split('/').pop()}`}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
          <button className="dash-logout-btn" id={`${role}-logout`} onClick={handleLogout}>
            🚪 Logout
          </button>
        </nav>

        <div className="dash-header-right">
          <div className="dash-user-info">
            <span className="dash-user-avatar">{currentUser?.avatar || '👤'}</span>
            <span className="dash-user-name">{currentUser?.name}</span>
          </div>
          <button className="dash-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}
