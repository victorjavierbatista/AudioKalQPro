
import React from 'react';
import { AppView } from '../types';

interface BottomNavProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView }) => {
  const navItems = [
    { view: AppView.HOME, label: 'Inicio', icon: 'home' },
    { view: AppView.PROJECTS, label: 'Proyectos', icon: 'save' },
    { view: AppView.SETTINGS, label: 'Ajustes', icon: 'settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-800 bg-surface-darker/95 backdrop-blur-lg px-4 pb-6 pt-2 max-w-lg mx-auto">
      <div className="flex justify-around items-center">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => setView(item.view)}
            className={`flex flex-1 flex-col items-center justify-end gap-1 transition-colors ${
              currentView === item.view ? 'text-primary' : 'text-slate-500'
            }`}
          >
            <span 
              className="material-symbols-outlined" 
              style={{ fontSize: '24px', fontVariationSettings: currentView === item.view ? "'FILL' 1" : "" }}
            >
              {item.icon}
            </span>
            <p className="text-[10px] font-bold uppercase tracking-widest">{item.label}</p>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
