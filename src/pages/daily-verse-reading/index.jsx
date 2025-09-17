import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import BottomNavigation from '../../components/ui/BottomNavigation';
import VerseDisplay from './components/VerseDisplay';
import InteractionControls from './components/InteractionControls';
import DateNavigation from './components/DateNavigation';
import ReadingStreak from './components/ReadingStreak';
import OfflineIndicator from './components/OfflineIndicator';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const DailyVerseReading = () => {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentVerse, setCurrentVerse] = useState(null);
  const [userProgress, setUserProgress] = useState({
    currentStreak: 7,
    bestStreak: 12,
    todayCompleted: false,
    weeklyProgress: [true, true, false, true, true, true, false],
    likedVerses: [],
    readVerses: []
  });
  const [isLoading, setIsLoading] = useState(true);

  // Mock Bible verses data
  const verses = [
    {
      id: 1,
      date: '2025-01-14',
      reference: 'Philippians 4:13',
      text: 'I can do all things through Christ who strengthens me.',
      translation: 'New King James Version',
      reflection: `This verse reminds us that our strength comes not from ourselves, but from Christ. In moments of weakness or challenge, we can find courage and power through our faith.`
    },
    {
      id: 2,
      date: '2025-01-13',
      reference: 'Jeremiah 29:11',
      text: 'For I know the plans I have for you, declares the Lord, plans for welfare and not for evil, to give you a future and a hope.',
      translation: 'English Standard Version',
      reflection: `God has a perfect plan for each of our lives. Even when we cannot see the path ahead, we can trust in His goodness and His promise of hope for our future.`
    },
    {
      id: 3,
      date: '2025-01-12',
      reference: 'Psalm 23:1',
      text: 'The Lord is my shepherd; I shall not want.',
      translation: 'King James Version',
      reflection: `Like a shepherd cares for his sheep, God provides for all our needs. We can rest in the assurance that He watches over us with love and protection.`
    },
    {
      id: 4,
      date: '2025-01-11',
      reference: 'Romans 8:28',
      text: 'And we know that in all things God works for the good of those who love him, who have been called according to his purpose.',
      translation: 'New International Version',
      reflection: `Even in difficult circumstances, God can bring about good. This verse encourages us to trust in His sovereignty and His love for us.`
    },
    {
      id: 5,
      date: '2025-01-10',
      reference: 'Isaiah 40:31',
      text: 'But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.',
      translation: 'New International Version',
      reflection: `When we place our hope in the Lord, He gives us supernatural strength to overcome life's challenges and continue moving forward with purpose.`
    }
  ];

  // Get verse for specific date
  const getVerseForDate = (date) => {
    const dateString = date?.toISOString()?.split('T')?.[0];
    return verses?.find(verse => verse?.date === dateString) || verses?.[0];
  };

  // Load verse and user progress
  useEffect(() => {
    setIsLoading(true);
    
    // Simulate loading delay
    setTimeout(() => {
      const verse = getVerseForDate(currentDate);
      setCurrentVerse(verse);
      
      // Load user progress from localStorage
      const savedProgress = localStorage.getItem('bibleStreakProgress');
      if (savedProgress) {
        setUserProgress(JSON.parse(savedProgress));
      }
      
      setIsLoading(false);
    }, 500);
  }, [currentDate]);

  // Save progress to localStorage
  const saveProgress = (newProgress) => {
    setUserProgress(newProgress);
    localStorage.setItem('bibleStreakProgress', JSON.stringify(newProgress));
  };

  const handleDateChange = (newDate) => {
    setCurrentDate(newDate);
  };

  const handleLike = () => {
    const newProgress = { ...userProgress };
    const verseId = currentVerse?.id;
    
    if (newProgress?.likedVerses?.includes(verseId)) {
      newProgress.likedVerses = newProgress?.likedVerses?.filter(id => id !== verseId);
    } else {
      newProgress?.likedVerses?.push(verseId);
    }
    
    saveProgress(newProgress);
  };

  const handleShare = (platform) => {
    // Analytics or tracking could be added here
    console.log(`Shared verse on ${platform}`);
  };

  const handleMarkAsRead = () => {
    const newProgress = { ...userProgress };
    const verseId = currentVerse?.id;
    const today = new Date()?.toDateString();
    const currentDateString = currentDate?.toDateString();
    
    if (!newProgress?.readVerses?.includes(verseId)) {
      newProgress?.readVerses?.push(verseId);
      
      // Update streak if reading today's verse
      if (currentDateString === today && !newProgress?.todayCompleted) {
        newProgress.todayCompleted = true;
        newProgress.currentStreak += 1;
        
        if (newProgress?.currentStreak > newProgress?.bestStreak) {
          newProgress.bestStreak = newProgress?.currentStreak;
        }
        
        // Update weekly progress
        newProgress.weeklyProgress[6] = true;
      }
    }
    
    saveProgress(newProgress);
  };

  const handleStartWriting = () => {
    navigate('/bible-writing-session', { 
      state: { 
        verse: currentVerse,
        fromReading: true 
      } 
    });
  };

  const isToday = currentDate?.toDateString() === new Date()?.toDateString();
  const canGoNext = currentDate < new Date();
  const canGoPrevious = true;
  const isLiked = userProgress?.likedVerses?.includes(currentVerse?.id);
  const isRead = userProgress?.readVerses?.includes(currentVerse?.id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>Daily Verse Reading - Bible Streak</title>
          <meta name="description" content="Read today's Bible verse and maintain your daily reading streak" />
        </Helmet>
        
        <Header />
        
        <div className="flex items-center justify-center min-h-screen pt-16 pb-20 lg:pb-8">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm font-caption text-muted-foreground">
              Loading today's verse...
            </p>
          </div>
        </div>
        
        <BottomNavigation />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Daily Verse Reading - Bible Streak</title>
        <meta name="description" content="Read today's Bible verse and maintain your daily reading streak" />
        <meta name="keywords" content="bible, verse, daily reading, scripture, christian, faith" />
      </Helmet>
      <Header />
      <OfflineIndicator />
      <main className="pt-16 pb-20 lg:pb-8 px-4 lg:px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Page Header */}
          <div className="text-center py-6">
            <h1 className="text-2xl lg:text-3xl font-heading font-semibold text-foreground mb-2">
              Daily Verse Reading
            </h1>
            <p className="text-sm font-caption text-muted-foreground">
              Strengthen your faith through daily scripture engagement
            </p>
          </div>

          {/* Date Navigation */}
          <DateNavigation
            currentDate={currentDate}
            onDateChange={handleDateChange}
            canGoNext={canGoNext}
            canGoPrevious={canGoPrevious}
          />

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Verse Display */}
              <VerseDisplay verse={currentVerse} />

              {/* Interaction Controls */}
              <InteractionControls
                verse={currentVerse}
                isLiked={isLiked}
                isRead={isRead}
                onLike={handleLike}
                onShare={handleShare}
                onMarkAsRead={handleMarkAsRead}
              />

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="default"
                  onClick={handleStartWriting}
                  iconName="PenTool"
                  iconPosition="left"
                  iconSize={18}
                  className="flex-1 sm:flex-none"
                >
                  Start Writing Session
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => navigate('/dashboard')}
                  iconName="Home"
                  iconPosition="left"
                  iconSize={18}
                  className="flex-1 sm:flex-none"
                >
                  Back to Dashboard
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Reading Streak */}
              <ReadingStreak
                currentStreak={userProgress?.currentStreak}
                bestStreak={userProgress?.bestStreak}
                todayCompleted={userProgress?.todayCompleted}
                weeklyProgress={userProgress?.weeklyProgress}
              />

              {/* Quick Stats */}
              <div className="bg-card rounded-gentle p-4 border border-border">
                <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                  Your Progress
                </h3>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-caption text-muted-foreground">
                      Verses Read
                    </span>
                    <span className="font-data text-sm font-medium text-foreground">
                      {userProgress?.readVerses?.length}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-caption text-muted-foreground">
                      Verses Liked
                    </span>
                    <span className="font-data text-sm font-medium text-foreground">
                      {userProgress?.likedVerses?.length}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-caption text-muted-foreground">
                      Today's Status
                    </span>
                    <span className={`text-sm font-caption font-medium ${
                      isToday && isRead ? 'text-success' : 'text-muted-foreground'
                    }`}>
                      {isToday && isRead ? 'Complete' : 'Pending'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Encouragement Card */}
              <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-gentle p-4 border border-accent/20">
                <div className="flex items-start space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-accent rounded-gentle text-accent-foreground">
                    <Icon name="Heart" size={16} />
                  </div>
                  <div>
                    <h4 className="text-sm font-body font-medium text-foreground mb-1">
                      Daily Blessing
                    </h4>
                    <p className="text-xs font-caption text-muted-foreground">
                      "Your word is a lamp for my feet, a light on my path." - Psalm 119:105
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <BottomNavigation />
    </div>
  );
};

export default DailyVerseReading;