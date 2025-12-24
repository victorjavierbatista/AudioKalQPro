
import React from 'react';
import { AppView } from '../types.ts';
import { translations } from '../i18n.ts';

interface HomeViewProps {
  onSelectView: (view: AppView) => void;
  lang: 'es' | 'en';
}

const HomeView: React.FC<HomeViewProps> = ({ onSelectView, lang }) => {
  const t = translations[lang];

  const categories = [
    { view: AppView.AMPLIFIERS, title: t.cat_amps, desc: t.cat_amps_desc, icon: 'equalizer' },
    { view: AppView.ACOUSTIC, title: t.cat_boxes, desc: t.cat_boxes_desc, icon: 'speaker' },
    { view: AppView.CROSSOVER, title: t.cat_crossover, desc: t.cat_crossover_desc, icon: 'tune' },
    { view: AppView.POWER_SUPPLY, title: t.cat_power, desc: t.cat_power_desc, icon: 'bolt' },
    { view: AppView.CABLE_GAUGE, title: t.cat_cable, desc: t.cat_cable_desc, icon: 'cable' },
    { view: AppView.PROTECTION, title: t.cat_protect, desc: t.cat_protect_desc, icon: 'shield' },
    { view: AppView.FORMULAS, title: t.cat_library, desc: t.cat_library_desc, icon: 'book' }
  ];

  return (
    <div className="flex flex-col p-4 pb-24 max-w-lg mx-auto">
      <div className="pt-6 pb-8 flex justify-between items-start">
        <div className="flex-1">
          <h1 className="text-white tracking-tight text-3xl font-bold leading-tight">{t.home_title}</h1>
          <p className="text-slate-400 text-sm mt-1">{t.home_subtitle}</p>
        </div>
        <button 
          onClick={() => onSelectView(AppView.CHAT)} 
          className="bg-primary/10 p-3 rounded-2xl text-primary border border-primary/20 flex flex-col items-center gap-1 shadow-sm active:scale-95 transition-all shrink-0"
        >
          <span className="material-symbols-outlined !text-[28px] animate-pulse">smart_toy</span>
          <span className="text-[9px] font-bold uppercase tracking-widest">IA Expert</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {categories.map((cat) => (
          <button 
            key={cat.view} 
            onClick={() => onSelectView(cat.view)} 
            className="group flex items-center gap-4 rounded-2xl bg-surface-dark border border-gray-800/50 p-4 text-left transition-all hover:border-primary/50 active:scale-[0.98] shadow-sm"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <span className="material-symbols-outlined !text-[24px]">
                {cat.icon}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-[15px] font-bold text-white truncate">{cat.title}</h3>
              <p className="text-[11px] text-slate-500 truncate mt-0.5">{cat.desc}</p>
            </div>
            <span className="material-symbols-outlined text-slate-700 group-hover:text-primary transition-colors !text-xl">
              chevron_right
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default HomeView;
