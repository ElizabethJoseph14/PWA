import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BottomNavigation from '../../components/ui/BottomNavigation';
import StreakOverview from './components/StreakOverview';
import WritingProgress from './components/WritingProgress';
import ActivityCalendar from './components/ActivityCalendar';
import AchievementBadges from './components/AchievementBadges';
import StatisticalSummary from './components/StatisticalSummary';
import Button from '../../components/ui/Button';


const ProgressTracking = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock streak data
  const streakData = {
    currentStreak: 15,
    bestStreak: 42,
    totalDays: 127,
    weeklyAverage: 6.2,
    streakHistory: [
      { days: 42, period: "Jan - Feb 2024", achievement: "Personal Best" },
      { days: 28, period: "Nov - Dec 2023", achievement: "Monthly Goal" },
      { days: 21, period: "Sep 2023", achievement: "Three Weeks" },
      { days: 14, period: "Aug 2023", achievement: "Two Weeks" },
      { days: 7, period: "Jul 2023", achievement: "First Week" }
    ]
  };

  // Mock writing progress data
  const writingData = {
    completedVerses: 89,
    totalVerses: 150,
    accuracyRate: 94,
    certificates: 3,
    favoriteBooks: ["Matthew", "Psalms", "John"],
    recentSessions: [
      { book: "Matthew", chapter: 5, verse: "3-4", date: "Sep 14", duration: "12 min", accuracy: 96 },
      { book: "Psalms", chapter: 23, verse: "1-3", date: "Sep 13", duration: "8 min", accuracy: 98 },
      { book: "John", chapter: 3, verse: "16", date: "Sep 12", duration: "5 min", accuracy: 100 },
      { book: "Romans", chapter: 8, verse: "28", date: "Sep 11", duration: "7 min", accuracy: 92 }
    ]
  };

  // Mock activity calendar data
  const activityData = {
    "2024-09-01": { reading: true, writing: false },
    "2024-09-02": { reading: true, writing: true },
    "2024-09-03": { reading: true, writing: true },
    "2024-09-04": { reading: false, writing: false },
    "2024-09-05": { reading: true, writing: false },
    "2024-09-06": { reading: true, writing: true },
    "2024-09-07": { reading: true, writing: true },
    "2024-09-08": { reading: true, writing: false },
    "2024-09-09": { reading: true, writing: true },
    "2024-09-10": { reading: true, writing: true },
    "2024-09-11": { reading: true, writing: true },
    "2024-09-12": { reading: true, writing: true },
    "2024-09-13": { reading: true, writing: true },
    "2024-09-14": { reading: true, writing: true }
  };

  // Mock achievements data
  const achievements = [
    {
      id: 1,
      title: "First Steps",
      description: "Complete your first daily reading",
      icon: "BookOpen",
      category: "reading",
      unlocked: true,
      unlockedDate: "Jul 15, 2023",
      isNew: false
    },
    {
      id: 2,
      title: "Week Warrior",
      description: "Maintain a 7-day reading streak",
      icon: "Flame",
      category: "streak",
      unlocked: true,
      unlockedDate: "Jul 22, 2023",
      isNew: false
    },
    {
      id: 3,
      title: "Scripture Scribe",
      description: "Complete your first writing session",
      icon: "PenTool",
      category: "writing",
      unlocked: true,
      unlockedDate: "Jul 25, 2023",
      isNew: false
    },
    {
      id: 4,
      title: "Perfect Penmanship",
      description: "Achieve 100% accuracy in writing",
      icon: "CheckCircle",
      category: "writing",
      unlocked: true,
      unlockedDate: "Sep 12, 2024",
      isNew: true
    },
    {
      id: 5,
      title: "Monthly Master",
      description: "Complete 30 consecutive days",
      icon: "Calendar",
      category: "streak",
      unlocked: false,
      progress: { current: 15, target: 30 }
    },
    {
      id: 6,
      title: "Century Scholar",
      description: "Complete 100 verses in writing",
      icon: "Trophy",
      category: "milestone",
      unlocked: false,
      progress: { current: 89, target: 100 }
    }
  ];

  // Mock statistics data
  const statistics = {
    favoriteVerses: [
      {
        reference: "John 3:16",
        text: "For God so loved the world that he gave his one and only Son...",
        interactions: 12
      },
      {
        reference: "Psalms 23:1",
        text: "The Lord is my shepherd, I lack nothing.",
        interactions: 8
      },
      {
        reference: "Romans 8:28",
        text: "And we know that in all things God works for the good...",
        interactions: 6
      }
    ],
    readingTimes: [
      { period: "Morning", hour: 7, percentage: 45 },
      { period: "Evening", hour: 19, percentage: 35 },
      { period: "Afternoon", hour: 14, percentage: 15 },
      { period: "Night", hour: 22, percentage: 5 }
    ],
    consistencyPatterns: [
      { period: "Weekdays", percentage: 92, description: "Monday to Friday" },
      { period: "Weekends", percentage: 78, description: "Saturday & Sunday" },
      { period: "This Month", percentage: 87, description: "September 2024" }
    ],
    weeklyStats: [
      { name: "Sun", percentage: 78 },
      { name: "Mon", percentage: 95 },
      { name: "Tue", percentage: 92 },
      { name: "Wed", percentage: 88 },
      { name: "Thu", percentage: 90 },
      { name: "Fri", percentage: 85 },
      { name: "Sat", percentage: 82 }
    ],
    monthlyTrends: [
      { month: "September", activities: 42, change: 12, trend: 'up' },
      { month: "August", activities: 38, change: -5, trend: 'down' },
      { month: "July", activities: 40, change: 8, trend: 'up' }
    ]
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'calendar', label: 'Calendar', icon: 'Calendar' },
    { id: 'achievements', label: 'Achievements', icon: 'Award' },
    { id: 'insights', label: 'Insights', icon: 'TrendingUp' }
  ];

  const handleViewCertificates = () => {
    navigate('/certificate-gallery');
  };

  const handleShareAchievement = (achievement) => {
    if (navigator.share) {
      navigator.share({
        title: `Bible Streak Achievement: ${achievement?.title}`,
        text: `I just unlocked "${achievement?.title}" in my Bible reading journey! ${achievement?.description}`,
        url: window.location?.origin
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      const text = `I just unlocked "${achievement?.title}" in my Bible reading journey! ${achievement?.description} Check out Bible Streak: ${window.location?.origin}`;
      navigator.clipboard?.writeText(text);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StreakOverview streakData={streakData} />
            <WritingProgress 
              writingData={writingData} 
              onViewCertificates={handleViewCertificates}
            />
          </div>
        );
      case 'calendar':
        return (
          <div className="max-w-4xl mx-auto">
            <ActivityCalendar activityData={activityData} />
          </div>
        );
      case 'achievements':
        return (
          <div className="max-w-6xl mx-auto">
            <AchievementBadges 
              achievements={achievements}
              onShareAchievement={handleShareAchievement}
            />
          </div>
        );
      case 'insights':
        return (
          <div className="max-w-4xl mx-auto">
            <StatisticalSummary statistics={statistics} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 pb-20 lg:pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl lg:text-3xl font-heading font-semibold text-foreground mb-2">
                Progress Tracking
              </h1>
              <p className="text-muted-foreground font-body">
                Track your spiritual journey and celebrate your achievements
              </p>
            </div>
            
            {/* Quick Actions */}
            <div className="hidden lg:flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => navigate('/certificate-gallery')}
                iconName="Award"
                iconPosition="left"
              >
                View Certificates
              </Button>
              <Button
                variant="default"
                onClick={() => navigate('/bible-writing-session')}
                iconName="PenTool"
                iconPosition="left"
              >
                Continue Writing
              </Button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center space-x-1 mb-8 overflow-x-auto pb-2">
            {tabs?.map((tab) => (
              <Button
                key={tab?.id}
                variant={activeTab === tab?.id ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab(tab?.id)}
                iconName={tab?.icon}
                iconPosition="left"
                iconSize={16}
                className="whitespace-nowrap transition-gentle"
              >
                {tab?.label}
              </Button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="transition-gentle">
            {renderTabContent()}
          </div>

          {/* Mobile Quick Actions */}
          <div className="lg:hidden mt-8 flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              onClick={() => navigate('/certificate-gallery')}
              iconName="Award"
              iconPosition="left"
              className="flex-1"
            >
              View Certificates
            </Button>
            <Button
              variant="default"
              onClick={() => navigate('/bible-writing-session')}
              iconName="PenTool"
              iconPosition="left"
              className="flex-1"
            >
              Continue Writing
            </Button>
          </div>
        </div>
      </main>
      <BottomNavigation />
    </div>
  );
};

export default ProgressTracking;