import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const OfflineIndicator = ({ className = '' }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showOfflineMessage, setShowOfflineMessage] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowOfflineMessage(false);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowOfflineMessage(true);
      
      // Hide message after 5 seconds
      setTimeout(() => {
        setShowOfflineMessage(false);
      }, 5000);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline && !showOfflineMessage) {
    return null;
  }

  return (
    <div className={`fixed top-20 left-4 right-4 lg:left-auto lg:right-6 lg:w-80 bg-warning text-warning-foreground rounded-gentle shadow-lg z-150 transition-gentle ${className}`}>
      <div className="flex items-center space-x-3 p-4">
        <div className="flex items-center justify-center w-8 h-8 bg-warning-foreground/10 rounded-gentle">
          <Icon 
            name={isOnline ? "Wifi" : "WifiOff"} 
            size={18} 
            className={isOnline ? "text-success" : ""}
          />
        </div>
        
        <div className="flex-1">
          <p className="text-sm font-body font-medium">
            {isOnline ? "Back online!" : "You're offline"}
          </p>
          <p className="text-xs font-caption opacity-90 mt-1">
            {isOnline 
              ? "All features are now available" :"Verses are cached for offline reading"
            }
          </p>
        </div>

        {isOnline && (
          <Icon name="CheckCircle" size={20} className="text-success" />
        )}
      </div>

      {/* Progress bar for auto-hide */}
      {!isOnline && (
        <div className="h-1 bg-warning-foreground/20">
          <div 
            className="h-full bg-warning-foreground/40 transition-all duration-5000 ease-linear"
            style={{ width: showOfflineMessage ? '0%' : '100%' }}
          />
        </div>
      )}
    </div>
  );
};

export default OfflineIndicator;