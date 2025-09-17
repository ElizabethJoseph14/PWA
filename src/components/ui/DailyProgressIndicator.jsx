import React from 'react';
import Icon from '../AppIcon';

const DailyProgressIndicator = ({ 
  readingCompleted = false, 
  writingCompleted = false,
  showLabels = false,
  className = '' 
}) => {
  const activities = [
    {
      key: 'reading',
      label: 'Reading',
      icon: 'BookOpen',
      completed: readingCompleted,
      color: 'text-accent'
    },
    {
      key: 'writing',
      label: 'Writing',
      icon: 'PenTool',
      completed: writingCompleted,
      color: 'text-primary'
    }
  ];

  const completedCount = activities?.filter(activity => activity?.completed)?.length;
  const progressPercentage = (completedCount / activities?.length) * 100;

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Progress Ring */}
      <div className="relative flex items-center justify-center">
        <svg className="w-8 h-8 transform -rotate-90" viewBox="0 0 32 32">
          {/* Background circle */}
          <circle
            cx="16"
            cy="16"
            r="12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-muted"
            opacity="0.2"
          />
          {/* Progress circle */}
          <circle
            cx="16"
            cy="16"
            r="12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className={`transition-all duration-500 ${
              completedCount === activities?.length ? 'text-success' : 'text-primary'
            }`}
            strokeDasharray={`${progressPercentage * 0.75} 75`}
            opacity={completedCount > 0 ? 1 : 0}
          />
        </svg>
        
        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          {completedCount === activities?.length ? (
            <Icon 
              name="Check" 
              size={14} 
              className="text-success animate-breathe" 
              strokeWidth={3}
            />
          ) : (
            <span className="font-data text-xs font-medium text-muted-foreground">
              {completedCount}
            </span>
          )}
        </div>
      </div>
      {/* Activity Indicators */}
      <div className="flex items-center space-x-2">
        {activities?.map((activity) => (
          <div
            key={activity?.key}
            className={`flex items-center space-x-1 transition-gentle ${
              showLabels ? 'px-2 py-1 rounded-gentle bg-muted/50' : ''
            }`}
          >
            <div className={`flex items-center justify-center w-5 h-5 rounded-gentle transition-gentle ${
              activity?.completed 
                ? 'bg-success text-success-foreground' 
                : 'bg-muted text-muted-foreground'
            }`}>
              <Icon 
                name={activity?.completed ? 'Check' : activity?.icon} 
                size={12} 
                strokeWidth={activity?.completed ? 3 : 2}
              />
            </div>
            {showLabels && (
              <span className="text-xs font-caption text-muted-foreground">
                {activity?.label}
              </span>
            )}
          </div>
        ))}
      </div>
      {/* Today's Status Text - Desktop Only */}
      {showLabels && (
        <div className="hidden lg:block">
          <span className="text-sm font-caption text-muted-foreground">
            {completedCount === activities?.length 
              ? "Today's practice complete!" 
              : `${completedCount}/${activities?.length} activities done`
            }
          </span>
        </div>
      )}
    </div>
  );
};

export default DailyProgressIndicator;