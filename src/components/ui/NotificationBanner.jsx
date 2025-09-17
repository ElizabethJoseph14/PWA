import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const NotificationBanner = ({ 
  onPermissionGranted = () => {},
  onDismiss = () => {},
  className = '' 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [permissionState, setPermissionState] = useState('default');

  useEffect(() => {
    // Check if notifications are supported
    if (!('Notification' in window)) {
      return;
    }

    const currentPermission = Notification.permission;
    setPermissionState(currentPermission);

    // Show banner after user has engaged with the app (after 30 seconds)
    if (currentPermission === 'default') {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 30000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleRequestPermission = async () => {
    try {
      const permission = await Notification.requestPermission();
      setPermissionState(permission);
      
      if (permission === 'granted') {
        onPermissionGranted();
        setIsVisible(false);
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
    }
  };

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss();
  };

  // Don't show if permission already granted or denied
  if (permissionState !== 'default' || !isVisible) {
    return null;
  }

  return (
    <div className={`fixed top-16 left-0 right-0 bg-accent text-accent-foreground shadow-gentle-lg z-150 ${className}`}>
      <div className="flex items-center justify-between px-4 py-3 lg:px-6">
        <div className="flex items-center space-x-3 flex-1">
          <div className="flex items-center justify-center w-8 h-8 bg-accent-foreground/10 rounded-gentle">
            <Icon name="Bell" size={18} />
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-sm font-body font-medium">
              Stay consistent with your spiritual journey
            </p>
            <p className="text-xs font-caption opacity-90 mt-1">
              Get gentle daily reminders for reading and writing sessions
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 ml-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRequestPermission}
            className="text-accent-foreground hover:bg-accent-foreground/10 border border-accent-foreground/20"
          >
            Enable
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDismiss}
            iconName="X"
            iconSize={16}
            className="text-accent-foreground hover:bg-accent-foreground/10 p-2"
          />
        </div>
      </div>

      {/* Subtle progress indicator */}
      <div className="h-0.5 bg-accent-foreground/20">
        <div 
          className="h-full bg-accent-foreground/40 transition-all duration-1000 ease-out"
          style={{ width: '100%' }}
        />
      </div>
    </div>
  );
};

export default NotificationBanner;