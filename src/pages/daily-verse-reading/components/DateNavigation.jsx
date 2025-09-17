import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DateNavigation = ({ 
  currentDate,
  onDateChange = () => {},
  canGoNext = true,
  canGoPrevious = true,
  className = ''
}) => {
  const [showDatePicker, setShowDatePicker] = useState(false);

  const formatDate = (date) => {
    return date?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handlePreviousDay = () => {
    if (!canGoPrevious) return;
    const previousDay = new Date(currentDate);
    previousDay?.setDate(previousDay?.getDate() - 1);
    onDateChange(previousDay);
  };

  const handleNextDay = () => {
    if (!canGoNext) return;
    const nextDay = new Date(currentDate);
    nextDay?.setDate(nextDay?.getDate() + 1);
    onDateChange(nextDay);
  };

  const handleDateSelect = (event) => {
    const selectedDate = new Date(event.target.value);
    onDateChange(selectedDate);
    setShowDatePicker(false);
  };

  const isToday = (date) => {
    const today = new Date();
    return date?.toDateString() === today?.toDateString();
  };

  const maxDate = new Date()?.toISOString()?.split('T')?.[0];
  const minDate = new Date('2024-01-01')?.toISOString()?.split('T')?.[0];

  return (
    <div className={`flex items-center justify-between bg-card rounded-gentle p-4 border border-border ${className}`}>
      {/* Previous Day Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={handlePreviousDay}
        disabled={!canGoPrevious}
        iconName="ChevronLeft"
        iconSize={20}
        className="transition-gentle"
      >
        <span className="hidden sm:inline ml-2">Previous</span>
      </Button>
      {/* Current Date Display */}
      <div className="flex flex-col items-center flex-1 mx-4">
        <button
          onClick={() => setShowDatePicker(!showDatePicker)}
          className="text-center hover:bg-muted rounded-gentle p-2 transition-gentle"
        >
          <h3 className="text-lg font-heading font-semibold text-foreground">
            {formatDate(currentDate)}
          </h3>
          {isToday(currentDate) && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-caption bg-success/10 text-success mt-1">
              <Icon name="Calendar" size={12} className="mr-1" />
              Today
            </span>
          )}
        </button>

        {/* Date Picker */}
        {showDatePicker && (
          <div className="absolute top-full mt-2 bg-popover border border-border rounded-gentle shadow-lg z-50">
            <input
              type="date"
              value={currentDate?.toISOString()?.split('T')?.[0]}
              onChange={handleDateSelect}
              min={minDate}
              max={maxDate}
              className="p-3 bg-transparent text-popover-foreground border-none outline-none"
            />
          </div>
        )}
      </div>
      {/* Next Day Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={handleNextDay}
        disabled={!canGoNext}
        iconName="ChevronRight"
        iconSize={20}
        className="transition-gentle"
      >
        <span className="hidden sm:inline mr-2">Next</span>
      </Button>
    </div>
  );
};

export default DateNavigation;