
import React, { useState } from 'react';
import { AppView } from './types.ts';
import BottomNav from './components/BottomNav.tsx';
import HomeView from './views/HomeView.tsx';
import AmplifierView from './views/AmplifierView.tsx';
import AcousticView from './views/AcousticView.tsx';
import CrossoverView from './views/CrossoverView.tsx';
import FormulaListView from './views/FormulaListView.tsx';
import CableGaugeView from './views/CableGaugeView.tsx';
import ProtectionView from './views/ProtectionView.tsx';
import SettingsView from './views/SettingsView.tsx';
import ChatView from './views/ChatView.tsx';
import PowerSupplyView from './views/PowerSupplyView.tsx';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [lang, setLang] = useState<'es' | 'en'>(
    (localStorage.getItem('audio_calc_lang') as 'es' | 'en') || 'es'
  );

  const navigateBack = () => setCurrentView(AppView.HOME);

  const handleLanguageChange = (newLang: 'es' | 'en') => {
    setLang(newLang);
    localStorage.setItem('audio_calc_lang', newLang);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.HOME:
        return <HomeView onSelectView={setCurrentView} lang={lang} />;
      case AppView.AMPLIFIERS:
        return <AmplifierView onBack={navigateBack} />;
      case AppView.ACOUSTIC:
        return <AcousticView onBack={navigateBack} />;
      case AppView.CROSSOVER:
        return <CrossoverView onBack={navigateBack} />;
      case AppView.FORMULAS:
        return <FormulaListView onBack={navigateBack} />;
      case AppView.CABLE_GAUGE:
        return <CableGaugeView onBack={navigateBack} />;
      case AppView.PROTECTION:
        return <ProtectionView onBack={navigateBack} />;
      case AppView.SETTINGS:
        return <SettingsView onBack={navigateBack} lang={lang} onLangChange={handleLanguageChange} />;
      case AppView.CHAT:
        return <ChatView onBack={navigateBack} />;
      case AppView.POWER_SUPPLY:
        return <PowerSupplyView onBack={navigateBack} />;
      case AppView.PROJECTS:
        return (
          <div className="flex flex-col items-center justify-center h-[80vh] text-center p-8">
            <span className="material-symbols-outlined text-6xl text-slate-700 mb-4">folder_open</span>
            <h2 className="text-xl font-bold mb-2">{lang === 'es' ? 'Mis Proyectos' : 'My Projects'}</h2>
            <p className="text-slate-500">{lang === 'es' ? 'Aquí aparecerán tus diseños guardados.' : 'Your saved designs will appear here.'}</p>
          </div>
        );
      default:
        return <HomeView onSelectView={setCurrentView} lang={lang} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-dark font-display text-white transition-colors duration-300">
      <div className="relative pb-24 h-full">
        {renderView()}
      </div>
      {currentView !== AppView.CHAT && (
        <BottomNav currentView={currentView} setView={setCurrentView} />
      )}
    </div>
  );
};

export default App;
