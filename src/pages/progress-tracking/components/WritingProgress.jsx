import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WritingProgress = ({ writingData, onViewCertificates, className = '' }) => {
  const { 
    completedVerses, 
    totalVerses, 
    accuracyRate, 
    certificates, 
    recentSessions,
    favoriteBooks 
  } = writingData;

  const progressPercentage = (completedVerses / totalVerses) * 100;

  return (
    <div className={`bg-card rounded-lg border border-border p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Writing Progress
        </h2>
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <Icon name="PenTool" size={24} className="text-primary" />
        </div>
      </div>
      {/* Progress Overview */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-body text-foreground">Verses Completed</span>
          <span className="font-data text-sm font-medium text-foreground">
            {completedVerses}/{totalVerses}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary rounded-full h-2 transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <div className="text-xs font-caption text-muted-foreground mt-1">
          {Math.round(progressPercentage)}% of current book completed
        </div>
      </div>
      {/* Writing Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-center w-8 h-8 bg-success/10 rounded-lg mx-auto mb-2">
            <Icon name="CheckCircle" size={16} className="text-success" />
          </div>
          <div className="font-data text-lg font-semibold text-foreground">{accuracyRate}%</div>
          <div className="text-xs font-caption text-muted-foreground">Accuracy</div>
        </div>

        <div className="text-center p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-center w-8 h-8 bg-accent/10 rounded-lg mx-auto mb-2">
            <Icon name="Award" size={16} className="text-accent" />
          </div>
          <div className="font-data text-lg font-semibold text-foreground">{certificates}</div>
          <div className="text-xs font-caption text-muted-foreground">Certificates</div>
        </div>

        <div className="text-center p-4 bg-muted/50 rounded-lg col-span-2 lg:col-span-1">
          <div className="flex items-center justify-center w-8 h-8 bg-warning/10 rounded-lg mx-auto mb-2">
            <Icon name="BookOpen" size={16} className="text-warning" />
          </div>
          <div className="font-data text-lg font-semibold text-foreground">{favoriteBooks?.length}</div>
          <div className="text-xs font-caption text-muted-foreground">Books Started</div>
        </div>
      </div>
      {/* Recent Writing Sessions */}
      <div className="mb-6">
        <h3 className="text-sm font-heading font-medium text-foreground mb-3">
          Recent Sessions
        </h3>
        <div className="space-y-2">
          {recentSessions?.slice(0, 3)?.map((session, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-6 h-6 bg-primary/10 rounded-full">
                  <Icon name="Edit3" size={12} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm font-body font-medium text-foreground">
                    {session?.book} {session?.chapter}:{session?.verse}
                  </div>
                  <div className="text-xs font-caption text-muted-foreground">
                    {session?.date} • {session?.duration}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={12} className="text-warning fill-current" />
                <span className="text-xs font-caption text-muted-foreground">
                  {session?.accuracy}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          onClick={onViewCertificates}
          iconName="Award"
          iconPosition="left"
          className="flex-1"
        >
          View Certificates
        </Button>
        <Button
          variant="default"
          iconName="PenTool"
          iconPosition="left"
          className="flex-1"
        >
          Continue Writing
        </Button>
      </div>
    </div>
  );
};

export default WritingProgress;