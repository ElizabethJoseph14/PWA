import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const QuickStatsGrid = ({ stats }) => {
  const navigate = useNavigate();

  const statItems = [
    {
      id: 'certificates',
      label: 'Certificates',
      value: stats?.certificates,
      icon: 'Award',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      onClick: () => navigate('/certificate-gallery')
    },
    {
      id: 'totalVerses',
      label: 'Verses Read',
      value: stats?.totalVersesRead,
      icon: 'BookOpen',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      onClick: () => navigate('/daily-verse-reading')
    },
    {
      id: 'writingSessions',
      label: 'Writing Sessions',
      value: stats?.writingSessions,
      icon: 'PenTool',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      onClick: () => navigate('/bible-writing-session')
    },
    {
      id: 'totalDays',
      label: 'Total Days',
      value: stats?.totalDaysActive,
      icon: 'Calendar',
      color: 'text-success',
      bgColor: 'bg-success/10',
      onClick: () => navigate('/progress-tracking')
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statItems?.map((item) => (
        <button
          key={item?.id}
          onClick={item?.onClick}
          className="bg-card border border-border rounded-lg p-4 text-left transition-breathing hover:shadow-md hover:scale-105 group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`flex items-center justify-center w-10 h-10 rounded-gentle ${item?.bgColor} group-hover:scale-110 transition-gentle`}>
              <Icon name={item?.icon} size={20} className={item?.color} />
            </div>
            
            <Icon 
              name="ArrowUpRight" 
              size={16} 
              className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-gentle" 
            />
          </div>
          
          <div className="space-y-1">
            <div className="text-2xl font-data font-bold text-foreground">
              {item?.value}
            </div>
            <div className="text-sm font-caption text-muted-foreground">
              {item?.label}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default QuickStatsGrid;