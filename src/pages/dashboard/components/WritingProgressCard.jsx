import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WritingProgressCard = ({ progress }) => {
  const navigate = useNavigate();

  const handleResumeWriting = () => {
    navigate('/bible-writing-session');
  };

  const handleViewProgress = () => {
    navigate('/progress-tracking');
  };

  const progressPercentage = (progress?.completedVerses / progress?.totalVerses) * 100;

  return (
    <div className="bg-card border border-border rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="PenTool" size={20} className="text-primary" />
          <h3 className="font-heading text-lg font-semibold text-foreground">Writing Progress</h3>
        </div>
        
        {progress?.hasActiveSession && (
          <div className="flex items-center space-x-1 text-accent">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-xs font-caption">Active Session</span>
          </div>
        )}
      </div>
      {/* Current Book */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-caption text-muted-foreground">Current Book</span>
          <span className="text-sm font-caption text-foreground font-medium">
            {Math.round(progressPercentage)}% Complete
          </span>
        </div>
        
        <h4 className="font-heading text-base font-semibold text-foreground mb-2">
          {progress?.currentBook}
        </h4>
        
        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2 mb-2">
          <div 
            className="bg-primary rounded-full h-2 transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        
        <div className="flex items-center justify-between text-xs font-caption text-muted-foreground">
          <span>{progress?.completedVerses} of {progress?.totalVerses} verses</span>
          <span>{progress?.totalVerses - progress?.completedVerses} remaining</span>
        </div>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <div className="text-lg font-data font-semibold text-foreground">
            {progress?.totalDaysWriting}
          </div>
          <div className="text-xs font-caption text-muted-foreground">Days Writing</div>
        </div>
        
        <div className="text-center">
          <div className="text-lg font-data font-semibold text-foreground">
            {progress?.averageSessionTime}
          </div>
          <div className="text-xs font-caption text-muted-foreground">Avg Session</div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex items-center space-x-2">
        <Button
          variant="default"
          size="sm"
          onClick={handleResumeWriting}
          iconName={progress?.hasActiveSession ? "Play" : "PenTool"}
          iconPosition="left"
          iconSize={16}
          className="flex-1"
        >
          {progress?.hasActiveSession ? 'Resume Writing' : 'Start Writing'}
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={handleViewProgress}
          iconName="TrendingUp"
          iconSize={16}
          className="px-3"
        />
      </div>
      {/* Last Session Info */}
      {progress?.lastSession && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-xs font-caption text-muted-foreground">
            <span>Last session: {progress?.lastSession?.date}</span>
            <span>{progress?.lastSession?.versesWritten} verses written</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default WritingProgressCard;