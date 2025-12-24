
import React, { useState, useEffect } from 'react';
import TopBar from '../components/TopBar';
import { translations } from '../i18n';

interface SettingsViewProps {
  onBack: () => void;
  lang: 'es' | 'en';
  onLangChange: (lang: 'es' | 'en') => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ onBack, lang, onLangChange }) => {
  const [unit, setUnit] = useState<'cm' | 'in'>( (localStorage.getItem('audio_calc_unit') as 'cm' | 'in') || 'cm' );
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>( (localStorage.getItem('audio_calc_temp') as 'C' | 'F') || 'C' );
  const [darkMode, setDarkMode] = useState<boolean>(true);
  
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-background-dark pb-24">
      <TopBar title={t.settings_title} onBack={onBack} />
      <main className="max-w-lg mx-auto p-4 space-y-8">
        <section>
          <h3 className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-3 px-2">{t.settings_lang}</h3>
          <div className="bg-surface-darker rounded-xl overflow-hidden border border-gray-800">
            <button onClick={() => onLangChange('es')} className="w-full flex items-center justify-between p-4 border-b border-gray-800 hover:bg-white/5">
              <span className={`font-medium ${lang === 'es' ? 'text-white' : 'text-slate-500'}`}>Español</span>
              {lang === 'es' && <span className="material-symbols-outlined text-primary">check</span>}
            </button>
            <button onClick={() => onLangChange('en')} className="w-full flex items-center justify-between p-4 hover:bg-white/5">
              <span className={`font-medium ${lang === 'en' ? 'text-white' : 'text-slate-500'}`}>English</span>
              {lang === 'en' && <span className="material-symbols-outlined text-primary">check</span>}
            </button>
          </div>
        </section>

        <section>
          <h3 className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-3 px-2">{t.settings_units}</h3>
          <div className="bg-surface-darker rounded-xl p-4 border border-gray-800 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-slate-300 font-medium">Longitud</span>
              <div className="bg-surface-dark p-1 rounded-lg flex border border-gray-700">
                <button onClick={() => setUnit('cm')} className={`px-4 py-1 rounded text-xs font-bold transition-all ${unit === 'cm' ? 'bg-primary text-white' : 'text-slate-500'}`}>cm</button>
                <button onClick={() => setUnit('in')} className={`px-4 py-1 rounded text-xs font-bold transition-all ${unit === 'in' ? 'bg-primary text-white' : 'text-slate-500'}`}>in</button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300 font-medium">{t.settings_temp}</span>
              <div className="bg-surface-dark p-1 rounded-lg flex border border-gray-700">
                <button onClick={() => setTempUnit('C')} className={`px-4 py-1 rounded text-xs font-bold transition-all ${tempUnit === 'C' ? 'bg-primary text-white' : 'text-slate-500'}`}>°C</button>
                <button onClick={() => setTempUnit('F')} className={`px-4 py-1 rounded text-xs font-bold transition-all ${tempUnit === 'F' ? 'bg-primary text-white' : 'text-slate-500'}`}>°F</button>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-3 px-2">{t.settings_dark}</h3>
          <div className="bg-surface-darker rounded-xl p-4 border border-gray-800 flex items-center justify-between">
            <span className="text-slate-300 font-medium">Forzar Tema Oscuro</span>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`w-12 h-6 rounded-full relative transition-all ${darkMode ? 'bg-primary' : 'bg-gray-700'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${darkMode ? 'right-1' : 'left-1'}`}></div>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SettingsView;
