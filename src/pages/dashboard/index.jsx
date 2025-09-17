import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import BottomNavigation from '../../components/ui/BottomNavigation';
import StreakCounter from '../../components/ui/StreakCounter';
import DailyProgressIndicator from '../../components/ui/DailyProgressIndicator';
import NotificationBanner from '../../components/ui/NotificationBanner';
import DailyVerseCard from './components/DailyVerseCard';
import BibleStoriesSlideshow from './components/BibleStoriesSlideshow';
import WritingProgressCard from './components/WritingProgressCard';
import QuickStatsGrid from './components/QuickStatsGrid';
import NotificationSettingsCard from './components/NotificationSettingsCard';
import AchievementBadges from './components/AchievementBadges';

const Dashboard = () => {
  const [showNotificationBanner, setShowNotificationBanner] = useState(false);
  const [userStats, setUserStats] = useState({
    currentStreak: 7,
    bestStreak: 15,
    todayCompleted: true,
    readingCompleted: true,
    writingCompleted: false
  });

  // Mock daily verse data
  const dailyVerse = {
    id: 'verse-2025-01-14',
    text: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
    reference: "Proverbs 3:5-6",
    isLiked: false,
    isAcknowledged: true
  };

  // Mock writing progress data
  const writingProgress = {
    currentBook: "Book of Psalms",
    completedVerses: 342,
    totalVerses: 500,
    totalDaysWriting: 28,
    averageSessionTime: "12m",
    hasActiveSession: true,
    lastSession: {
      date: "January 13, 2025",
      versesWritten: 8
    }
  };

  // Mock quick stats data
  const quickStats = {
    certificates: 3,
    totalVersesRead: 156,
    writingSessions: 28,
    totalDaysActive: 45
  };

  // Mock notification settings
  const [notificationSettings, setNotificationSettings] = useState({
    dailyReminder: true,
    writingReminder: true,
    streakReminder: true,
    weeklyProgress: false,
    reminderTime: "08:00"
  });

  // Mock achievements data
  const achievements = [
    {
      id: 1,
      title: "First Week",
      category: "streak",
      tier: "bronze",
      earned: true,
      earnedDate: "2025-01-08",
      isNew: false
    },
    {
      id: 2,
      title: "Faithful Reader",
      category: "reading",
      tier: "silver",
      earned: true,
      earnedDate: "2025-01-12",
      isNew: true
    },
    {
      id: 3,
      title: "Scripture Scribe",
      category: "writing",
      tier: "gold",
      earned: false,
      progress: { current: 25, target: 50 }
    },
    {
      id: 4,
      title: "Consistent Heart",
      category: "consistency",
      tier: "platinum",
      earned: false,
      progress: { current: 7, target: 30 }
    },
    {
      id: 5,
      title: "Milestone Master",
      category: "milestone",
      tier: "gold",
      earned: true,
      earnedDate: "2025-01-10",
      isNew: false
    },
    {
      id: 6,
      title: "Devoted Soul",
      category: "dedication",
      tier: "silver",
      earned: false,
      progress: { current: 15, target: 25 }
    }
  ];

  useEffect(() => {
    // Check notification permission status
    if ('Notification' in window && Notification.permission === 'default') {
      const timer = setTimeout(() => {
        setShowNotificationBanner(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleVerseAction = (verseId, action, value) => {
    console.log(`Verse ${verseId} - ${action}:`, value);
    // Handle verse interactions (like, share, acknowledge)
  };

  const handleNotificationPermissionGranted = () => {
    console.log('Notification permission granted');
    setShowNotificationBanner(false);
  };

  const handleNotificationSettingsChange = (newSettings) => {
    setNotificationSettings(newSettings);
    console.log('Notification settings updated:', newSettings);
  };

  return (
    <>
      <Helmet>
        <title>Dashboard - Bible Streak</title>
        <meta name="description" content="Your daily spiritual journey dashboard with Bible verses, writing progress, and streak tracking." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {showNotificationBanner && (
          <NotificationBanner
            onPermissionGranted={handleNotificationPermissionGranted}
            onDismiss={() => setShowNotificationBanner(false)}
          />
        )}

        <main className="pt-16 pb-20 lg:pb-8">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
            {/* Welcome Section */}
            <div className="mb-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <div>
                  <h1 className="font-heading text-2xl lg:text-3xl font-semibold text-foreground mb-2">
                    Good {new Date()?.getHours() < 12 ? 'Morning' : new Date()?.getHours() < 18 ? 'Afternoon' : 'Evening'}! 🙏
                  </h1>
                  <p className="text-muted-foreground font-body">
                    Continue your spiritual journey with today's verse and writing practice
                  </p>
                </div>
                
                <div className="mt-4 lg:mt-0 flex items-center space-x-4">
                  <StreakCounter
                    currentStreak={userStats?.currentStreak}
                    bestStreak={userStats?.bestStreak}
                    todayCompleted={userStats?.todayCompleted}
                  />
                  <DailyProgressIndicator
                    readingCompleted={userStats?.readingCompleted}
                    writingCompleted={userStats?.writingCompleted}
                    showLabels={false}
                  />
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Left Column - Primary Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Daily Verse Card */}
                <DailyVerseCard
                  verse={dailyVerse}
                  onLike={(id, liked) => handleVerseAction(id, 'like', liked)}
                  onShare={(verse) => handleVerseAction(verse?.id, 'share', verse)}
                  onAcknowledge={(id) => handleVerseAction(id, 'acknowledge', true)}
                />

                {/* Bible Stories Slideshow */}
                <BibleStoriesSlideshow />

                {/* Quick Stats Grid */}
                <QuickStatsGrid stats={quickStats} />
              </div>

              {/* Right Column - Secondary Content */}
              <div className="space-y-6">
                {/* Writing Progress */}
                <WritingProgressCard progress={writingProgress} />

                {/* Notification Settings */}
                <NotificationSettingsCard
                  settings={notificationSettings}
                  onSettingsChange={handleNotificationSettingsChange}
                />

                {/* Achievement Badges */}
                <AchievementBadges achievements={achievements} />
              </div>
            </div>

            {/* Today's Progress Summary */}
            <div className="bg-card border border-border rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading text-lg font-semibold text-foreground">Today's Summary</h3>
                <span className="text-sm font-caption text-muted-foreground">
                  {new Date()?.toLocaleDateString('en-US', { 
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-data font-bold text-success mb-1">
                    {userStats?.readingCompleted ? '✓' : '○'}
                  </div>
                  <div className="text-sm font-caption text-muted-foreground">Daily Reading</div>
                </div>
                
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-data font-bold text-primary mb-1">
                    {userStats?.writingCompleted ? '✓' : '○'}
                  </div>
                  <div className="text-sm font-caption text-muted-foreground">Writing Session</div>
                </div>
                
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-data font-bold text-accent mb-1">
                    {userStats?.currentStreak}
                  </div>
                  <div className="text-sm font-caption text-muted-foreground">Day Streak</div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <BottomNavigation />
      </div>
    </>
  );
};

export default Dashboard;