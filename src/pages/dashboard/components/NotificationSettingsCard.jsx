import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationSettingsCard = ({ settings, onSettingsChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [localSettings, setLocalSettings] = useState(settings);

  const handleToggleSetting = (key) => {
    const newSettings = {
      ...localSettings,
      [key]: !localSettings?.[key]
    };
    setLocalSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const handleTimeChange = (key, value) => {
    const newSettings = {
      ...localSettings,
      [key]: value
    };
    setLocalSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const notificationOptions = [
    {
      key: 'dailyReminder',
      label: 'Daily Reading Reminder',
      description: 'Get notified about your daily verse',
      icon: 'Bell'
    },
    {
      key: 'writingReminder',
      label: 'Writing Session Reminder',
      description: 'Reminder to continue your writing practice',
      icon: 'PenTool'
    },
    {
      key: 'streakReminder',
      label: 'Streak Protection',
      description: 'Alert when your streak is at risk',
      icon: 'Flame'
    },
    {
      key: 'weeklyProgress',
      label: 'Weekly Progress Summary',
      description: 'Summary of your spiritual journey',
      icon: 'TrendingUp'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-md">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Settings" size={20} className="text-primary" />
          <h3 className="font-heading text-lg font-semibold text-foreground">Notifications</h3>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconSize={16}
        >
          {isExpanded ? 'Less' : 'More'}
        </Button>
      </div>
      {/* Quick Settings */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Bell" size={16} className="text-muted-foreground" />
            <span className="text-sm font-caption text-foreground">Daily Reminders</span>
          </div>
          
          <button
            onClick={() => handleToggleSetting('dailyReminder')}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              localSettings?.dailyReminder ? 'bg-primary' : 'bg-muted'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                localSettings?.dailyReminder ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {localSettings?.dailyReminder && (
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="Clock" size={14} className="text-muted-foreground" />
            <span className="text-xs font-caption text-muted-foreground">Remind me at:</span>
            <select
              value={localSettings?.reminderTime}
              onChange={(e) => handleTimeChange('reminderTime', e?.target?.value)}
              className="text-xs bg-muted border border-border rounded px-2 py-1 text-foreground"
            >
              <option value="08:00">8:00 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="18:00">6:00 PM</option>
              <option value="20:00">8:00 PM</option>
            </select>
          </div>
        )}
      </div>
      {/* Expanded Settings */}
      {isExpanded && (
        <div className="border-t border-border p-4 space-y-4">
          {notificationOptions?.map((option) => (
            <div key={option?.key} className="flex items-center justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <Icon name={option?.icon} size={16} className="text-muted-foreground mt-0.5" />
                <div className="flex-1">
                  <div className="text-sm font-caption text-foreground font-medium">
                    {option?.label}
                  </div>
                  <div className="text-xs font-caption text-muted-foreground">
                    {option?.description}
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => handleToggleSetting(option?.key)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                  localSettings?.[option?.key] ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <span
                  className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                    localSettings?.[option?.key] ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationSettingsCard;