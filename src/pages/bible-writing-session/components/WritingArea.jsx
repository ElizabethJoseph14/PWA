import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WritingArea = ({ 
  targetText, 
  userText, 
  onTextChange, 
  onSave, 
  onComplete,
  progress,
  className = '' 
}) => {
  const [isTyping, setIsTyping] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [wordCount, setWordCount] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const textareaRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    if (!startTime && userText?.length > 0) {
      setStartTime(Date.now());
    }

    // Calculate typing metrics
    if (startTime && userText?.length > 0) {
      const timeElapsed = (Date.now() - startTime) / 1000 / 60; // minutes
      const wordsTyped = userText?.trim()?.split(/\s+/)?.length;
      setWordCount(wordsTyped);
      setTypingSpeed(Math.round(wordsTyped / timeElapsed) || 0);
    }

    // Calculate accuracy
    const calculateAccuracy = () => {
      if (userText?.length === 0) return 100;
      
      const targetWords = targetText?.toLowerCase()?.split(/\s+/);
      const userWords = userText?.toLowerCase()?.split(/\s+/);
      
      let correctWords = 0;
      const minLength = Math.min(targetWords?.length, userWords?.length);
      
      for (let i = 0; i < minLength; i++) {
        if (targetWords?.[i] === userWords?.[i]) {
          correctWords++;
        }
      }
      
      return Math.round((correctWords / Math.max(userWords?.length, 1)) * 100);
    };

    setAccuracy(calculateAccuracy());
  }, [userText, targetText, startTime]);

  const handleTextChange = (e) => {
    const newText = e?.target?.value;
    onTextChange(newText);
    
    setIsTyping(true);
    
    // Clear existing timeout
    if (typingTimeoutRef?.current) {
      clearTimeout(typingTimeoutRef?.current);
    }
    
    // Set new timeout to detect when user stops typing
    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyDown = (e) => {
    // Auto-save on Ctrl+S
    if (e?.ctrlKey && e?.key === 's') {
      e?.preventDefault();
      onSave();
    }
  };

  const getProgressColor = () => {
    if (progress >= 90) return 'text-success';
    if (progress >= 70) return 'text-warning';
    return 'text-primary';
  };

  const getAccuracyColor = () => {
    if (accuracy >= 90) return 'text-success';
    if (accuracy >= 70) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className={`bg-card border border-border rounded-lg shadow-sm h-full flex flex-col ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 bg-primary/10 text-primary rounded-md">
            <Icon name="PenTool" size={18} />
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Writing Area
            </h3>
            <p className="text-sm font-caption text-muted-foreground">
              Type the verse to practice scripture writing
            </p>
          </div>
        </div>

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-center space-x-2 text-primary">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span className="text-sm font-caption">Typing...</span>
          </div>
        )}
      </div>

      {/* Writing Stats */}
      <div className="px-4 py-3 bg-muted/30 border-b border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="flex flex-col">
            <span className={`text-lg font-data font-semibold ${getProgressColor()}`}>
              {progress}%
            </span>
            <span className="text-xs font-caption text-muted-foreground">Progress</span>
          </div>
          <div className="flex flex-col">
            <span className={`text-lg font-data font-semibold ${getAccuracyColor()}`}>
              {accuracy}%
            </span>
            <span className="text-xs font-caption text-muted-foreground">Accuracy</span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-data font-semibold text-foreground">
              {wordCount}
            </span>
            <span className="text-xs font-caption text-muted-foreground">Words</span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-data font-semibold text-accent">
              {typingSpeed}
            </span>
            <span className="text-xs font-caption text-muted-foreground">WPM</span>
          </div>
        </div>
      </div>

      {/* Text Area */}
      <div className="flex-1 p-4">
        <textarea
          ref={textareaRef}
          value={userText}
          onChange={handleTextChange}
          onKeyDown={handleKeyDown}
          placeholder="Start typing the verse here..."
          className="w-full h-full resize-none border-0 outline-none bg-transparent text-base leading-relaxed font-body text-foreground placeholder-muted-foreground"
          style={{ minHeight: '300px' }}
        />
      </div>

      {/* Progress Bar */}
      <div className="px-4 pb-2">
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-300 ${
              progress >= 90 ? 'bg-success' : 
              progress >= 70 ? 'bg-warning' : 'bg-primary'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between p-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onSave}
            iconName="Save"
            iconPosition="left"
            iconSize={16}
          >
            Save Progress
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          {progress >= 80 && (
            <Button
              variant="default"
              size="sm"
              onClick={onComplete}
              iconName="Check"
              iconPosition="left"
              iconSize={16}
              className="animate-breathe"
            >
              Complete Session
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default WritingArea;