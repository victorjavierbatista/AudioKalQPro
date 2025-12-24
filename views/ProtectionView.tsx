
import React, { useState } from 'react';
import TopBar from '../components/TopBar';

interface ProtectionViewProps {
  onBack: () => void;
}

const ProtectionView: React.FC<ProtectionViewProps> = ({ onBack }) => {
  const [current, setCurrent] = useState<string>('2.5');
  const [margin, setMargin] = useState<number>(25);
  const [calculated, setCalculated] = useState<boolean>(false);

  const handleCalculate = () => setCalculated(true);

  const suggestedFuse = (parseFloat(current) * (1 + margin / 100)).toFixed(2);

  return (
    <div className="min-h-screen bg-background-dark pb-24">
      <TopBar title="Protección" onBack={onBack} />
      
      <main className="max-w-lg mx-auto p-4 flex flex-col gap-6">
        <div className="bg-surface-dark border border-gray-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-primary text-sm">function</span>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Cálculo de Fusible (Ifuse)</h4>
          </div>
          <div className="bg-black/30 rounded-lg p-3 border border-white/5 text-center">
            <code className="text-primary font-mono text-lg font-bold tracking-tight">If = Iload × (1 + M/100)</code>
          </div>
          <p className="text-[9px] text-slate-500 mt-2 text-center uppercase tracking-tight font-medium">Margen M recomendado: 25-50% para picos de corriente</p>
        </div>

        <div className="bg-blue-900/20 border border-blue-800 rounded-lg p-3 flex gap-3 items-start">
          <span className="material-symbols-outlined text-blue-400 mt-0.5 text-lg">info</span>
          <p className="text-xs text-blue-200 leading-relaxed">
            Calcula el fusible ideal para proteger tu amplificador. El margen evita fundidos accidentales por transitorios de audio.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col">
            <span className="text-sm font-medium text-slate-300 mb-2">Voltaje (V)</span>
            <div className="relative">
              <input 
                className="w-full h-14 bg-surface-dark border border-gray-700 rounded-xl px-4 text-white font-semibold focus:ring-primary" 
                placeholder="12" 
                type="number" 
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">V</span>
            </div>
          </label>
          <label className="flex flex-col">
            <span className="text-sm font-medium text-slate-300 mb-2">Carga Actual (A)</span>
            <div className="relative">
              <input 
                className="w-full h-14 bg-surface-dark border border-gray-700 rounded-xl px-4 text-white font-semibold focus:ring-primary" 
                value={current}
                onChange={(e) => setCurrent(e.target.value)}
                placeholder="2.5" 
                type="number" 
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">A</span>
            </div>
          </label>
        </div>

        <div className="flex flex-col gap-3 py-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-300">Margen de Seguridad</span>
            <span className="text-sm font-bold text-primary">+{margin}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={margin}
            onChange={(e) => setMargin(parseInt(e.target.value))}
            className="w-full accent-primary cursor-pointer" 
          />
        </div>

        <button 
          onClick={handleCalculate}
          className="w-full h-14 bg-primary hover:bg-blue-600 text-white text-lg font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <span className="material-symbols-outlined">bolt</span>
          Calcular Protección
        </button>

        {calculated && (
          <div className="bg-surface-darker rounded-xl border border-gray-700 overflow-hidden shadow-sm animate-in fade-in zoom-in-95 duration-300">
            <div className="bg-slate-800/50 px-5 py-3 border-b border-gray-700 flex items-center justify-between">
              <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Recomendación Final</span>
              <span className="material-symbols-outlined text-green-500">check_circle</span>
            </div>
            <div className="p-5 text-center">
              <p className="text-sm text-slate-400 mb-2">Fusible Sugerido</p>
              <h3 className="text-5xl font-bold text-white tracking-tight mb-2">{suggestedFuse} A</h3>
              <div className="inline-block px-3 py-1 bg-primary/10 rounded-full">
                <p className="text-primary text-xs font-bold uppercase tracking-widest">Slow-Blow (Retardado)</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProtectionView;
