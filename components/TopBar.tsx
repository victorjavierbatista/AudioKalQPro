
import React from 'react';

interface TopBarProps {
  title: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

const TopBar: React.FC<TopBarProps> = ({ title, onBack, rightAction }) => {
  return (
    <header className="sticky top-0 z-50 bg-background-dark/95 backdrop-blur-md border-b border-gray-800 transition-colors">
      <div className="flex items-center justify-between p-4 h-16 max-w-lg mx-auto w-full">
        {onBack ? (
          <button 
            onClick={onBack}
            className="text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
        ) : (
          <div className="w-10" />
        )}
        <h1 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">
          {title}
        </h1>
        <div className="flex items-center justify-end">
          {rightAction || <div className="w-10" />}
        </div>
      </div>
    </header>
  );
};

export default TopBar;
