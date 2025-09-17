import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const BibleStoriesSlideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const stories = [
    {
      id: 1,
      title: "David and Goliath",
      description: "Faith conquers fear when we trust in God\'s strength",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=400&fit=crop",
      verse: "1 Samuel 17:45"
    },
    {
      id: 2,
      title: "Noah\'s Ark",
      description: "Obedience to God\'s calling brings salvation",
      image: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?w=800&h=400&fit=crop",
      verse: "Genesis 7:9"
    },
    {
      id: 3,
      title: "The Good Samaritan",
      description: "Love your neighbor as yourself",
      image: "https://images.pixabay.com/photo/2019/12/22/04/18/love-4712696_1280.jpg?w=800&h=400&fit=crop",
      verse: "Luke 10:27"
    },
    {
      id: 4,
      title: "Jesus Feeds 5000",
      description: "God provides abundantly for those who trust Him",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=400&fit=crop",
      verse: "Matthew 14:20"
    }
  ];

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % stories?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying, stories?.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % stories?.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + stories?.length) % stories?.length);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Image" size={20} className="text-primary" />
          <h3 className="font-heading text-lg font-semibold text-foreground">Bible Stories</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={togglePlayPause}
            className="flex items-center justify-center w-8 h-8 rounded-gentle bg-muted hover:bg-muted/80 transition-gentle"
          >
            <Icon name={isPlaying ? "Pause" : "Play"} size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>
      {/* Slideshow Container */}
      <div className="relative h-64 overflow-hidden">
        {stories?.map((story, index) => (
          <div
            key={story?.id}
            className={`absolute inset-0 transition-all duration-500 ease-in-out ${
              index === currentSlide 
                ? 'opacity-100 translate-x-0' 
                : index < currentSlide 
                  ? 'opacity-0 -translate-x-full' :'opacity-0 translate-x-full'
            }`}
          >
            <div className="relative h-full">
              <Image
                src={story?.image}
                alt={story?.title}
                className="w-full h-full object-cover"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h4 className="font-heading text-xl font-semibold mb-2">{story?.title}</h4>
                <p className="text-sm opacity-90 mb-2">{story?.description}</p>
                <span className="text-xs font-caption opacity-80">{story?.verse}</span>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/30 hover:bg-black/50 rounded-full flex items-center justify-center transition-gentle"
        >
          <Icon name="ChevronLeft" size={20} className="text-white" />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/30 hover:bg-black/50 rounded-full flex items-center justify-center transition-gentle"
        >
          <Icon name="ChevronRight" size={20} className="text-white" />
        </button>
      </div>
      {/* Slide Indicators */}
      <div className="flex items-center justify-center space-x-2 p-4">
        {stories?.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-gentle ${
              index === currentSlide ? 'bg-primary' : 'bg-muted'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default BibleStoriesSlideshow;