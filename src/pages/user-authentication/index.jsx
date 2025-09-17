import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthHeader from './components/AuthHeader';
import AuthToggle from './components/AuthToggle';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ForgotPasswordModal from './components/ForgotPasswordModal';
import SocialAuthButtons from './components/SocialAuthButtons';

const UserAuthentication = () => {
  const navigate = useNavigate();
  const [authMode, setAuthMode] = useState('login');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Check if user is already authenticated
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/dashboard');
    }
  }, [navigate]);

  const handleSocialAuth = async (provider) => {
    setIsLoading(true);
    
    try {
      // Simulate social authentication
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock successful authentication
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userEmail', `user@${provider}.com`);
      localStorage.setItem('userName', 'Social User');
      
      navigate('/dashboard');
    } catch (error) {
      console.error('Social authentication failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Authentication Header */}
        <AuthHeader mode={authMode} />

        {/* Authentication Form Container */}
        <div className="bg-card border border-border rounded-gentle-lg shadow-gentle-lg p-6 lg:p-8">
          {/* Mode Toggle */}
          <AuthToggle 
            activeMode={authMode} 
            onModeChange={setAuthMode} 
          />

          {/* Authentication Forms */}
          <div className="space-y-6">
            {authMode === 'login' ? (
              <LoginForm 
                onForgotPassword={() => setShowForgotPassword(true)}
              />
            ) : (
              <RegisterForm />
            )}

            {/* Social Authentication */}
            <SocialAuthButtons 
              isLoading={isLoading}
              onSocialAuth={handleSocialAuth}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 space-y-2">
          <p className="text-xs text-muted-foreground font-caption">
            Join thousands of believers building daily Bible reading habits
          </p>
          <p className="text-xs text-muted-foreground font-caption">
            © {new Date()?.getFullYear()} Bible Streak. Strengthening faith through consistency.
          </p>
        </div>
      </div>
      {/* Forgot Password Modal */}
      <ForgotPasswordModal 
        isOpen={showForgotPassword}
        onClose={() => setShowForgotPassword(false)}
      />
    </div>
  );
};

export default UserAuthentication;