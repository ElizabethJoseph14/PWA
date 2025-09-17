import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AchievementProgress = ({ 
  achievements, 
  onViewDetails,
  className = '' 
}) => {
  const getProgressColor = (progress) => {
    if (progress >= 100) return 'text-success';
    if (progress >= 75) return 'text-warning';
    if (progress >= 50) return 'text-accent';
    return 'text-muted-foreground';
  };

  const getAchievementIcon = (type) => {
    switch (type) {
      case 'reading_streak':
        return 'BookOpen';
      case 'writing_milestone':
        return 'PenTool';
      case 'consistency':
        return 'Calendar';
      case 'dedication':
        return 'Award';
      default:
        return 'Star';
    }
  };

  const upcomingAchievements = achievements?.filter(a => !a?.earned && a?.progress < 100);
  const readyToEarn = achievements?.filter(a => !a?.earned && a?.progress >= 100);

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Ready to Earn */}
      {readyToEarn?.length > 0 && (
        <div className="bg-success/5 border border-success/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="Trophy" size={20} className="text-success" />
            <h3 className="font-heading text-lg font-semibold text-success">
              Ready to Earn!
            </h3>
          </div>
          
          <div className="space-y-3">
            {readyToEarn?.map((achievement) => (
              <div key={achievement?.id} className="bg-background rounded-lg p-3 border border-success/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                      <Icon 
                        name={getAchievementIcon(achievement?.type)} 
                        size={20} 
                        className="text-success" 
                      />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-foreground">
                        {achievement?.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {achievement?.description}
                      </p>
                    </div>
                  </div>
                  
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => onViewDetails(achievement)}
                    iconName="Award"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Claim
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Upcoming Achievements */}
      {upcomingAchievements?.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="Target" size={20} className="text-primary" />
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Upcoming Achievements
            </h3>
          </div>
          
          <div className="space-y-4">
            {upcomingAchievements?.slice(0, 5)?.map((achievement) => (
              <div key={achievement?.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                      <Icon 
                        name={getAchievementIcon(achievement?.type)} 
                        size={16} 
                        className="text-muted-foreground" 
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-heading font-medium text-foreground">
                        {achievement?.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {achievement?.currentValue} of {achievement?.targetValue} {achievement?.unit}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className={`text-sm font-medium ${getProgressColor(achievement?.progress)}`}>
                      {achievement?.progress}%
                    </p>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      achievement?.progress >= 100 ? 'bg-success' : 
                      achievement?.progress >= 75 ? 'bg-warning' :
                      achievement?.progress >= 50 ? 'bg-accent' : 'bg-primary'
                    }`}
                    style={{ width: `${Math.min(achievement?.progress, 100)}%` }}
                  />
                </div>
                
                {/* Estimated Time */}
                {achievement?.estimatedDays && (
                  <p className="text-xs text-muted-foreground">
                    Estimated: {achievement?.estimatedDays} days at current pace
                  </p>
                )}
              </div>
            ))}
          </div>
          
          {upcomingAchievements?.length > 5 && (
            <div className="mt-4 pt-4 border-t border-border text-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onViewDetails({ type: 'all_upcoming' })}
              >
                View All {upcomingAchievements?.length} Upcoming Achievements
              </Button>
            </div>
          )}
        </div>
      )}
      {/* Motivational Section */}
      <div className="bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-lg p-4 text-center">
        <Icon name="Sparkles" size={24} className="text-primary mx-auto mb-2" />
        <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
          Keep Growing!
        </h3>
        <p className="text-sm text-muted-foreground mb-3">
          Every day of consistent practice brings you closer to your spiritual goals.
        </p>
        <blockquote className="text-xs italic text-primary">
          "Let us run with perseverance the race marked out for us."
          <cite className="block mt-1 not-italic font-medium">- Hebrews 12:1</cite>
        </blockquote>
      </div>
    </div>
  );
};

export default AchievementProgress;