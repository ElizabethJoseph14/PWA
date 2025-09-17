import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterControls = ({ 
  activeFilter, 
  onFilterChange, 
  sortBy, 
  onSortChange, 
  viewMode, 
  onViewModeChange,
  className = '' 
}) => {
  const filterOptions = [
    { value: 'all', label: 'All Certificates', icon: 'Grid3X3' },
    { value: 'earned', label: 'Earned', icon: 'Award' },
    { value: 'in_progress', label: 'In Progress', icon: 'Clock' },
    { value: 'reading_streak', label: 'Reading Streaks', icon: 'BookOpen' },
    { value: 'writing_milestone', label: 'Writing Milestones', icon: 'PenTool' },
    { value: 'consistency', label: 'Consistency', icon: 'Calendar' },
    { value: 'dedication', label: 'Dedication', icon: 'Heart' }
  ];

  const sortOptions = [
    { value: 'date_desc', label: 'Newest First', icon: 'ArrowDown' },
    { value: 'date_asc', label: 'Oldest First', icon: 'ArrowUp' },
    { value: 'title_asc', label: 'Title A-Z', icon: 'ArrowUp' },
    { value: 'title_desc', label: 'Title Z-A', icon: 'ArrowDown' },
    { value: 'progress_desc', label: 'Progress High-Low', icon: 'TrendingUp' },
    { value: 'progress_asc', label: 'Progress Low-High', icon: 'TrendingDown' }
  ];

  const viewModes = [
    { value: 'grid', label: 'Grid View', icon: 'Grid3X3' },
    { value: 'list', label: 'List View', icon: 'List' }
  ];

  return (
    <div className={`bg-card border border-border rounded-lg p-4 space-y-4 ${className}`}>
      {/* Filter Options */}
      <div className="space-y-3">
        <h3 className="font-heading text-sm font-semibold text-foreground flex items-center space-x-2">
          <Icon name="Filter" size={16} />
          <span>Filter Certificates</span>
        </h3>
        
        <div className="flex flex-wrap gap-2">
          {filterOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={activeFilter === option?.value ? "default" : "outline"}
              size="sm"
              onClick={() => onFilterChange(option?.value)}
              iconName={option?.icon}
              iconPosition="left"
              iconSize={14}
              className="text-xs"
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Sort and View Controls */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        {/* Sort Options */}
        <div className="flex items-center space-x-2">
          <Icon name="ArrowUpDown" size={16} className="text-muted-foreground" />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e?.target?.value)}
            className="text-sm bg-background border border-border rounded px-2 py-1 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            {sortOptions?.map((option) => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center space-x-1 bg-muted rounded p-1">
          {viewModes?.map((mode) => (
            <Button
              key={mode?.value}
              variant={viewMode === mode?.value ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewModeChange(mode?.value)}
              iconName={mode?.icon}
              iconSize={16}
              className="p-2"
              title={mode?.label}
            />
          ))}
        </div>
      </div>
      {/* Quick Stats */}
      <div className="pt-3 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Total</p>
            <p className="font-data text-sm font-medium text-foreground">12</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Earned</p>
            <p className="font-data text-sm font-medium text-success">8</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">In Progress</p>
            <p className="font-data text-sm font-medium text-warning">4</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterControls;