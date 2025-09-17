import React from 'react';
import Icon from '../../../components/AppIcon';

const AchievementBadges = ({ achievements }) => {
  const badgeVariants = {
    bronze: 'bg-amber-100 text-amber-800 border-amber-200',
    silver: 'bg-gray-100 text-gray-800 border-gray-200',
    gold: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    platinum: 'bg-purple-100 text-purple-800 border-purple-200'
  };

  const iconMap = {
    streak: 'Flame',
    reading: 'BookOpen',
    writing: 'PenTool',
    consistency: 'Calendar',
    milestone: 'Award',
    dedication: 'Heart'
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-md p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Award" size={20} className="text-primary" />
          <h3 className="font-heading text-lg font-semibold text-foreground">Recent Achievements</h3>
        </div>
        
        <span className="text-xs font-caption text-muted-foreground">
          {achievements?.filter(a => a?.earned)?.length} of {achievements?.length} earned
        </span>
      </div>
      {/* Achievement Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {achievements?.slice(0, 6)?.map((achievement) => (
          <div
            key={achievement?.id}
            className={`relative p-3 rounded-lg border transition-gentle ${
              achievement?.earned 
                ? `${badgeVariants?.[achievement?.tier]} hover:scale-105` 
                : 'bg-muted/50 text-muted-foreground border-muted opacity-60'
            }`}
          >
            {/* Badge Icon */}
            <div className="flex items-center justify-center mb-2">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                achievement?.earned 
                  ? 'bg-white/50' :'bg-muted'
              }`}>
                <Icon 
                  name={iconMap?.[achievement?.category] || 'Award'} 
                  size={16} 
                  className={achievement?.earned ? 'text-current' : 'text-muted-foreground'}
                />
              </div>
            </div>

            {/* Badge Info */}
            <div className="text-center">
              <div className="text-xs font-caption font-medium mb-1 line-clamp-2">
                {achievement?.title}
              </div>
              
              {achievement?.earned && achievement?.earnedDate && (
                <div className="text-xs opacity-75">
                  {new Date(achievement.earnedDate)?.toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </div>
              )}
            </div>

            {/* New Badge Indicator */}
            {achievement?.earned && achievement?.isNew && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full animate-pulse" />
            )}

            {/* Progress Bar for Unearned */}
            {!achievement?.earned && achievement?.progress && (
              <div className="mt-2">
                <div className="w-full bg-muted rounded-full h-1">
                  <div 
                    className="bg-primary rounded-full h-1 transition-all duration-300"
                    style={{ width: `${(achievement?.progress?.current / achievement?.progress?.target) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-center mt-1 opacity-75">
                  {achievement?.progress?.current}/{achievement?.progress?.target}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* View All Link */}
      {achievements?.length > 6 && (
        <div className="mt-4 text-center">
          <button className="text-sm font-caption text-primary hover:text-primary/80 transition-gentle">
            View All Achievements ({achievements?.length})
          </button>
        </div>
      )}
    </div>
  );
};

export default AchievementBadges;