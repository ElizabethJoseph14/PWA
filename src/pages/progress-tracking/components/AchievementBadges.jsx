import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AchievementBadges = ({ achievements, onShareAchievement, className = '' }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All', icon: 'Grid3X3' },
    { id: 'reading', label: 'Reading', icon: 'BookOpen' },
    { id: 'writing', label: 'Writing', icon: 'PenTool' },
    { id: 'streak', label: 'Streaks', icon: 'Flame' },
    { id: 'milestone', label: 'Milestones', icon: 'Trophy' }
  ];

  const filteredAchievements = selectedCategory === 'all' 
    ? achievements 
    : achievements?.filter(achievement => achievement?.category === selectedCategory);

  const getBadgeColor = (category, unlocked) => {
    if (!unlocked) return 'bg-muted text-muted-foreground';
    
    switch (category) {
      case 'reading': return 'bg-accent text-accent-foreground';
      case 'writing': return 'bg-primary text-primary-foreground';
      case 'streak': return 'bg-warning text-warning-foreground';
      case 'milestone': return 'bg-success text-success-foreground';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  const getProgressPercentage = (current, target) => {
    return Math.min((current / target) * 100, 100);
  };

  return (
    <div className={`bg-card rounded-lg border border-border p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Achievements
        </h2>
        <div className="flex items-center justify-center w-10 h-10 bg-success/10 rounded-lg">
          <Icon name="Award" size={24} className="text-success" />
        </div>
      </div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories?.map((category) => (
          <Button
            key={category?.id}
            variant={selectedCategory === category?.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category?.id)}
            iconName={category?.icon}
            iconPosition="left"
            iconSize={16}
            className="transition-gentle"
          >
            {category?.label}
          </Button>
        ))}
      </div>
      {/* Achievement Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAchievements?.map((achievement) => (
          <div
            key={achievement?.id}
            className={`relative p-4 rounded-lg border transition-gentle hover:shadow-md ${
              achievement?.unlocked 
                ? 'border-border bg-card' :'border-muted bg-muted/30'
            }`}
          >
            {/* Badge Icon */}
            <div className="flex items-center justify-center mb-3">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-gentle ${
                getBadgeColor(achievement?.category, achievement?.unlocked)
              } ${achievement?.unlocked ? 'animate-breathe' : ''}`}>
                <Icon 
                  name={achievement?.icon} 
                  size={24} 
                  strokeWidth={achievement?.unlocked ? 2.5 : 2}
                />
              </div>
            </div>

            {/* Achievement Info */}
            <div className="text-center mb-3">
              <h3 className={`text-sm font-heading font-semibold mb-1 ${
                achievement?.unlocked ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {achievement?.title}
              </h3>
              <p className="text-xs font-caption text-muted-foreground">
                {achievement?.description}
              </p>
            </div>

            {/* Progress Bar (for locked achievements) */}
            {!achievement?.unlocked && achievement?.progress && (
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs font-caption text-muted-foreground mb-1">
                  <span>Progress</span>
                  <span>{achievement?.progress?.current}/{achievement?.progress?.target}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-1.5">
                  <div 
                    className="bg-primary rounded-full h-1.5 transition-all duration-500"
                    style={{ width: `${getProgressPercentage(achievement?.progress?.current, achievement?.progress?.target)}%` }}
                  />
                </div>
              </div>
            )}

            {/* Unlock Date (for unlocked achievements) */}
            {achievement?.unlocked && achievement?.unlockedDate && (
              <div className="text-center text-xs font-caption text-muted-foreground mb-3">
                Unlocked {achievement?.unlockedDate}
              </div>
            )}

            {/* Share Button (for unlocked achievements) */}
            {achievement?.unlocked && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onShareAchievement(achievement)}
                iconName="Share2"
                iconSize={14}
                className="w-full"
              >
                Share
              </Button>
            )}

            {/* New Badge */}
            {achievement?.unlocked && achievement?.isNew && (
              <div className="absolute -top-2 -right-2 bg-success text-success-foreground text-xs font-caption px-2 py-1 rounded-full">
                New!
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Achievement Summary */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          <div>
            <div className="font-data text-lg font-semibold text-foreground">
              {achievements?.filter(a => a?.unlocked)?.length}
            </div>
            <div className="text-xs font-caption text-muted-foreground">Unlocked</div>
          </div>
          <div>
            <div className="font-data text-lg font-semibold text-foreground">
              {achievements?.length}
            </div>
            <div className="text-xs font-caption text-muted-foreground">Total</div>
          </div>
          <div>
            <div className="font-data text-lg font-semibold text-foreground">
              {Math.round((achievements?.filter(a => a?.unlocked)?.length / achievements?.length) * 100)}%
            </div>
            <div className="text-xs font-caption text-muted-foreground">Complete</div>
          </div>
          <div>
            <div className="font-data text-lg font-semibold text-foreground">
              {achievements?.filter(a => a?.unlocked && a?.isNew)?.length}
            </div>
            <div className="text-xs font-caption text-muted-foreground">Recent</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementBadges;