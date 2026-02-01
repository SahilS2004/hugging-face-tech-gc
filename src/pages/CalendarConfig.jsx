import { useState } from 'react';
import { Calendar, LogIn, LogOut, Bell, Clock, RefreshCw, CalendarDays } from 'lucide-react';
import ServiceHeader from '../components/Config/ServiceHeader';
import ConfigCard from '../components/Config/ConfigCard';
import './ConfigPage.css';

function CalendarConfig() {
  const [connected, setConnected] = useState(true);
  const [settings, setSettings] = useState({
    readEvents: true,
    createEvents: true,
    modifyEvents: false,
    deleteEvents: false,
    sendReminders: true,
    syncBidirectional: true
  });
  const [selectedCalendars, setSelectedCalendars] = useState(['primary', 'work']);
  const [reminderTime, setReminderTime] = useState('15');

  const calendars = [
    { id: 'primary', name: 'Primary Calendar', color: '#4285f4' },
    { id: 'work', name: 'Work', color: '#0f9d58' },
    { id: 'personal', name: 'Personal', color: '#f4b400' },
    { id: 'holidays', name: 'Holidays', color: '#db4437' }
  ];

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleCalendar = (calId) => {
    setSelectedCalendars(prev => 
      prev.includes(calId) 
        ? prev.filter(c => c !== calId)
        : [...prev, calId]
    );
  };

  return (
    <div className="page-container config-page">
      <ServiceHeader
        icon={Calendar}
        name="Google Calendar"
        description="Manage your schedule, events, and reminders with AI assistance"
        connected={connected}
        iconColor="#4285f4"
      />

      <div className="config-grid">
        {/* Connection Card */}
        <ConfigCard
          title="Account Connection"
          description="Connect your Google Calendar"
          icon={LogIn}
        >
          <div className="connection-info">
            {connected ? (
              <>
                <div className="connected-account">
                  <div className="account-avatar" style={{ background: 'linear-gradient(135deg, #4285f4, #1a73e8)' }}>
                    <Calendar size={20} />
                  </div>
                  <div className="account-details">
                    <span className="account-email">user@gmail.com</span>
                    <span className="account-status">Calendar access enabled</span>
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
                <span>Connect Google Calendar</span>
              </button>
            )}
          </div>
        </ConfigCard>

        {/* Calendars Selection */}
        <ConfigCard
          title="Calendars"
          description="Select which calendars to sync with AI"
          icon={CalendarDays}
        >
          <div className="calendar-list">
            {calendars.map(cal => (
              <label 
                key={cal.id}
                className={`calendar-item ${selectedCalendars.includes(cal.id) ? 'checked' : ''}`}
              >
                <input 
                  type="checkbox"
                  checked={selectedCalendars.includes(cal.id)}
                  onChange={() => toggleCalendar(cal.id)}
                />
                <span className="calendar-color" style={{ background: cal.color }}></span>
                <span className="calendar-name">{cal.name}</span>
              </label>
            ))}
          </div>
        </ConfigCard>

        {/* Permissions */}
        <ConfigCard
          title="Permissions"
          description="Control what the AI can do with your calendar"
          icon={Calendar}
        >
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Read Events</span>
              <span className="setting-hint">Allow AI to view your calendar events</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.readEvents}
                onChange={() => toggleSetting('readEvents')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Create Events</span>
              <span className="setting-hint">Allow AI to create new events</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.createEvents}
                onChange={() => toggleSetting('createEvents')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Modify Events</span>
              <span className="setting-hint">Allow AI to edit existing events</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.modifyEvents}
                onChange={() => toggleSetting('modifyEvents')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Delete Events</span>
              <span className="setting-hint">Allow AI to remove events</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.deleteEvents}
                onChange={() => toggleSetting('deleteEvents')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </ConfigCard>

        {/* Reminders & Sync */}
        <ConfigCard
          title="Reminders & Sync"
          description="Configure reminder and sync preferences"
          icon={Bell}
        >
          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Event Reminders</span>
              <span className="setting-hint">Get notified before events</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.sendReminders}
                onChange={() => toggleSetting('sendReminders')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Default Reminder</span>
              <span className="setting-hint">Time before event</span>
            </div>
            <select 
              className="select-field"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
            >
              <option value="5">5 minutes</option>
              <option value="10">10 minutes</option>
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
            </select>
          </div>

          <div className="setting-row">
            <div className="setting-info">
              <span className="setting-label">Bidirectional Sync</span>
              <span className="setting-hint">Sync changes both ways</span>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.syncBidirectional}
                onChange={() => toggleSetting('syncBidirectional')}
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

export default CalendarConfig;
