import { Link } from 'react-router-dom';
import { MessageSquare, Mail, Calendar, StickyNote, ArrowRight, Sparkles, Zap, Shield, Sliders } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const iconMap = {
  Mail,
  Calendar,
  StickyNote
};

const features = [
  {
    icon: Sparkles,
    title: 'AI-Powered',
    description: 'Smart assistance for all your tasks'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Instant responses and actions'
  },
  {
    icon: Shield,
    title: 'Secure',
    description: 'Your data is protected'
  }
];

function Home() {
  const { services } = useAuth();

  return (
    <div className="page-container home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content slide-up">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>AI-Powered Assistant</span>
          </div>
          <h1 className="hero-title">
            Your Personal <span className="gradient-text">AI Assistant</span>
          </h1>
          <p className="hero-description">
            Seamlessly manage your Gmail, Calendar, and Google Keep with the power of AI. 
            Get things done faster and smarter.
          </p>
          <div className="hero-actions">
            <Link to="/chat" className="btn btn-primary btn-lg">
              <MessageSquare size={20} />
              <span>Start Chatting</span>
            </Link>
            <Link to="/configurations" className="btn btn-secondary btn-lg">
              <Sliders size={20} />
              <span>Configure Services</span>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="features-row">
          {features.map((feature, index) => (
            <div key={index} className="feature-item glass slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="feature-icon">
                <feature.icon size={20} />
              </div>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="section-header">
          <h2>Connected Services</h2>
          <p>Configure your integrations to get started</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <Link 
                key={service.id} 
                to={service.connected ? `/config/${service.id}` : '/configurations'}
                className="service-card glass glass-hover slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="service-card-header">
                  <div 
                    className="service-card-icon"
                    style={{ '--service-color': service.color }}
                  >
                    {Icon && <Icon size={24} />}
                  </div>
                  <div className={`status-badge ${service.connected ? 'connected' : 'disconnected'}`}>
                    <span className="dot"></span>
                    {service.connected ? 'Connected' : 'Not Connected'}
                  </div>
                </div>
                
                <h3 className="service-card-title">{service.name}</h3>
                <p className="service-card-description">{service.description}</p>
                
                <div className="service-card-footer">
                  <span>{service.connected ? 'Configure' : 'Connect'}</span>
                  <ArrowRight size={16} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Home;
