
import React, { useState } from 'react';
import TopBar from '../components/TopBar';
import { FORMULAS } from '../constants';

interface FormulaListViewProps {
  onBack: () => void;
}

const FormulaListView: React.FC<FormulaListViewProps> = ({ onBack }) => {
  const [filter, setFilter] = useState('Todas');
  const [search, setSearch] = useState('');

  const categories = ['Todas', ...new Set(FORMULAS.map(f => f.category))];
  
  const filteredFormulas = FORMULAS.filter(f => {
    const matchesFilter = filter === 'Todas' || f.category === filter;
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) || 
                          f.description.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background-dark pb-24">
      <TopBar 
        title="Biblioteca de Fórmulas" 
        onBack={onBack}
      />
      
      <main className="max-w-lg mx-auto p-4 flex flex-col gap-6">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-500">search</span>
          <input 
            type="text"
            placeholder="Buscar fórmula..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-surface-dark border-gray-800 rounded-xl pl-12 pr-4 h-12 text-white focus:ring-primary focus:border-primary transition-all"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
          {categories.map((cat) => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`flex h-9 shrink-0 items-center justify-center px-5 rounded-full text-sm font-medium transition-colors border ${
                filter === cat ? 'bg-primary text-white border-primary' : 'bg-surface-dark text-slate-400 border-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider">Resultados ({filteredFormulas.length})</h3>
          </div>
          
          {filteredFormulas.length > 0 ? filteredFormulas.map((formula) => (
            <div 
              key={formula.id}
              className="group flex flex-col bg-surface-dark rounded-xl p-4 border border-gray-800 hover:border-primary/50 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className={`flex items-center justify-center rounded-xl bg-surface-darker shrink-0 size-12 ${formula.color}`}>
                  <span className="material-symbols-outlined text-[24px]">
                    {formula.icon}
                  </span>
                </div>
                <div className="flex flex-col flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-white text-base font-bold">{formula.name}</h4>
                    <span className="text-[10px] bg-gray-800 text-slate-400 px-2 py-0.5 rounded-full uppercase font-bold tracking-tighter">{formula.category}</span>
                  </div>
                  <p className="text-slate-400 text-sm mt-1">{formula.description}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex-1 h-[1px] bg-gray-800"></div>
                <div className="inline-flex items-center px-4 py-2 rounded-lg bg-black/40 border border-white/5">
                  <code className="text-primary font-mono text-sm font-bold">
                    {formula.equation}
                  </code>
                </div>
                <div className="flex-1 h-[1px] bg-gray-800"></div>
              </div>
            </div>
          )) : (
            <div className="py-20 text-center">
              <span className="material-symbols-outlined text-4xl text-slate-700 mb-2">search_off</span>
              <p className="text-slate-500">No se encontraron fórmulas con ese criterio.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default FormulaListView;
