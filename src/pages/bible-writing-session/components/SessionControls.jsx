import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SessionControls = ({ 
  onRestart, 
  onSkip, 
  onPause, 
  onResume,
  isPaused = false,
  canSkip = true,
  sessionTime = 0,
  className = '' 
}) => {
  const [showConfirmRestart, setShowConfirmRestart] = useState(false);
  const [showConfirmSkip, setShowConfirmSkip] = useState(false);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const handleRestart = () => {
    if (showConfirmRestart) {
      onRestart();
      setShowConfirmRestart(false);
    } else {
      setShowConfirmRestart(true);
      setTimeout(() => setShowConfirmRestart(false), 3000);
    }
  };

  const handleSkip = () => {
    if (showConfirmSkip) {
      onSkip();
      setShowConfirmSkip(false);
    } else {
      setShowConfirmSkip(true);
      setTimeout(() => setShowConfirmSkip(false), 3000);
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg shadow-sm p-4 ${className}`}>
      <div className="flex items-center justify-between">
        {/* Session Timer */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-accent/10 text-accent rounded-md">
            <Icon name="Clock" size={20} />
          </div>
          <div>
            <div className="text-lg font-data font-semibold text-foreground">
              {formatTime(sessionTime)}
            </div>
            <div className="text-xs font-caption text-muted-foreground">
              Session Time
            </div>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center space-x-2">
          {/* Pause/Resume */}
          <Button
            variant="ghost"
            size="sm"
            onClick={isPaused ? onResume : onPause}
            iconName={isPaused ? "Play" : "Pause"}
            iconSize={16}
            className="hidden md:flex"
          />

          {/* Restart */}
          <Button
            variant={showConfirmRestart ? "destructive" : "ghost"}
            size="sm"
            onClick={handleRestart}
            iconName={showConfirmRestart ? "AlertTriangle" : "RotateCcw"}
            iconSize={16}
          >
            {showConfirmRestart ? "Confirm?" : "Restart"}
          </Button>

          {/* Skip */}
          {canSkip && (
            <Button
              variant={showConfirmSkip ? "warning" : "ghost"}
              size="sm"
              onClick={handleSkip}
              iconName={showConfirmSkip ? "AlertTriangle" : "SkipForward"}
              iconSize={16}
            >
              {showConfirmSkip ? "Confirm?" : "Skip"}
            </Button>
          )}
        </div>
      </div>

      {/* Session Status */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isPaused ? 'bg-warning' : 'bg-success animate-pulse'}`} />
              <span className="font-caption text-muted-foreground">
                {isPaused ? 'Session Paused' : 'Active Session'}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Keyboard" size={14} />
              <span className="font-caption">Ctrl+S to save</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionControls;