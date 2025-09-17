import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VerseReference = ({ verse, isCollapsed, onToggleCollapse, className = '' }) => {
  const [fontSize, setFontSize] = useState('text-base');

  const fontSizes = [
    { value: 'text-sm', label: 'Small' },
    { value: 'text-base', label: 'Medium' },
    { value: 'text-lg', label: 'Large' },
    { value: 'text-xl', label: 'Extra Large' }
  ];

  const handleFontSizeChange = () => {
    const currentIndex = fontSizes?.findIndex(size => size?.value === fontSize);
    const nextIndex = (currentIndex + 1) % fontSizes?.length;
    setFontSize(fontSizes?.[nextIndex]?.value);
  };

  return (
    <div className={`bg-card border border-border rounded-lg shadow-sm ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 bg-accent/10 text-accent rounded-md">
            <Icon name="BookOpen" size={18} />
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              Reference Verse
            </h3>
            <p className="text-sm font-caption text-muted-foreground">
              {verse?.reference}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Font Size Control */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleFontSizeChange}
            iconName="Type"
            iconSize={16}
            className="hidden md:flex"
            title="Change font size"
          />

          {/* Collapse Toggle - Mobile Only */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleCollapse}
            iconName={isCollapsed ? "ChevronDown" : "ChevronUp"}
            iconSize={16}
            className="md:hidden"
          />
        </div>
      </div>
      {/* Verse Content */}
      <div className={`transition-all duration-300 ${isCollapsed ? 'h-0 overflow-hidden' : 'h-auto'}`}>
        <div className="p-6">
          <div className={`${fontSize} leading-relaxed text-foreground font-body space-y-4`}>
            {verse?.text?.split('\n')?.map((paragraph, index) => (
              <p key={index} className="text-justify">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Verse Details */}
          <div className="mt-6 pt-4 border-t border-border">
            <div className="flex flex-wrap items-center gap-4 text-sm font-caption text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={14} />
                <span>Today's Writing</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={14} />
                <span>Est. {verse?.estimatedTime} min</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="FileText" size={14} />
                <span>{verse?.wordCount} words</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerseReference;