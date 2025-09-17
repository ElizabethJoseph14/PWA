import React from 'react';
import Icon from '../../../components/AppIcon';
import StreakCounter from '../../../components/ui/StreakCounter';

const ReadingStreak = ({ 
  currentStreak = 0,
  bestStreak = 0,
  todayCompleted = false,
  weeklyProgress = [],
  className = ''
}) => {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Generate last 7 days progress
  const getWeeklyData = () => {
    const today = new Date();
    const weekData = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date?.setDate(date?.getDate() - i);
      
      const dayName = daysOfWeek?.[date?.getDay()];
      const isToday = i === 0;
      const isCompleted = weeklyProgress?.[6 - i] || (isToday && todayCompleted);
      
      weekData?.push({
        day: dayName,
        date: date?.getDate(),
        isToday,
        isCompleted
      });
    }
    
    return weekData;
  };

  const weekData = getWeeklyData();

  return (
    <div className={`bg-card rounded-gentle p-4 lg:p-6 border border-border ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Reading Streak
        </h3>
        <StreakCounter 
          currentStreak={currentStreak}
          bestStreak={bestStreak}
          todayCompleted={todayCompleted}
        />
      </div>
      {/* Weekly Progress */}
      <div className="space-y-3">
        <h4 className="text-sm font-caption text-muted-foreground">
          This Week's Progress
        </h4>
        
        <div className="flex items-center justify-between space-x-1">
          {weekData?.map((day, index) => (
            <div key={index} className="flex flex-col items-center space-y-2">
              <span className="text-xs font-caption text-muted-foreground">
                {day?.day}
              </span>
              
              <div className={`w-8 h-8 rounded-gentle flex items-center justify-center transition-gentle ${
                day?.isCompleted 
                  ? 'bg-success text-success-foreground' 
                  : day?.isToday 
                    ? 'bg-primary/20 text-primary border-2 border-primary' :'bg-muted text-muted-foreground'
              }`}>
                {day?.isCompleted ? (
                  <Icon name="Check" size={14} strokeWidth={3} />
                ) : (
                  <span className="text-xs font-data font-medium">
                    {day?.date}
                  </span>
                )}
              </div>
              
              {day?.isToday && (
                <div className="w-1 h-1 bg-primary rounded-full animate-breathe" />
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Encouragement Message */}
      <div className="mt-4 p-3 bg-accent/10 rounded-gentle border-l-4 border-accent">
        <p className="text-sm font-body text-accent">
          {currentStreak === 0 
            ? "Start your reading journey today!" 
            : currentStreak === 1 
              ? "Great start! Keep the momentum going." 
              : currentStreak < 7 
                ? `${currentStreak} days strong! You're building a great habit.` 
                : `Amazing ${currentStreak}-day streak! Your dedication is inspiring.`
          }
        </p>
      </div>
    </div>
  );
};

export default ReadingStreak;