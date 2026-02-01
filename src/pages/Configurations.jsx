import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  Calendar, 
  StickyNote, 
  LogIn, 
  LogOut, 
  Settings, 
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  ExternalLink,
  Shield
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatTimeRemaining } from '../services/authService';
import './Configurations.css';

const iconMap = {
  Mail,
  Calendar,
  StickyNote
};

function Configurations() {
  const { services, loading, error, connect, disconnect, getTimeRemaining, clearError } = useAuth();
  const [timeRemaining, setTimeRemaining] = useState({});

  // Update time remaining every second
  useEffect(() => {
    const updateTimes = () => {
      const times = {};
      services.forEach(service => {
        if (service.connected) {
          times[service.id] = getTimeRemaining(service.id);
        }
      });
      setTimeRemaining(times);
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, [services, getTimeRemaining]);

  const handleConnect = (serviceId) => {
    connect(serviceId);
  };

  const handleDisconnect = (serviceId) => {
    disconnect(serviceId);
  };

  if (loading) {
    return (
      <div className="page-container configurations-page">
        <div className="loading-state">
          <RefreshCw className="spin" size={32} />
          <p>Loading configurations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container configurations-page">
      {/* Header */}
      <div className="config-page-header">
        <div className="header-content">
          <div className="header-icon">
            <Settings size={28} />
          </div>
          <div>
            <h1>Service Configurations</h1>
            <p>Connect and manage your Google services</p>
          </div>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-value">{services.filter(s => s.connected).length}</span>
            <span className="stat-label">Connected</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{services.filter(s => !s.connected).length}</span>
            <span className="stat-label">Pending</span>
          </div>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="error-banner">
          <XCircle size={20} />
          <span>Authentication failed: {error}</span>
          <button onClick={clearError} className="dismiss-btn">×</button>
        </div>
      )}

      {/* Info Banner */}
      <div className="info-banner glass">
        <Shield size={20} />
        <div>
          <strong>Secure OAuth 2.0 Authentication</strong>
          <p>Your credentials are never stored. Tokens are cached locally and automatically refreshed when they expire.</p>
        </div>
      </div>

      {/* Services List */}
      <div className="services-list">
        {services.map((service) => {
          const Icon = iconMap[service.icon];
          const remaining = timeRemaining[service.id] || 0;
          
          return (
            <div 
              key={service.id} 
              className={`service-config-card glass ${service.connected ? 'connected' : ''}`}
            >
              <div className="service-main">
                <div 
                  className="service-icon-large"
                  style={{ '--service-color': service.color }}
                >
                  {Icon && <Icon size={28} />}
                </div>
                
                <div className="service-details">
                  <div className="service-title-row">
                    <h3>{service.name}</h3>
                    <div className={`connection-badge ${service.connected ? 'connected' : 'disconnected'}`}>
                      {service.connected ? (
                        <>
                          <CheckCircle size={14} />
                          <span>Connected</span>
                        </>
                      ) : (
                        <>
                          <XCircle size={14} />
                          <span>Not Connected</span>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <p className="service-desc">{service.description}</p>
                  
                  {service.connected && service.token && (
                    <div className="token-info">
                      <div className="token-detail">
                        <Mail size={14} />
                        <span>{service.token.email || 'Connected'}</span>
                      </div>
                      <div className="token-detail">
                        <Clock size={14} />
                        <span className={remaining < 300 ? 'expiring-soon' : ''}>
                          Expires in {formatTimeRemaining(remaining)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="service-actions">
                {service.connected ? (
                  <>
                    <Link 
                      to={`/config/${service.id}`} 
                      className="btn btn-secondary"
                    >
                      <Settings size={18} />
                      <span>Configure</span>
                    </Link>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleDisconnect(service.id)}
                    >
                      <LogOut size={18} />
                      <span>Disconnect</span>
                    </button>
                  </>
                ) : (
                  <button 
                    className="btn btn-primary connect-btn"
                    onClick={() => handleConnect(service.id)}
                  >
                    <LogIn size={18} />
                    <span>Connect with Google</span>
                    <ExternalLink size={14} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Setup Instructions */}
      <div className="setup-instructions glass">
        <h3>🔧 Setup Instructions</h3>
        <ol>
          <li>Go to <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer">Google Cloud Console</a></li>
          <li>Create a new project or select an existing one</li>
          <li>Enable the required APIs (Gmail API, Calendar API)</li>
          <li>Create OAuth 2.0 credentials (Web application type)</li>
          <li>Add <code>{window.location.origin}</code> to authorized redirect URIs</li>
          <li>Copy your Client ID to the environment variable <code>VITE_GOOGLE_CLIENT_ID</code></li>
        </ol>
      </div>
    </div>
  );
}

export default Configurations;
