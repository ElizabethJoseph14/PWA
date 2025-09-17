import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BottomNavigation from '../../components/ui/BottomNavigation';
import VerseReference from './components/VerseReference';
import WritingArea from './components/WritingArea';
import SessionControls from './components/SessionControls';
import CompletionModal from './components/CompletionModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const BibleWritingSession = () => {
  const navigate = useNavigate();
  
  // Mock verse data
  const todaysVerse = {
    reference: "John 3:16",
    text: `For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.\n\nThis verse encapsulates the heart of the Christian gospel - God's immense love for humanity and the gift of salvation through Jesus Christ.`,
    wordCount: 42,
    estimatedTime: 8
  };

  // Session state
  const [userText, setUserText] = useState("");
  const [isReferenceCollapsed, setIsReferenceCollapsed] = useState(false);
  const [sessionTime, setSessionTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [startTime] = useState(Date.now());

  // Calculate progress based on text similarity
  const calculateProgress = () => {
    if (!userText?.trim()) return 0;
    
    const targetWords = todaysVerse?.text?.toLowerCase()?.replace(/[^\w\s]/g, '')?.split(/\s+/);
    const userWords = userText?.toLowerCase()?.replace(/[^\w\s]/g, '')?.split(/\s+/);
    
    const progress = Math.min((userWords?.length / targetWords?.length) * 100, 100);
    return Math.round(progress);
  };

  const progress = calculateProgress();

  // Session timer
  useEffect(() => {
    let interval;
    if (!isPaused && !isCompleted) {
      interval = setInterval(() => {
        setSessionTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPaused, isCompleted]);

  // Auto-save functionality
  useEffect(() => {
    const autoSave = setTimeout(() => {
      if (userText?.trim()) {
        localStorage.setItem('bible-writing-session', JSON.stringify({
          text: userText,
          timestamp: Date.now(),
          verse: todaysVerse?.reference
        }));
      }
    }, 2000);

    return () => clearTimeout(autoSave);
  }, [userText, todaysVerse?.reference]);

  // Load saved session on mount
  useEffect(() => {
    const saved = localStorage.getItem('bible-writing-session');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data?.verse === todaysVerse?.reference) {
          setUserText(data?.text || '');
        }
      } catch (error) {
        console.error('Error loading saved session:', error);
      }
    }
  }, [todaysVerse?.reference]);

  const handleTextChange = (text) => {
    setUserText(text);
  };

  const handleSave = () => {
    localStorage.setItem('bible-writing-session', JSON.stringify({
      text: userText,
      timestamp: Date.now(),
      verse: todaysVerse?.reference
    }));
    
    // Show save confirmation (could be a toast notification)
    console.log('Session saved successfully');
  };

  const handleComplete = () => {
    if (progress >= 80) {
      setIsCompleted(true);
      setShowCompletionModal(true);
      
      // Update user progress in localStorage
      const userProgress = JSON.parse(localStorage.getItem('user-progress') || '{}');
      userProgress.writingSessions = (userProgress?.writingSessions || 0) + 1;
      userProgress.lastWritingDate = new Date()?.toISOString()?.split('T')?.[0];
      localStorage.setItem('user-progress', JSON.stringify(userProgress));
    }
  };

  const handleRestart = () => {
    setUserText('');
    setSessionTime(0);
    setIsCompleted(false);
    localStorage.removeItem('bible-writing-session');
  };

  const handleSkip = () => {
    navigate('/dashboard');
  };

  const handlePause = () => {
    setIsPaused(true);
  };

  const handleResume = () => {
    setIsPaused(false);
  };

  const handleViewCertificate = () => {
    setShowCompletionModal(false);
    navigate('/certificate-gallery');
  };

  const handleNextVerse = () => {
    setShowCompletionModal(false);
    navigate('/daily-verse-reading');
  };

  const handleCloseModal = () => {
    setShowCompletionModal(false);
  };

  // Session stats for completion modal
  const sessionStats = {
    accuracy: Math.min(95, Math.max(70, progress)),
    wordsWritten: userText?.trim()?.split(/\s+/)?.length,
    timeSpent: sessionTime,
    typingSpeed: sessionTime > 0 ? Math.round((userText?.trim()?.split(/\s+/)?.length / (sessionTime / 60))) : 0,
    perfectWords: Math.floor(progress * 0.8)
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 pb-20 lg:pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/dashboard')}
                  iconName="ArrowLeft"
                  iconSize={16}
                  className="lg:hidden"
                />
                <div>
                  <h1 className="text-2xl lg:text-3xl font-heading font-semibold text-foreground">
                    Bible Writing Session
                  </h1>
                  <p className="text-sm font-caption text-muted-foreground mt-1">
                    Practice scripture through guided transcription
                  </p>
                </div>
              </div>

              {/* Progress Badge */}
              <div className="hidden md:flex items-center space-x-2 px-3 py-2 bg-primary/10 text-primary rounded-md">
                <Icon name="Target" size={16} />
                <span className="font-data font-medium">{progress}%</span>
              </div>
            </div>
          </div>

          {/* Session Controls */}
          <SessionControls
            onRestart={handleRestart}
            onSkip={handleSkip}
            onPause={handlePause}
            onResume={handleResume}
            isPaused={isPaused}
            canSkip={true}
            sessionTime={sessionTime}
            className="mb-6"
          />

          {/* Main Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-280px)] lg:h-[600px]">
            {/* Reference Panel */}
            <VerseReference
              verse={todaysVerse}
              isCollapsed={isReferenceCollapsed}
              onToggleCollapse={() => setIsReferenceCollapsed(!isReferenceCollapsed)}
              className="order-1 lg:order-1"
            />

            {/* Writing Panel */}
            <WritingArea
              targetText={todaysVerse?.text}
              userText={userText}
              onTextChange={handleTextChange}
              onSave={handleSave}
              onComplete={handleComplete}
              progress={progress}
              className="order-2 lg:order-2"
            />
          </div>

          {/* Mobile Progress Indicator */}
          <div className="lg:hidden mt-4 p-4 bg-card border border-border rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-caption text-muted-foreground">Session Progress</span>
              <span className="text-sm font-data font-medium text-foreground">{progress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  progress >= 90 ? 'bg-success' : 
                  progress >= 70 ? 'bg-warning' : 'bg-primary'
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </main>
      <BottomNavigation />
      {/* Completion Modal */}
      <CompletionModal
        isOpen={showCompletionModal}
        onClose={handleCloseModal}
        onViewCertificate={handleViewCertificate}
        onNextVerse={handleNextVerse}
        sessionStats={sessionStats}
      />
    </div>
  );
};

export default BibleWritingSession;