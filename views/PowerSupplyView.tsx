
import React, { useState } from 'react';
import TopBar from '../components/TopBar';
import { calculatePowerSupply } from '../utils/math';

interface PowerSupplyViewProps {
  onBack: () => void;
}

const PowerSupplyView: React.FC<PowerSupplyViewProps> = ({ onBack }) => {
  const [vSec, setVSec] = useState<string>('12');
  const [iSec, setISec] = useState<string>('5');
  const [ripple, setRipple] = useState<string>('5');
  const [freq, setFreq] = useState<number>(60);
  const [results, setResults] = useState<any>(null);

  const handleCalculate = () => {
    const v = parseFloat(vSec);
    const i = parseFloat(iSec);
    const r = parseFloat(ripple);
    if (!isNaN(v) && !isNaN(i)) {
      setResults(calculatePowerSupply(v, i, r, freq));
    }
  };

  return (
    <div className="min-h-screen bg-background-dark pb-32">
      <TopBar title="Fuentes y Transformadores" onBack={onBack} />
      <main className="max-w-lg mx-auto p-4 flex flex-col gap-6">
        <div className="bg-surface-dark border border-gray-800 rounded-xl p-4 text-center">
          <code className="text-primary font-mono text-lg font-bold">C = I / (2 * f * Vrip)</code>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="bg-surface-darker p-4 rounded-xl border border-gray-800 flex flex-col gap-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase">Voltaje Sec. (Vrms)</span>
            <input type="number" value={vSec} onChange={(e) => setVSec(e.target.value)} className="w-full bg-transparent text-white text-lg p-0 border-none focus:ring-0" />
          </label>
          <label className="bg-surface-darker p-4 rounded-xl border border-gray-800 flex flex-col gap-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase">Corriente (A)</span>
            <input type="number" value={iSec} onChange={(e) => setISec(e.target.value)} className="w-full bg-transparent text-white text-lg p-0 border-none focus:ring-0" />
          </label>
        </div>

        <div className="flex gap-2">
          <button onClick={() => setFreq(60)} className={`flex-1 h-10 rounded-lg text-xs font-bold border transition-all ${freq === 60 ? 'bg-primary border-primary' : 'bg-surface-dark border-gray-800 text-slate-500'}`}>60 Hz</button>
          <button onClick={() => setFreq(50)} className={`flex-1 h-10 rounded-lg text-xs font-bold border transition-all ${freq === 50 ? 'bg-primary border-primary' : 'bg-surface-dark border-gray-800 text-slate-500'}`}>50 Hz</button>
        </div>

        <div className="bg-surface-darker p-4 rounded-xl border border-gray-800">
          <div className="flex justify-between mb-2"><span className="text-xs text-slate-400">Rizado (Ripple): {ripple}%</span></div>
          <input type="range" min="1" max="15" value={ripple} onChange={(e) => setRipple(e.target.value)} className="w-full accent-primary" />
        </div>

        <button onClick={handleCalculate} className="w-full bg-primary h-14 rounded-xl font-bold shadow-lg active:scale-95 transition-all">Calcular Ingeniería</button>

        {results && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-dark border border-gray-800 p-4 rounded-xl">
                <p className="text-[9px] text-slate-500 uppercase mb-1">Voltaje Pico DC</p>
                <p className="text-2xl font-bold text-white">{results.vPeak}V</p>
              </div>
              <div className="bg-surface-dark border border-gray-800 p-4 rounded-xl">
                <p className="text-[9px] text-slate-500 uppercase mb-1">AWG Secundario</p>
                <p className="text-2xl font-bold text-indigo-400">{results.awg} AWG</p>
              </div>
              <div className="col-span-2 bg-surface-dark border border-gray-800 p-5 rounded-xl">
                <p className="text-[10px] text-slate-500 uppercase font-bold mb-2">Capacitor de Filtrado</p>
                <div className="flex items-baseline gap-2">
                   <p className="text-4xl font-bold text-emerald-400">{results.capacitance} uF</p>
                   <p className="text-xs text-slate-400">@ {Math.ceil(parseFloat(results.vPeak)*1.5)}V</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-amber-900/10 border border-amber-900/30 rounded-xl text-[10px] text-amber-300 italic leading-relaxed">
              Nota: A mayor voltaje de entrada ({vSec}V), el voltaje de rizado absoluto permitido crece (para un {ripple}%), por lo que se requiere menos capacitancia para mantener el mismo porcentaje de estabilidad.
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default PowerSupplyView;
