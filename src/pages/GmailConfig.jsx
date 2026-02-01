import { useState } from 'react';
import { Mail, LogIn, LogOut, Bell, Tag, Inbox, Archive, Trash2 } from 'lucide-react';
import ServiceHeader from '../components/Config/ServiceHeader';
import ConfigCard from '../components/Config/ConfigCard';
import './ConfigPage.css';

function GmailConfig() {
  const [connected, setConnected] = useState(true);
  const [settings, setSettings] = useState({
    readEmails: true,
    sendEmails: true,
    notifications: true,
    autoArchive: false,
    spamFilter: true
  });
  const [selectedLabels, setSelectedLabels] = useState(['inbox', 'important', 'sent']);
  
  const labels = [
    { id: 'inbox', name: 'Inbox', icon: Inbox },
    { id: 'important', name: 'Important', icon: Tag },
    { id: 'sent', name: 'Sent', icon: Mail },
    { id: 'archive', name: 'Archive', icon: Archive },
    { id: 'trash', name: 'Trash', icon: Trash2 }
  ];

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleLabel = (labelId) => {
    setSelectedLabels(prev => 
      prev.includes(labelId) 
        ? prev.filter(l => l !== labelId)
        : [...prev, labelId]
    );
  };

  return (
    <div className="page-container config-page">
      <ServiceHeader
        icon={Mail}
        name="Gmail"
        description="Connect your Gmail account to read, send, and organize emails with AI"
        connected={connected}
        iconColor="#ea4335"
      />

      <div className="config-grid">
        {/* Connection Card */}
        <ConfigCard
          title="Account Connection"
          description="Connect your Google account to enable Gmail access"
          icon={LogIn}
        >
          <div className="connection-info">
            {connected ? (
              <>
                <div className="connected-account">
                  <div className="account-avatar">
                    <Mail size={20} />
                  </div>
                  <div className="account-details">
                    <span className="account-email">user@gmail.com</span>
                    <span className="account-status">Connected via OAuth 2.0</span>
                  </div>
                </div>
                <button 
                  className="btn btn-danger"
                  onClick={() => setConnected(false)}
                >
                  <LogOut size={18} />
                  <span>Disconnect</span>
                </button>
              </>
            ) : (
              <button 
                className="btn btn-primary"
                onClick={() => setConnected(true)}
              >
                <LogIn size={18} />
                <span>Connect Gmail Account</span>
              </button>
            )}
          </div>
        </ConfigCard>

        {/* Permissions Card */}
        <ConfigCard
          title="Permissions"
          description="Control what the AI can access and do"
          icon={Mail}
        >
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Read Emails</span>
              <span className="setting-hint">Allow AI to read and analyze your emails</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.readEmails}
                onChange={() => toggleSetting('readEmails')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Send Emails</span>
              <span className="setting-hint">Allow AI to compose and send emails on your behalf</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.sendEmails}
                onChange={() => toggleSetting('sendEmails')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Auto-Archive</span>
              <span className="setting-hint">Automatically archive processed emails</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.autoArchive}
                onChange={() => toggleSetting('autoArchive')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </ConfigCard>

        {/* Labels Filter */}
        <ConfigCard
          title="Label Filters"
          description="Select which labels the AI should monitor"
          icon={Tag}
        >
          <div className="checkbox-group">
            {labels.map(label => (
              <label 
                key={label.id}
                className={`checkbox-item ${selectedLabels.includes(label.id) ? 'checked' : ''}`}
              >
                <input 
                  type="checkbox"
                  checked={selectedLabels.includes(label.id)}
                  onChange={() => toggleLabel(label.id)}
                />
                <label.icon size={16} />
                <span>{label.name}</span>
              </label>
            ))}
          </div>
        </ConfigCard>

        {/* Notifications Card */}
        <ConfigCard
          title="Notifications"
          description="Configure email notification preferences"
          icon={Bell}
        >
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Email Notifications</span>
              <span className="setting-hint">Get notified about important emails</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.notifications}
                onChange={() => toggleSetting('notifications')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Spam Filter</span>
              <span className="setting-hint">Automatically filter spam from AI processing</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.spamFilter}
                onChange={() => toggleSetting('spamFilter')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </ConfigCard>
      </div>

      {/* Save Button */}
      <div className="config-actions">
        <button className="btn btn-secondary">Reset to Defaults</button>
        <button className="btn btn-primary">Save Changes</button>
      </div>
    </div>
  );
}

export default GmailConfig;
