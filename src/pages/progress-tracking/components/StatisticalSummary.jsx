import React from 'react';
import Icon from '../../../components/AppIcon';

const StatisticalSummary = ({ statistics, className = '' }) => {
  const { 
    favoriteVerses, 
    readingTimes, 
    consistencyPatterns, 
    weeklyStats,
    monthlyTrends 
  } = statistics;

  const getTimeIcon = (hour) => {
    if (hour >= 5 && hour < 12) return 'Sunrise';
    if (hour >= 12 && hour < 17) return 'Sun';
    if (hour >= 17 && hour < 21) return 'Sunset';
    return 'Moon';
  };

  const getConsistencyColor = (percentage) => {
    if (percentage >= 80) return 'text-success';
    if (percentage >= 60) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className={`bg-card rounded-lg border border-border p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Spiritual Insights
        </h2>
        <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-lg">
          <Icon name="BarChart3" size={24} className="text-accent" />
        </div>
      </div>
      {/* Favorite Verses */}
      <div className="mb-6">
        <h3 className="text-sm font-heading font-medium text-foreground mb-3 flex items-center">
          <Icon name="Heart" size={16} className="mr-2 text-error" />
          Most Loved Verses
        </h3>
        <div className="space-y-3">
          {favoriteVerses?.slice(0, 3)?.map((verse, index) => (
            <div key={index} className="p-3 bg-muted/30 rounded-lg">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="text-sm font-body font-medium text-foreground mb-1">
                    {verse?.reference}
                  </div>
                  <div className="text-xs font-caption text-muted-foreground line-clamp-2">
                    "{verse?.text}"
                  </div>
                </div>
                <div className="flex items-center space-x-1 ml-3">
                  <Icon name="Heart" size={12} className="text-error fill-current" />
                  <span className="text-xs font-caption text-muted-foreground">
                    {verse?.interactions}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Reading Times */}
      <div className="mb-6">
        <h3 className="text-sm font-heading font-medium text-foreground mb-3 flex items-center">
          <Icon name="Clock" size={16} className="mr-2 text-primary" />
          Preferred Reading Times
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {readingTimes?.map((time, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name={getTimeIcon(time?.hour)} size={16} className="text-accent" />
                <span className="text-sm font-body text-foreground">{time?.period}</span>
              </div>
              <div className="text-xs font-caption text-muted-foreground">
                {time?.percentage}%
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Consistency Patterns */}
      <div className="mb-6">
        <h3 className="text-sm font-heading font-medium text-foreground mb-3 flex items-center">
          <Icon name="TrendingUp" size={16} className="mr-2 text-success" />
          Consistency Patterns
        </h3>
        <div className="grid grid-cols-1 gap-3">
          {consistencyPatterns?.map((pattern, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="Calendar" size={16} className="text-primary" />
                <div>
                  <div className="text-sm font-body font-medium text-foreground">
                    {pattern?.period}
                  </div>
                  <div className="text-xs font-caption text-muted-foreground">
                    {pattern?.description}
                  </div>
                </div>
              </div>
              <div className={`font-data text-sm font-semibold ${getConsistencyColor(pattern?.percentage)}`}>
                {pattern?.percentage}%
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Weekly Performance */}
      <div className="mb-6">
        <h3 className="text-sm font-heading font-medium text-foreground mb-3 flex items-center">
          <Icon name="Calendar" size={16} className="mr-2 text-warning" />
          Weekly Performance
        </h3>
        <div className="grid grid-cols-7 gap-1">
          {weeklyStats?.map((day, index) => (
            <div key={index} className="text-center">
              <div className="text-xs font-caption text-muted-foreground mb-1">
                {day?.name}
              </div>
              <div className={`w-full h-8 rounded-lg flex items-center justify-center text-xs font-data font-medium transition-gentle ${
                day?.percentage >= 80 ? 'bg-success text-success-foreground' :
                day?.percentage >= 60 ? 'bg-warning text-warning-foreground' :
                day?.percentage >= 40 ? 'bg-accent text-accent-foreground': 'bg-muted text-muted-foreground'
              }`}>
                {day?.percentage}%
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Monthly Trends */}
      <div>
        <h3 className="text-sm font-heading font-medium text-foreground mb-3 flex items-center">
          <Icon name="Activity" size={16} className="mr-2 text-accent" />
          Monthly Trends
        </h3>
        <div className="space-y-2">
          {monthlyTrends?.map((trend, index) => (
            <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/30 transition-gentle">
              <div className="flex items-center space-x-2">
                <Icon 
                  name={trend?.trend === 'up' ? 'TrendingUp' : trend?.trend === 'down' ? 'TrendingDown' : 'Minus'} 
                  size={14} 
                  className={`${
                    trend?.trend === 'up' ? 'text-success' : 
                    trend?.trend === 'down'? 'text-error' : 'text-muted-foreground'
                  }`} 
                />
                <span className="text-sm font-body text-foreground">{trend?.month}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-caption text-muted-foreground">
                  {trend?.activities} activities
                </span>
                <span className={`text-xs font-data font-medium ${
                  trend?.change > 0 ? 'text-success' : 
                  trend?.change < 0 ? 'text-error': 'text-muted-foreground'
                }`}>
                  {trend?.change > 0 ? '+' : ''}{trend?.change}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatisticalSummary;