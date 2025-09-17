import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const BottomNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigationTabs = [
    { 
      label: 'Home', 
      path: '/dashboard', 
      icon: 'Home',
      tooltip: 'Daily dashboard and streak overview'
    },
    { 
      label: 'Read', 
      path: '/daily-verse-reading', 
      icon: 'BookOpen',
      tooltip: 'Today\'s verse reading'
    },
    { 
      label: 'Write', 
      path: '/bible-writing-session', 
      icon: 'PenTool',
      tooltip: 'Scripture writing practice'
    },
    { 
      label: 'Progress', 
      path: '/progress-tracking', 
      icon: 'TrendingUp',
      tooltip: 'View your spiritual journey'
    },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActivePath = (path) => location?.pathname === path;

  // Don't show bottom navigation on authentication page
  if (location?.pathname === '/user-authentication') {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-100 shadow-gentle-lg lg:hidden">
      <div className="flex items-center justify-around h-16 px-2 safe-area-inset-bottom">
        {navigationTabs?.map((tab) => {
          const isActive = isActivePath(tab?.path);
          
          return (
            <button
              key={tab?.path}
              onClick={() => handleNavigation(tab?.path)}
              className={`flex flex-col items-center justify-center flex-1 py-2 px-1 transition-gentle rounded-gentle-sm ${
                isActive 
                  ? 'text-primary' :'text-muted-foreground hover:text-foreground'
              }`}
              title={tab?.tooltip}
            >
              <div className={`p-1 rounded-gentle transition-gentle ${
                isActive ? 'bg-primary/10' : ''
              }`}>
                <Icon 
                  name={tab?.icon} 
                  size={22} 
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </div>
              <span className={`text-xs font-caption mt-1 transition-gentle ${
                isActive ? 'font-medium' : 'font-normal'
              }`}>
                {tab?.label}
              </span>
              {/* Active indicator */}
              {isActive && (
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full animate-breathe" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;