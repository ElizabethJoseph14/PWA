import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const CertificateViewer = ({ 
  certificate, 
  isOpen, 
  onClose, 
  onDownload, 
  onShare, 
  onPrint 
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const certificateRef = useRef(null);

  if (!isOpen || !certificate) return null;

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleDownload = async () => {
    setIsLoading(true);
    try {
      await onDownload(certificate);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    await onShare(certificate);
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-150 p-4">
      <div className="bg-background rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="Award" size={18} className="text-primary" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-semibold text-foreground">
                {certificate?.title}
              </h2>
              <p className="text-sm text-muted-foreground">
                Earned on {formatDate(certificate?.earnedDate)}
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
            iconSize={20}
            className="p-2"
          />
        </div>

        {/* Certificate Content */}
        <div className="flex-1 overflow-auto">
          <div ref={certificateRef} className="p-8">
            {/* Certificate Design */}
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/20 rounded-lg p-8 text-center space-y-6">
              {/* Header Decoration */}
              <div className="flex items-center justify-center space-x-4 mb-6">
                <div className="w-1 h-12 bg-primary rounded-full" />
                <Icon name="Book" size={48} className="text-primary" />
                <div className="w-1 h-12 bg-primary rounded-full" />
              </div>

              {/* Title */}
              <div className="space-y-2">
                <h1 className="font-heading text-3xl font-bold text-primary">
                  Certificate of Achievement
                </h1>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
              </div>

              {/* Recipient */}
              <div className="space-y-4">
                <p className="text-lg text-muted-foreground">
                  This is to certify that
                </p>
                <p className="font-heading text-2xl font-bold text-foreground border-b-2 border-primary/30 pb-2 inline-block">
                  Bible Study Practitioner
                </p>
                <p className="text-lg text-muted-foreground">
                  has successfully completed
                </p>
              </div>

              {/* Achievement */}
              <div className="bg-background/50 rounded-lg p-6 space-y-3">
                <h2 className="font-heading text-xl font-semibold text-foreground">
                  {certificate?.title}
                </h2>
                <p className="text-muted-foreground">
                  {certificate?.description}
                </p>
                
                {certificate?.details && (
                  <div className="text-sm text-muted-foreground space-y-1">
                    {certificate?.details?.map((detail, index) => (
                      <p key={index}>• {detail}</p>
                    ))}
                  </div>
                )}
              </div>

              {/* Biblical Quote */}
              {certificate?.biblicalQuote && (
                <div className="bg-accent/10 rounded-lg p-4 border-l-4 border-accent">
                  <blockquote className="text-accent-foreground italic">
                    "{certificate?.biblicalQuote?.text}"
                  </blockquote>
                  <cite className="block mt-2 text-sm font-medium text-accent">
                    - {certificate?.biblicalQuote?.reference}
                  </cite>
                </div>
              )}

              {/* Date and Signature Area */}
              <div className="flex items-end justify-between pt-8 mt-8 border-t border-border">
                <div className="text-left">
                  <p className="text-sm text-muted-foreground mb-1">Date Earned</p>
                  <p className="font-medium text-foreground">
                    {formatDate(certificate?.earnedDate)}
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-32 h-16 bg-primary/5 rounded border-2 border-dashed border-primary/30 flex items-center justify-center mb-2">
                    <Icon name="Seal" size={32} className="text-primary/50" />
                  </div>
                  <p className="text-xs text-muted-foreground">Digital Seal</p>
                </div>
                
                <div className="text-right">
                  <p className="text-sm text-muted-foreground mb-1">Bible Streak</p>
                  <p className="font-medium text-foreground">
                    Spiritual Growth Platform
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between p-4 border-t border-border bg-muted/30">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
              loading={isLoading}
              iconName="Download"
              iconPosition="left"
              iconSize={16}
            >
              Download PDF
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrint}
              iconName="Printer"
              iconPosition="left"
              iconSize={16}
            >
              Print
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleShare}
              iconName="Share2"
              iconPosition="left"
              iconSize={16}
            >
              Share
            </Button>
          </div>
          
          <Button
            variant="default"
            size="sm"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CertificateViewer;