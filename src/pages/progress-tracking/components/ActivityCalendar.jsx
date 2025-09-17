import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityCalendar = ({ activityData, className = '' }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const getDaysInMonth = (date) => {
    const year = date?.getFullYear();
    const month = date?.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay?.getDate();
    const startingDayOfWeek = firstDay?.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days?.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = `${year}-${String(month + 1)?.padStart(2, '0')}-${String(day)?.padStart(2, '0')}`;
      const activity = activityData?.[dateKey] || { reading: false, writing: false };
      days?.push({
        day,
        date: dateKey,
        ...activity
      });
    }
    
    return days;
  };

  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    newMonth?.setMonth(currentMonth?.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

  const getActivityStatus = (day) => {
    if (!day) return '';
    
    if (day?.reading && day?.writing) {
      return 'bg-success text-success-foreground';
    } else if (day?.reading || day?.writing) {
      return 'bg-warning text-warning-foreground';
    } else {
      return 'bg-muted text-muted-foreground';
    }
  };

  const getActivityIcon = (day) => {
    if (!day) return null;
    
    if (day?.reading && day?.writing) {
      return <Icon name="CheckCircle2" size={12} />;
    } else if (day?.reading) {
      return <Icon name="BookOpen" size={12} />;
    } else if (day?.writing) {
      return <Icon name="PenTool" size={12} />;
    }
    return null;
  };

  const days = getDaysInMonth(currentMonth);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className={`bg-card rounded-lg border border-border p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Activity Calendar
        </h2>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigateMonth(-1)}
            iconName="ChevronLeft"
            iconSize={16}
            className="p-2"
          />
          <div className="text-sm font-heading font-medium text-foreground min-w-[120px] text-center">
            {monthNames?.[currentMonth?.getMonth()]} {currentMonth?.getFullYear()}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigateMonth(1)}
            iconName="ChevronRight"
            iconSize={16}
            className="p-2"
          />
        </div>
      </div>
      {/* Legend */}
      <div className="flex items-center justify-center space-x-4 mb-4 text-xs font-caption">
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-success rounded-full"></div>
          <span className="text-muted-foreground">Both Activities</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-warning rounded-full"></div>
          <span className="text-muted-foreground">One Activity</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-muted rounded-full"></div>
          <span className="text-muted-foreground">No Activity</span>
        </div>
      </div>
      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Week day headers */}
        {weekDays?.map((day) => (
          <div key={day} className="text-center text-xs font-caption text-muted-foreground p-2">
            {day}
          </div>
        ))}
        
        {/* Calendar days */}
        {days?.map((day, index) => (
          <div
            key={index}
            className={`aspect-square flex items-center justify-center text-xs font-data rounded-lg transition-gentle relative ${
              day ? getActivityStatus(day) : ''
            } ${day ? 'cursor-pointer hover:scale-105' : ''}`}
            title={day ? `${day?.date}: ${day?.reading ? 'Reading' : ''}${day?.reading && day?.writing ? ' & ' : ''}${day?.writing ? 'Writing' : ''}` : ''}
          >
            {day && (
              <>
                <span className="font-medium">{day?.day}</span>
                {getActivityIcon(day) && (
                  <div className="absolute bottom-0 right-0 transform translate-x-1 translate-y-1">
                    {getActivityIcon(day)}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
      {/* Monthly Summary */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="font-data text-lg font-semibold text-success">
              {days?.filter(day => day && day?.reading && day?.writing)?.length}
            </div>
            <div className="text-xs font-caption text-muted-foreground">Complete Days</div>
          </div>
          <div>
            <div className="font-data text-lg font-semibold text-warning">
              {days?.filter(day => day && (day?.reading || day?.writing) && !(day?.reading && day?.writing))?.length}
            </div>
            <div className="text-xs font-caption text-muted-foreground">Partial Days</div>
          </div>
          <div>
            <div className="font-data text-lg font-semibold text-foreground">
              {Math.round((days?.filter(day => day && (day?.reading || day?.writing))?.length / days?.filter(day => day)?.length) * 100)}%
            </div>
            <div className="text-xs font-caption text-muted-foreground">Active Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityCalendar;