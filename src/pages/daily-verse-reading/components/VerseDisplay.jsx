import React from 'react';

const VerseDisplay = ({ verse, className = '' }) => {
  if (!verse) return null;

  return (
    <div className={`bg-card rounded-lg p-6 lg:p-8 shadow-md border border-border ${className}`}>
      {/* Verse Reference */}
      <div className="text-center mb-6">
        <h2 className="text-xl lg:text-2xl font-heading font-semibold text-primary mb-2">
          {verse?.reference}
        </h2>
        <div className="w-16 h-0.5 bg-primary/30 mx-auto"></div>
      </div>
      {/* Verse Text */}
      <div className="text-center">
        <blockquote className="text-lg lg:text-xl leading-relaxed text-foreground font-body italic">
          "{verse?.text}"
        </blockquote>
        
        {/* Translation */}
        <cite className="block mt-4 text-sm font-caption text-muted-foreground not-italic">
          — {verse?.translation}
        </cite>
      </div>
      {/* Reflection Note */}
      {verse?.reflection && (
        <div className="mt-6 p-4 bg-muted/50 rounded-gentle border-l-4 border-accent">
          <p className="text-sm font-body text-muted-foreground italic">
            {verse?.reflection}
          </p>
        </div>
      )}
    </div>
  );
};

export default VerseDisplay;