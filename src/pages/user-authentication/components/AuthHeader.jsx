import React from 'react';
import Icon from '../../../components/AppIcon';

const AuthHeader = ({ mode }) => {
  const content = {
    login: {
      title: 'Welcome Back',
      subtitle: 'Continue your daily Bible reading journey',
      description: 'Sign in to access your reading streak and spiritual growth progress.'
    },
    register: {
      title: 'Start Your Journey',
      subtitle: 'Begin your daily Bible reading habit',
      description: 'Create your account to track your spiritual growth and build lasting reading habits.'
    }
  };

  const currentContent = content?.[mode] || content?.login;

  return (
    <div className="text-center space-y-4 mb-8">
      {/* App Logo */}
      <div className="flex items-center justify-center space-x-3 mb-6">
        <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-gentle text-primary-foreground">
          <Icon name="Book" size={28} strokeWidth={2.5} />
        </div>
        <div className="flex flex-col text-left">
          <h1 className="text-xl font-heading font-semibold text-foreground leading-tight">
            Bible Streak
          </h1>
          <span className="text-sm font-caption text-muted-foreground">
            Daily Scripture Journey
          </span>
        </div>
      </div>
      {/* Welcome Content */}
      <div className="space-y-2">
        <h2 className="text-2xl font-heading font-semibold text-foreground">
          {currentContent?.title}
        </h2>
        <p className="text-base font-body text-primary font-medium">
          {currentContent?.subtitle}
        </p>
        <p className="text-sm font-body text-muted-foreground max-w-md mx-auto">
          {currentContent?.description}
        </p>
      </div>
      {/* Trust Indicators */}
      <div className="flex items-center justify-center space-x-4 pt-2">
        <div className="flex items-center space-x-1">
          <Icon name="Shield" size={16} className="text-success" />
          <span className="text-xs font-caption text-muted-foreground">
            Secure
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="Lock" size={16} className="text-success" />
          <span className="text-xs font-caption text-muted-foreground">
            Private
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="Heart" size={16} className="text-primary" />
          <span className="text-xs font-caption text-muted-foreground">
            Faith-Based
          </span>
        </div>
      </div>
    </div>
  );
};

export default AuthHeader;