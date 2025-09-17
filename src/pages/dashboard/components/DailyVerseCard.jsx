import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DailyVerseCard = ({ verse, onLike, onShare, onAcknowledge }) => {
  const [isLiked, setIsLiked] = useState(verse?.isLiked || false);
  const [isAcknowledged, setIsAcknowledged] = useState(verse?.isAcknowledged || false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike(verse?.id, !isLiked);
  };

  const handleAcknowledge = () => {
    setIsAcknowledged(true);
    onAcknowledge(verse?.id);
  };

  const handleShare = () => {
    onShare(verse);
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-md p-6 transition-breathing hover:shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="BookOpen" size={20} className="text-primary" />
          <span className="text-sm font-caption text-muted-foreground">Today's Verse</span>
        </div>
        <span className="text-xs font-caption text-muted-foreground">
          {new Date()?.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'short', 
            day: 'numeric' 
          })}
        </span>
      </div>
      {/* Verse Content */}
      <div className="mb-6">
        <blockquote className="text-lg font-heading text-foreground leading-relaxed mb-3 italic">
          "{verse?.text}"
        </blockquote>
        <cite className="text-sm font-caption text-primary font-medium">
          — {verse?.reference}
        </cite>
      </div>
      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            variant={isLiked ? "default" : "ghost"}
            size="sm"
            onClick={handleLike}
            iconName="Heart"
            iconPosition="left"
            iconSize={16}
            className={`transition-gentle ${isLiked ? 'animate-breathe' : ''}`}
          >
            {isLiked ? 'Loved' : 'Love'}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleShare}
            iconName="Share2"
            iconPosition="left"
            iconSize={16}
          >
            Share
          </Button>
        </div>

        {!isAcknowledged && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleAcknowledge}
            iconName="Check"
            iconPosition="left"
            iconSize={16}
            className="border-success text-success hover:bg-success hover:text-success-foreground"
          >
            Mark as Read
          </Button>
        )}

        {isAcknowledged && (
          <div className="flex items-center space-x-2 text-success">
            <Icon name="CheckCircle" size={16} />
            <span className="text-sm font-caption">Read Today</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DailyVerseCard;