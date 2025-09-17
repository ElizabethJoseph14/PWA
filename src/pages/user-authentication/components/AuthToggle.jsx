import React from 'react';

const AuthToggle = ({ activeMode, onModeChange }) => {
  const modes = [
    { key: 'login', label: 'Sign In' },
    { key: 'register', label: 'Create Account' }
  ];

  return (
    <div className="flex bg-muted rounded-gentle p-1 mb-8">
      {modes?.map((mode) => (
        <button
          key={mode?.key}
          onClick={() => onModeChange(mode?.key)}
          className={`flex-1 py-3 px-4 text-sm font-body font-medium rounded-gentle transition-gentle ${
            activeMode === mode?.key
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          {mode?.label}
        </button>
      ))}
    </div>
  );
};

export default AuthToggle;