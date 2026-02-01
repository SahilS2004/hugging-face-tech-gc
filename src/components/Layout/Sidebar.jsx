import { NavLink, useLocation } from 'react-router-dom';
import {
  MessageSquare,
  Home,
  Mail,
  Calendar,
  StickyNote,
  Settings,
  Sparkles,
  ChevronRight,
  Sliders
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { path: '/', icon: Home, label: 'Dashboard' },
  { path: '/chat', icon: MessageSquare, label: 'AI Chat' },
  { path: '/configurations', icon: Sliders, label: 'Configurations' },
];

const configItems = [
  { path: '/config/gmail', icon: Mail, label: 'Gmail', color: '#ea4335' },
  { path: '/config/calendar', icon: Calendar, label: 'Calendar', color: '#4285f4' },
  { path: '/config/keep', icon: StickyNote, label: 'Google Keep', color: '#fbbc04' },
];

function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar glass">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Sparkles size={24} />
        </div>
        <span className="logo-text gradient-text">AI Assistant</span>
      </div>

      {/* Main Navigation */}
      <nav className="sidebar-nav">
        <div className="nav-section">
          <span className="nav-section-title">Navigation</span>
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => 
                    `nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                  <ChevronRight size={16} className="nav-arrow" />
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Service Configurations */}
        <div className="nav-section">
          <span className="nav-section-title">Service Settings</span>
          <ul className="nav-list">
            {configItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => 
                    `nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  <div 
                    className="nav-icon-wrapper"
                    style={{ '--icon-color': item.color }}
                  >
                    <item.icon size={18} />
                  </div>
                  <span>{item.label}</span>
                  <ChevronRight size={16} className="nav-arrow" />
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="sidebar-footer">
        <button className="settings-btn">
          <Settings size={20} />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
