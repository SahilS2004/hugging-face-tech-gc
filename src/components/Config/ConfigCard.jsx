import './ConfigCard.css';

function ConfigCard({ title, description, icon: Icon, children, className = '' }) {
  return (
    <div className={`config-card glass ${className}`}>
      {(title || Icon) && (
        <div className="config-card-header">
          {Icon && (
            <div className="config-card-icon">
              <Icon size={20} />
            </div>
          )}
          <div className="config-card-title-group">
            {title && <h3 className="config-card-title">{title}</h3>}
            {description && <p className="config-card-description">{description}</p>}
          </div>
        </div>
      )}
      <div className="config-card-content">
        {children}
      </div>
    </div>
  );
}

export default ConfigCard;
