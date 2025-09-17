import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractionControls = ({ 
  verse,
  isLiked = false,
  isRead = false,
  onLike = () => {},
  onShare = () => {},
  onMarkAsRead = () => {},
  className = ''
}) => {
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [celebrateRead, setCelebrateRead] = useState(false);

  const handleMarkAsRead = () => {
    if (!isRead) {
      setCelebrateRead(true);
      setTimeout(() => setCelebrateRead(false), 600);
    }
    onMarkAsRead();
  };

  const handleShare = (platform) => {
    const shareText = `"${verse?.text}" - ${verse?.reference}`;
    const shareUrl = window.location?.href;
    
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
      copy: shareText
    };

    if (platform === 'copy') {
      navigator.clipboard?.writeText(shareText);
      onShare('copy');
    } else {
      window.open(shareUrls?.[platform], '_blank', 'width=600,height=400');
      onShare(platform);
    }
    
    setShowShareMenu(false);
  };

  return (
    <div className={`flex items-center justify-center space-x-4 ${className}`}>
      {/* Like Button */}
      <Button
        variant={isLiked ? "default" : "outline"}
        size="sm"
        onClick={onLike}
        iconName="Heart"
        iconPosition="left"
        iconSize={18}
        className={`transition-gentle ${isLiked ? 'animate-breathe' : ''}`}
      >
        {isLiked ? 'Liked' : 'Like'}
      </Button>
      {/* Share Button */}
      <div className="relative">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowShareMenu(!showShareMenu)}
          iconName="Share2"
          iconPosition="left"
          iconSize={18}
          className="transition-gentle"
        >
          Share
        </Button>

        {/* Share Menu */}
        {showShareMenu && (
          <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-popover border border-border rounded-gentle shadow-lg z-50 min-w-48">
            <div className="py-2">
              <button
                onClick={() => handleShare('twitter')}
                className="w-full flex items-center px-4 py-2 text-sm hover:bg-muted transition-gentle text-popover-foreground"
              >
                <Icon name="Twitter" size={16} className="mr-3" />
                Share on Twitter
              </button>
              <button
                onClick={() => handleShare('facebook')}
                className="w-full flex items-center px-4 py-2 text-sm hover:bg-muted transition-gentle text-popover-foreground"
              >
                <Icon name="Facebook" size={16} className="mr-3" />
                Share on Facebook
              </button>
              <button
                onClick={() => handleShare('whatsapp')}
                className="w-full flex items-center px-4 py-2 text-sm hover:bg-muted transition-gentle text-popover-foreground"
              >
                <Icon name="MessageCircle" size={16} className="mr-3" />
                Share on WhatsApp
              </button>
              <button
                onClick={() => handleShare('copy')}
                className="w-full flex items-center px-4 py-2 text-sm hover:bg-muted transition-gentle text-popover-foreground"
              >
                <Icon name="Copy" size={16} className="mr-3" />
                Copy to Clipboard
              </button>
            </div>
          </div>
        )}
      </div>
      {/* Mark as Read Button */}
      <Button
        variant={isRead ? "success" : "default"}
        size="sm"
        onClick={handleMarkAsRead}
        iconName={isRead ? "CheckCircle" : "Circle"}
        iconPosition="left"
        iconSize={18}
        className={`transition-gentle ${celebrateRead ? 'animate-celebrate' : ''}`}
        disabled={isRead}
      >
        {isRead ? 'Read' : 'Mark as Read'}
      </Button>
      {/* Celebration Particles */}
      {celebrateRead && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(5)]?.map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-success rounded-full animate-celebrate"
              style={{
                left: `${50 + (i - 2) * 15}%`,
                top: '50%',
                animationDelay: `${i * 100}ms`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default InteractionControls;