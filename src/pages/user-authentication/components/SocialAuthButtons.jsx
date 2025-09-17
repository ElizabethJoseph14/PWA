import React from 'react';

import Icon from '../../../components/AppIcon';

const SocialAuthButtons = ({ isLoading, onSocialAuth }) => {
  const socialProviders = [
    {
      name: 'Google',
      icon: 'Chrome',
      color: 'hover:bg-red-50 hover:border-red-200',
      textColor: 'text-red-600'
    },
    {
      name: 'Apple',
      icon: 'Smartphone',
      color: 'hover:bg-gray-50 hover:border-gray-200',
      textColor: 'text-gray-700'
    }
  ];

  return (
    <div className="space-y-3">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground font-caption">
            Or continue with
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {socialProviders?.map((provider) => (
          <button
            key={provider?.name}
            onClick={() => onSocialAuth(provider?.name?.toLowerCase())}
            disabled={isLoading}
            className={`flex items-center justify-center px-4 py-3 border border-border rounded-gentle bg-background transition-gentle ${provider?.color} disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Icon 
              name={provider?.icon} 
              size={18} 
              className={`mr-2 ${provider?.textColor}`} 
            />
            <span className={`text-sm font-body ${provider?.textColor}`}>
              {provider?.name}
            </span>
          </button>
        ))}
      </div>
      <p className="text-xs text-center text-muted-foreground font-caption mt-4">
        By continuing, you agree to our Terms of Service and Privacy Policy
      </p>
    </div>
  );
};

export default SocialAuthButtons;