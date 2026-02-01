import { useState } from 'react';
import { StickyNote, LogIn, LogOut, Bell, Tag, Archive, CheckSquare, ListTodo } from 'lucide-react';
import ServiceHeader from '../components/Config/ServiceHeader';
import ConfigCard from '../components/Config/ConfigCard';
import './ConfigPage.css';

function KeepConfig() {
  const [connected, setConnected] = useState(false);
  const [settings, setSettings] = useState({
    readNotes: true,
    createNotes: true,
    modifyNotes: true,
    deleteNotes: false,
    manageLabels: true,
    archiveNotes: true,
    syncChecklists: true
  });
  const [selectedLabels, setSelectedLabels] = useState(['personal', 'ideas']);
  const [defaultColor, setDefaultColor] = useState('yellow');

  const labels = [
    { id: 'personal', name: 'Personal' },
    { id: 'work', name: 'Work' },
    { id: 'ideas', name: 'Ideas' },
    { id: 'shopping', name: 'Shopping' },
    { id: 'reminders', name: 'Reminders' }
  ];

  const noteColors = [
    { id: 'yellow', color: '#fbbc04' },
    { id: 'green', color: '#34a853' },
    { id: 'blue', color: '#4285f4' },
    { id: 'pink', color: '#f06292' },
    { id: 'purple', color: '#9c27b0' },
    { id: 'gray', color: '#607d8b' }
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
        icon={StickyNote}
        name="Google Keep"
        description="Manage your notes, lists, and reminders with AI assistance"
        connected={connected}
        iconColor="#fbbc04"
      />

      <div className="config-grid">
        {/* Connection Card */}
        <ConfigCard
          title="Account Connection"
          description="Connect your Google Keep account"
          icon={LogIn}
        >
          <div className="connection-info">
            {connected ? (
              <>
                <div className="connected-account">
                  <div className="account-avatar" style={{ background: 'linear-gradient(135deg, #fbbc04, #f9a825)' }}>
                    <StickyNote size={20} />
                  </div>
                  <div className="account-details">
                    <span className="account-email">user@gmail.com</span>
                    <span className="account-status">Keep access enabled</span>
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
                <span>Connect Google Keep</span>
              </button>
            )}
          </div>
        </ConfigCard>

        {/* Permissions */}
        <ConfigCard
          title="Permissions"
          description="Control what the AI can do with your notes"
          icon={StickyNote}
        >
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Read Notes</span>
              <span className="setting-hint">Allow AI to read your notes</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.readNotes}
                onChange={() => toggleSetting('readNotes')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Create Notes</span>
              <span className="setting-hint">Allow AI to create new notes</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.createNotes}
                onChange={() => toggleSetting('createNotes')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Modify Notes</span>
              <span className="setting-hint">Allow AI to edit existing notes</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.modifyNotes}
                onChange={() => toggleSetting('modifyNotes')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Delete Notes</span>
              <span className="setting-hint">Allow AI to remove notes</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.deleteNotes}
                onChange={() => toggleSetting('deleteNotes')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </ConfigCard>

        {/* Labels Selection */}
        <ConfigCard
          title="Labels"
          description="Select which labels to sync with AI"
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
                <Tag size={14} />
                <span>{label.name}</span>
              </label>
            ))}
          </div>
        </ConfigCard>

        {/* Features */}
        <ConfigCard
          title="Features"
          description="Additional Keep features"
          icon={CheckSquare}
        >
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Sync Checklists</span>
              <span className="setting-hint">Include checklist items in sync</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.syncChecklists}
                onChange={() => toggleSetting('syncChecklists')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Auto-Archive</span>
              <span className="setting-hint">Archive completed notes automatically</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.archiveNotes}
                onChange={() => toggleSetting('archiveNotes')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Manage Labels</span>
              <span className="setting-hint">Allow AI to create and assign labels</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.manageLabels}
                onChange={() => toggleSetting('manageLabels')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </ConfigCard>

        {/* Default Note Settings */}
        <ConfigCard
          title="Default Note Settings"
          description="Default settings for new notes"
          icon={ListTodo}
          className="full-width"
        >
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Default Note Color</span>
              <span className="setting-hint">Color for new notes created by AI</span>
            </div>
            <div className="color-picker">
              {noteColors.map(c => (
                <button
                  key={c.id}
                  className={`color-option ${defaultColor === c.id ? 'selected' : ''}`}
                  style={{ background: c.color }}
                  onClick={() => setDefaultColor(c.id)}
                />
              ))}
            </div>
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

export default KeepConfig;
