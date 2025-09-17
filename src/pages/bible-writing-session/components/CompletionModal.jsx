import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CompletionModal = ({ 
  isOpen, 
  onClose, 
  onViewCertificate, 
  onNextVerse,
  sessionStats,
  className = '' 
}) => {
  if (!isOpen) return null;

  const { 
    accuracy = 95, 
    wordsWritten = 0, 
    timeSpent = 0, 
    typingSpeed = 0,
    perfectWords = 0 
  } = sessionStats || {};

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const getAccuracyBadge = () => {
    if (accuracy >= 95) return { color: 'text-success', icon: 'Trophy', label: 'Excellent!' };
    if (accuracy >= 85) return { color: 'text-primary', icon: 'Star', label: 'Great Job!' };
    return { color: 'text-warning', icon: 'Target', label: 'Good Work!' };
  };

  const badge = getAccuracyBadge();

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-200 flex items-center justify-center p-4">
      <div className={`bg-card border border-border rounded-lg shadow-lg max-w-md w-full ${className}`}>
        {/* Header */}
        <div className="text-center p-6 border-b border-border">
          <div className="flex items-center justify-center w-16 h-16 bg-success/10 text-success rounded-full mx-auto mb-4 animate-breathe">
            <Icon name="CheckCircle" size={32} />
          </div>
          <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
            Session Complete!
          </h2>
          <p className="text-sm font-caption text-muted-foreground">
            You've successfully completed today's writing session
          </p>
        </div>

        {/* Stats */}
        <div className="p-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center p-3 bg-muted/30 rounded-md">
              <div className={`text-2xl font-data font-bold ${badge?.color} mb-1`}>
                {accuracy}%
              </div>
              <div className="text-xs font-caption text-muted-foreground">Accuracy</div>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-md">
              <div className="text-2xl font-data font-bold text-foreground mb-1">
                {wordsWritten}
              </div>
              <div className="text-xs font-caption text-muted-foreground">Words Written</div>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-md">
              <div className="text-2xl font-data font-bold text-accent mb-1">
                {typingSpeed}
              </div>
              <div className="text-xs font-caption text-muted-foreground">WPM</div>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-md">
              <div className="text-2xl font-data font-bold text-primary mb-1">
                {formatTime(timeSpent)}
              </div>
              <div className="text-xs font-caption text-muted-foreground">Time Spent</div>
            </div>
          </div>

          {/* Achievement Badge */}
          <div className="flex items-center justify-center space-x-3 p-4 bg-success/5 border border-success/20 rounded-md mb-6">
            <Icon name={badge?.icon} size={20} className={badge?.color} />
            <span className={`font-body font-medium ${badge?.color}`}>
              {badge?.label}
            </span>
          </div>

          {/* Milestone Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="font-caption text-muted-foreground">Writing Milestone</span>
              <span className="font-caption text-muted-foreground">7/10 sessions</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-primary h-2 rounded-full transition-all duration-500" style={{ width: '70%' }} />
            </div>
            <p className="text-xs font-caption text-muted-foreground mt-2">
              3 more sessions to earn your next certificate!
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col space-y-3 p-6 border-t border-border">
          <Button
            variant="default"
            onClick={onViewCertificate}
            iconName="Award"
            iconPosition="left"
            iconSize={16}
            fullWidth
          >
            View Certificates
          </Button>
          
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={onNextVerse}
              iconName="ArrowRight"
              iconPosition="right"
              iconSize={16}
              className="flex-1"
            >
              Next Verse
            </Button>
            
            <Button
              variant="ghost"
              onClick={onClose}
              className="flex-1"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompletionModal;