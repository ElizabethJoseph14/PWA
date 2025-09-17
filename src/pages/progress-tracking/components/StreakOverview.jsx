import React from 'react';
import Icon from '../../../components/AppIcon';
import StreakCounter from '../../../components/ui/StreakCounter';

const StreakOverview = ({ streakData, className = '' }) => {
  const { currentStreak, bestStreak, totalDays, weeklyAverage, streakHistory } = streakData;

  return (
    <div className={`bg-card rounded-lg border border-border p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Reading Streak Overview
        </h2>
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <Icon name="Flame" size={24} className="text-primary" />
        </div>
      </div>
      {/* Main Streak Display */}
      <div className="mb-8">
        <StreakCounter 
          currentStreak={currentStreak}
          bestStreak={bestStreak}
          todayCompleted={true}
          className="justify-center"
        />
      </div>
      {/* Streak Statistics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-center w-8 h-8 bg-accent/10 rounded-lg mx-auto mb-2">
            <Icon name="Calendar" size={16} className="text-accent" />
          </div>
          <div className="font-data text-lg font-semibold text-foreground">{totalDays}</div>
          <div className="text-xs font-caption text-muted-foreground">Total Days</div>
        </div>

        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-center w-8 h-8 bg-success/10 rounded-lg mx-auto mb-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
          </div>
          <div className="font-data text-lg font-semibold text-foreground">{weeklyAverage}</div>
          <div className="text-xs font-caption text-muted-foreground">Weekly Avg</div>
        </div>

        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-center w-8 h-8 bg-warning/10 rounded-lg mx-auto mb-2">
            <Icon name="Target" size={16} className="text-warning" />
          </div>
          <div className="font-data text-lg font-semibold text-foreground">
            {Math.round((currentStreak / bestStreak) * 100)}%
          </div>
          <div className="text-xs font-caption text-muted-foreground">Of Best</div>
        </div>

        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg mx-auto mb-2">
            <Icon name="Award" size={16} className="text-primary" />
          </div>
          <div className="font-data text-lg font-semibold text-foreground">{streakHistory?.length}</div>
          <div className="text-xs font-caption text-muted-foreground">Milestones</div>
        </div>
      </div>
      {/* Recent Streak History */}
      <div>
        <h3 className="text-sm font-heading font-medium text-foreground mb-3">
          Recent Milestones
        </h3>
        <div className="space-y-2">
          {streakHistory?.slice(0, 3)?.map((milestone, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-6 h-6 bg-primary/10 rounded-full">
                  <Icon name="Trophy" size={12} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm font-body font-medium text-foreground">
                    {milestone?.days} Day Streak
                  </div>
                  <div className="text-xs font-caption text-muted-foreground">
                    {milestone?.period}
                  </div>
                </div>
              </div>
              <div className="text-xs font-caption text-muted-foreground">
                {milestone?.achievement}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StreakOverview;