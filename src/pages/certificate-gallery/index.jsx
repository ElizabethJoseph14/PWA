import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import BottomNavigation from '../../components/ui/BottomNavigation';

import CertificateViewer from './components/CertificateViewer';
import FilterControls from './components/FilterControls';
import CertificateGrid from './components/CertificateGrid';
import AchievementProgress from './components/AchievementProgress';

const CertificateGallery = () => {
  const navigate = useNavigate();
  const [certificates, setCertificates] = useState([]);
  const [filteredCertificates, setFilteredCertificates] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date_desc');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('earned');

  // Mock certificate data
  useEffect(() => {
    const mockCertificates = [
      {
        id: 1,
        title: "7-Day Reading Streak",
        description: "Completed daily Bible verse reading for 7 consecutive days",
        type: "reading_streak",
        earned: true,
        earnedDate: "2024-09-07",
        thumbnailUrl: "https://images.pexels.com/photos/1112048/pexels-photo-1112048.jpeg?auto=compress&cs=tinysrgb&w=400",
        progress: 100,
        currentValue: 7,
        targetValue: 7,
        unit: "days",
        biblicalQuote: {
          text: "Your word is a lamp for my feet, a light on my path.",
          reference: "Psalm 119:105"
        },
        details: [
          "Read daily verses consistently",
          "Maintained perfect attendance",
          "Demonstrated spiritual commitment"
        ]
      },
      {
        id: 2,
        title: "30-Day Reading Champion",
        description: "Achieved 30 consecutive days of Bible verse reading",
        type: "reading_streak",
        earned: true,
        earnedDate: "2024-08-15",
        thumbnailUrl: "https://images.pexels.com/photos/1112048/pexels-photo-1112048.jpeg?auto=compress&cs=tinysrgb&w=400",
        progress: 100,
        currentValue: 30,
        targetValue: 30,
        unit: "days",
        biblicalQuote: {
          text: "All Scripture is God-breathed and is useful for teaching, rebuking, correcting and training in righteousness.",
          reference: "2 Timothy 3:16"
        },
        details: [
          "Maintained 30-day reading streak",
          "Showed exceptional dedication",
          "Strengthened daily spiritual practice"
        ]
      },
      {
        id: 3,
        title: "First 10 Verses Written",
        description: "Successfully transcribed your first 10 Bible verses",
        type: "writing_milestone",
        earned: true,
        earnedDate: "2024-09-01",
        thumbnailUrl: "https://images.pexels.com/photos/1112048/pexels-photo-1112048.jpeg?auto=compress&cs=tinysrgb&w=400",
        progress: 100,
        currentValue: 10,
        targetValue: 10,
        unit: "verses",
        biblicalQuote: {
          text: "Write them on the tablet of your heart.",
          reference: "Proverbs 3:3"
        },
        details: [
          "Completed first writing milestone",
          "Demonstrated commitment to scripture study",
          "Began journey of active engagement"
        ]
      },
      {
        id: 4,
        title: "50 Verses Transcribed",
        description: "Reached the milestone of writing 50 Bible verses",
        type: "writing_milestone",
        earned: true,
        earnedDate: "2024-08-20",
        thumbnailUrl: "https://images.pexels.com/photos/1112048/pexels-photo-1112048.jpeg?auto=compress&cs=tinysrgb&w=400",
        progress: 100,
        currentValue: 50,
        targetValue: 50,
        unit: "verses",
        biblicalQuote: {
          text: "The word of God is alive and active.",
          reference: "Hebrews 4:12"
        },
        details: [
          "Transcribed 50 complete verses",
          "Showed consistent writing practice",
          "Deepened scripture understanding"
        ]
      },
      {
        id: 5,
        title: "Weekly Consistency Award",
        description: "Completed both reading and writing activities for 7 days",
        type: "consistency",
        earned: true,
        earnedDate: "2024-09-08",
        thumbnailUrl: "https://images.pexels.com/photos/1112048/pexels-photo-1112048.jpeg?auto=compress&cs=tinysrgb&w=400",
        progress: 100,
        currentValue: 7,
        targetValue: 7,
        unit: "days",
        biblicalQuote: {
          text: "Be faithful in small things because it is in them that your strength lies.",
          reference: "Mother Teresa"
        },
        details: [
          "Completed daily reading and writing",
          "Maintained perfect consistency",
          "Balanced spiritual practice"
        ]
      },
      {
        id: 6,
        title: "Spiritual Dedication Medal",
        description: "Demonstrated exceptional commitment to daily practice",
        type: "dedication",
        earned: true,
        earnedDate: "2024-08-25",
        thumbnailUrl: "https://images.pexels.com/photos/1112048/pexels-photo-1112048.jpeg?auto=compress&cs=tinysrgb&w=400",
        progress: 100,
        currentValue: 1,
        targetValue: 1,
        unit: "achievement",
        biblicalQuote: {
          text: "Commit to the Lord whatever you do, and he will establish your plans.",
          reference: "Proverbs 16:3"
        },
        details: [
          "Showed exceptional spiritual commitment",
          "Maintained consistent daily practice",
          "Demonstrated spiritual growth"
        ]
      },
      {
        id: 7,
        title: "100 Verses Master",
        description: "Write 100 Bible verses to earn this prestigious certificate",
        type: "writing_milestone",
        earned: false,
        progress: 68,
        currentValue: 68,
        targetValue: 100,
        unit: "verses",
        estimatedDays: 32,
        biblicalQuote: {
          text: "Hide God\'s word in your heart that you might not sin against him.",
          reference: "Psalm 119:11"
        }
      },
      {
        id: 8,
        title: "60-Day Reading Warrior",
        description: "Achieve 60 consecutive days of Bible verse reading",
        type: "reading_streak",
        earned: false,
        progress: 83,
        currentValue: 50,
        targetValue: 60,
        unit: "days",
        estimatedDays: 10,
        biblicalQuote: {
          text: "Man shall not live by bread alone, but by every word that comes from the mouth of God.",
          reference: "Matthew 4:4"
        }
      },
      {
        id: 9,
        title: "Monthly Consistency Champion",
        description: "Complete both reading and writing for 30 consecutive days",
        type: "consistency",
        earned: false,
        progress: 43,
        currentValue: 13,
        targetValue: 30,
        unit: "days",
        estimatedDays: 17,
        biblicalQuote: {
          text: "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.",
          reference: "Galatians 6:9"
        }
      },
      {
        id: 10,
        title: "Scripture Scholar",
        description: "Read verses from 50 different books of the Bible",
        type: "reading_streak",
        earned: false,
        progress: 32,
        currentValue: 16,
        targetValue: 50,
        unit: "books",
        estimatedDays: 68,
        biblicalQuote: {
          text: "Study to show yourself approved unto God.",
          reference: "2 Timothy 2:15"
        }
      },
      {
        id: 11,
        title: "Year-Long Dedication",
        description: "Maintain daily practice for 365 consecutive days",
        type: "dedication",
        earned: false,
        progress: 14,
        currentValue: 50,
        targetValue: 365,
        unit: "days",
        estimatedDays: 315,
        biblicalQuote: {
          text: "I can do all things through Christ who strengthens me.",
          reference: "Philippians 4:13"
        }
      },
      {
        id: 12,
        title: "500 Verses Scribe",
        description: "Transcribe 500 Bible verses with perfect accuracy",
        type: "writing_milestone",
        earned: false,
        progress: 14,
        currentValue: 68,
        targetValue: 500,
        unit: "verses",
        estimatedDays: 216,
        biblicalQuote: {
          text: "The grass withers and the flowers fall, but the word of our God endures forever.",
          reference: "Isaiah 40:8"
        }
      }
    ];

    setCertificates(mockCertificates);
  }, []);

  // Filter and sort certificates
  useEffect(() => {
    let filtered = [...certificates];

    // Apply filters
    if (activeFilter !== 'all') {
      if (activeFilter === 'earned') {
        filtered = filtered?.filter(cert => cert?.earned);
      } else if (activeFilter === 'in_progress') {
        filtered = filtered?.filter(cert => !cert?.earned);
      } else {
        filtered = filtered?.filter(cert => cert?.type === activeFilter);
      }
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'date_desc':
          if (a?.earned && b?.earned) {
            return new Date(b.earnedDate) - new Date(a.earnedDate);
          }
          return a?.earned ? -1 : b?.earned ? 1 : b?.progress - a?.progress;
        case 'date_asc':
          if (a?.earned && b?.earned) {
            return new Date(a.earnedDate) - new Date(b.earnedDate);
          }
          return a?.earned ? 1 : b?.earned ? -1 : a?.progress - b?.progress;
        case 'title_asc':
          return a?.title?.localeCompare(b?.title);
        case 'title_desc':
          return b?.title?.localeCompare(a?.title);
        case 'progress_desc':
          return b?.progress - a?.progress;
        case 'progress_asc':
          return a?.progress - b?.progress;
        default:
          return 0;
      }
    });

    setFilteredCertificates(filtered);
  }, [certificates, activeFilter, sortBy]);

  const handleViewCertificate = (certificate) => {
    setSelectedCertificate(certificate);
    setIsViewerOpen(true);
  };

  const handleDownloadCertificate = async (certificate) => {
    // Mock download functionality
    console.log('Downloading certificate:', certificate?.title);
    
    // Simulate download delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, this would generate and download a PDF
    const link = document.createElement('a');
    link.href = '#';
    link.download = `${certificate?.title?.replace(/\s+/g, '_')}_Certificate.pdf`;
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
  };

  const handleShareCertificate = async (certificate) => {
    const shareData = {
      title: `${certificate?.title} - Bible Streak Achievement`,
      text: `I just earned the "${certificate?.title}" certificate on Bible Streak! ${certificate?.description}`,
      url: window.location?.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback to copying to clipboard
        await navigator.clipboard?.writeText(
          `${shareData?.text}\n\n${shareData?.url}`
        );
        alert('Certificate details copied to clipboard!');
      }
    } catch (error) {
      console.error('Error sharing certificate:', error);
    }
  };

  const handlePrintCertificate = (certificate) => {
    // Open certificate in viewer for printing
    setSelectedCertificate(certificate);
    setIsViewerOpen(true);
  };

  const handleViewAchievementDetails = (achievement) => {
    if (achievement?.type === 'all_upcoming') {
      // Show all upcoming achievements
      setActiveFilter('in_progress');
      setActiveTab('progress');
    } else if (achievement?.progress >= 100) {
      // Handle ready to claim achievements
      console.log('Claiming achievement:', achievement?.title);
    } else {
      // Navigate to relevant activity
      if (achievement?.type === 'reading_streak') {
        navigate('/daily-verse-reading');
      } else if (achievement?.type === 'writing_milestone') {
        navigate('/bible-writing-session');
      } else {
        navigate('/dashboard');
      }
    }
  };

  const earnedCertificates = certificates?.filter(cert => cert?.earned);
  const inProgressCertificates = certificates?.filter(cert => !cert?.earned);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 pb-20 lg:pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon name="Award" size={24} className="text-primary" />
                </div>
                <div>
                  <h1 className="font-heading text-2xl lg:text-3xl font-bold text-foreground">
                    Certificate Gallery
                  </h1>
                  <p className="text-muted-foreground">
                    Your spiritual achievements and milestones
                  </p>
                </div>
              </div>
              
              <Button
                variant="outline"
                onClick={() => navigate('/progress-tracking')}
                iconName="TrendingUp"
                iconPosition="left"
                iconSize={18}
                className="hidden lg:flex"
              >
                View Progress
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Icon name="Trophy" size={18} className="text-success" />
                </div>
                <p className="font-data text-xl font-bold text-foreground">{earnedCertificates?.length}</p>
                <p className="text-sm text-muted-foreground">Earned</p>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <div className="w-8 h-8 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Icon name="Clock" size={18} className="text-warning" />
                </div>
                <p className="font-data text-xl font-bold text-foreground">{inProgressCertificates?.length}</p>
                <p className="text-sm text-muted-foreground">In Progress</p>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Icon name="BookOpen" size={18} className="text-accent" />
                </div>
                <p className="font-data text-xl font-bold text-foreground">
                  {certificates?.filter(c => c?.type === 'reading_streak' && c?.earned)?.length}
                </p>
                <p className="text-sm text-muted-foreground">Reading</p>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Icon name="PenTool" size={18} className="text-primary" />
                </div>
                <p className="font-data text-xl font-bold text-foreground">
                  {certificates?.filter(c => c?.type === 'writing_milestone' && c?.earned)?.length}
                </p>
                <p className="text-sm text-muted-foreground">Writing</p>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center space-x-1 bg-muted rounded-lg p-1 mb-6">
            <Button
              variant={activeTab === 'earned' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => {
                setActiveTab('earned');
                setActiveFilter('earned');
              }}
              iconName="Award"
              iconPosition="left"
              iconSize={16}
              className="flex-1 lg:flex-none"
            >
              Earned Certificates
            </Button>
            
            <Button
              variant={activeTab === 'progress' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => {
                setActiveTab('progress');
                setActiveFilter('in_progress');
              }}
              iconName="Target"
              iconPosition="left"
              iconSize={16}
              className="flex-1 lg:flex-none"
            >
              Achievement Progress
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar - Desktop Only */}
            <div className="hidden lg:block">
              <div className="sticky top-24 space-y-6">
                <FilterControls
                  activeFilter={activeFilter}
                  onFilterChange={setActiveFilter}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                />
                
                {activeTab === 'progress' && (
                  <AchievementProgress
                    achievements={inProgressCertificates}
                    onViewDetails={handleViewAchievementDetails}
                  />
                )}
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Mobile Filter Controls */}
              <div className="lg:hidden mb-6">
                <FilterControls
                  activeFilter={activeFilter}
                  onFilterChange={setActiveFilter}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                />
              </div>

              {activeTab === 'earned' ? (
                <CertificateGrid
                  certificates={filteredCertificates?.filter(cert => cert?.earned)}
                  viewMode={viewMode}
                  onView={handleViewCertificate}
                  onDownload={handleDownloadCertificate}
                  onShare={handleShareCertificate}
                  onPrint={handlePrintCertificate}
                />
              ) : (
                <div className="space-y-6">
                  {/* Mobile Achievement Progress */}
                  <div className="lg:hidden">
                    <AchievementProgress
                      achievements={inProgressCertificates}
                      onViewDetails={handleViewAchievementDetails}
                    />
                  </div>
                  
                  <CertificateGrid
                    certificates={filteredCertificates?.filter(cert => !cert?.earned)}
                    viewMode={viewMode}
                    onView={handleViewCertificate}
                    onDownload={handleDownloadCertificate}
                    onShare={handleShareCertificate}
                    onPrint={handlePrintCertificate}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      {/* Certificate Viewer Modal */}
      <CertificateViewer
        certificate={selectedCertificate}
        isOpen={isViewerOpen}
        onClose={() => {
          setIsViewerOpen(false);
          setSelectedCertificate(null);
        }}
        onDownload={handleDownloadCertificate}
        onShare={handleShareCertificate}
        onPrint={handlePrintCertificate}
      />
      <BottomNavigation />
    </div>
  );
};

export default CertificateGallery;