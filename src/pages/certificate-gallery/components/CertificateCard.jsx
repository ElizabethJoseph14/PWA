import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CertificateCard = ({ 
  certificate, 
  onView, 
  onDownload, 
  onShare, 
  onPrint,
  className = '' 
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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

  const getProgressColor = (progress) => {
    if (progress >= 100) return 'text-success';
    if (progress >= 75) return 'text-warning';
    if (progress >= 50) return 'text-accent';
    return 'text-muted-foreground';
  };

  return (
    <div className={`bg-card border border-border rounded-lg shadow-sm hover:shadow-md transition-gentle ${className}`}>
      {/* Certificate Preview */}
      <div className="relative aspect-[4/3] bg-muted rounded-t-lg overflow-hidden">
        {certificate?.earned ? (
          <>
            <Image
              src={certificate?.thumbnailUrl}
              alt={`${certificate?.title} Certificate`}
              className="w-full h-full object-cover"
              onLoad={() => setImageLoaded(true)}
            />
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-spin">
                  <Icon name="Loader2" size={24} className="text-muted-foreground" />
                </div>
              </div>
            )}
            {/* Earned Badge */}
            <div className="absolute top-3 right-3 bg-success text-success-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
              <Icon name="Check" size={12} />
              <span>Earned</span>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <div className="w-16 h-16 bg-muted-foreground/10 rounded-full flex items-center justify-center mb-3">
              <Icon 
                name={getAchievementIcon(certificate?.type)} 
                size={32} 
                className="text-muted-foreground/50" 
              />
            </div>
            <div className="space-y-2">
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    certificate?.progress >= 100 ? 'bg-success' : 'bg-primary'
                  }`}
                  style={{ width: `${Math.min(certificate?.progress, 100)}%` }}
                />
              </div>
              <p className={`text-sm font-medium ${getProgressColor(certificate?.progress)}`}>
                {certificate?.progress}% Complete
              </p>
            </div>
          </div>
        )}
      </div>
      {/* Certificate Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-heading text-lg font-semibold text-foreground line-clamp-2">
            {certificate?.title}
          </h3>
          <Icon 
            name={getAchievementIcon(certificate?.type)} 
            size={20} 
            className="text-primary flex-shrink-0 ml-2" 
          />
        </div>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {certificate?.description}
        </p>

        {certificate?.earned ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Earned on:</span>
              <span className="font-medium text-foreground">
                {formatDate(certificate?.earnedDate)}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onView(certificate)}
                iconName="Eye"
                iconPosition="left"
                iconSize={16}
                className="flex-1"
              >
                View
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDownload(certificate)}
                iconName="Download"
                iconSize={16}
                className="p-2"
              />
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onShare(certificate)}
                iconName="Share2"
                iconSize={16}
                className="p-2"
              />
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onPrint(certificate)}
                iconName="Printer"
                iconSize={16}
                className="p-2"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-sm text-muted-foreground">
              <span className="font-medium">{certificate?.currentValue}</span> of{' '}
              <span className="font-medium">{certificate?.targetValue}</span> {certificate?.unit}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              disabled
              className="w-full"
            >
              {certificate?.progress >= 100 ? 'Processing...' : 'In Progress'}
            </Button>
          </div>
        )}

        {/* Biblical Quote */}
        {certificate?.biblicalQuote && (
          <div className="mt-3 pt-3 border-t border-border">
            <blockquote className="text-xs italic text-muted-foreground text-center">
              "{certificate?.biblicalQuote?.text}"
              <cite className="block mt-1 not-italic font-medium">
                - {certificate?.biblicalQuote?.reference}
              </cite>
            </blockquote>
          </div>
        )}
      </div>
    </div>
  );
};

export default CertificateCard;