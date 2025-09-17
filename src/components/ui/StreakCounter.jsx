import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const StreakCounter = ({ currentStreak = 0, bestStreak = 0, todayCompleted = false, className = '' }) => {
  const [showCelebration, setShowCelebration] = useState(false);
  const [previousStreak, setPreviousStreak] = useState(currentStreak);

  useEffect(() => {
    if (currentStreak > previousStreak && todayCompleted) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 600);
    }
    setPreviousStreak(currentStreak);
  }, [currentStreak, todayCompleted, previousStreak]);

  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      {/* Current Streak */}
      <div className="flex items-center space-x-2">
        <div className={`flex items-center justify-center w-8 h-8 rounded-gentle transition-breathing ${
          todayCompleted 
            ? 'bg-success text-success-foreground animate-breathe' 
            : 'bg-muted text-muted-foreground'
        }`}>
          <Icon 
            name="Flame" 
            size={18} 
            strokeWidth={todayCompleted ? 2.5 : 2}
          />
        </div>
        <div className="flex flex-col">
          <div className="flex items-baseline space-x-1">
            <span className={`font-data text-lg font-medium transition-gentle ${
              showCelebration ? 'animate-celebrate text-success' : 'text-foreground'
            }`}>
              {currentStreak}
            </span>
            <span className="text-xs font-caption text-muted-foreground">
              day{currentStreak !== 1 ? 's' : ''}
            </span>
          </div>
          <span className="text-xs font-caption text-muted-foreground">
            Current Streak
          </span>
        </div>
      </div>
      {/* Best Streak - Desktop Only */}
      <div className="hidden md:flex items-center space-x-2">
        <div className="flex items-center justify-center w-6 h-6 rounded-gentle bg-accent/10 text-accent">
          <Icon name="Trophy" size={14} />
        </div>
        <div className="flex flex-col">
          <div className="flex items-baseline space-x-1">
            <span className="font-data text-sm font-medium text-foreground">
              {bestStreak}
            </span>
            <span className="text-xs font-caption text-muted-foreground">
              best
            </span>
          </div>
        </div>
      </div>
      {/* Celebration Particles */}
      {showCelebration && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(3)]?.map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-success rounded-full animate-celebrate"
              style={{
                left: `${50 + (i - 1) * 10}%`,
                top: '50%',
                animationDelay: `${i * 100}ms`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default StreakCounter;