import './ServiceHeader.css';

function ServiceHeader({ icon: Icon, name, description, connected, iconColor }) {
  return (
    <div className="service-header">
      <div className="service-header-content">
        <div 
          className="service-icon"
          style={{ '--service-color': iconColor }}
        >
          <Icon size={28} />
        </div>
        <div className="service-info">
          <h1 className="service-name">{name}</h1>
          <p className="service-description">{description}</p>
        </div>
      </div>
      <div className={`connection-status ${connected ? 'connected' : 'disconnected'}`}>
        <span className="status-indicator"></span>
        <span className="status-text">{connected ? 'Connected' : 'Not Connected'}</span>
      </div>
    </div>
  );
}

export default ServiceHeader;
