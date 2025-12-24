
import React, { useState } from 'react';
import TopBar from '../components/TopBar';
import { calculatePower, rmsToPeak } from '../utils/math';

interface AmplifierViewProps {
  onBack: () => void;
}

const AmplifierView: React.FC<AmplifierViewProps> = ({ onBack }) => {
  const [voltage, setVoltage] = useState<string>('14.4');
  const [impedance, setImpedance] = useState<string>('4');
  const [voltageType, setVoltageType] = useState<'rms' | 'peak'>('rms');
  const [result, setResult] = useState<number | null>(null);

  const handleCalculate = () => {
    let v = parseFloat(voltage);
    const r = parseFloat(impedance);
    
    if (!isNaN(v) && !isNaN(r) && r > 0) {
      // Si el usuario ingresó voltaje pico, lo convertimos a RMS para la potencia real
      if (voltageType === 'peak') {
        v = v / Math.sqrt(2);
      }
      const p = calculatePower(v, r);
      setResult(p);
    }
  };

  return (
    <div className="min-h-screen bg-background-dark pb-24">
      <TopBar title="Ingeniería de Potencia" onBack={onBack} />
      <main className="max-w-lg mx-auto p-4 flex flex-col gap-6">
        <div className="bg-surface-dark border border-gray-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-primary text-sm">science</span>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Fórmula de Potencia Real</h4>
          </div>
          <div className="bg-black/30 rounded-lg p-3 border border-white/5 text-center">
            <code className="text-primary font-mono text-lg font-bold">P(rms) = V(rms)² / R</code>
          </div>
          <p className="text-[10px] text-slate-500 mt-2 text-center uppercase tracking-tighter">
            Nota: La impedancia nominal (Ω) varía con la frecuencia. Use el valor DC para aproximación.
          </p>
        </div>

        <section className="space-y-4">
          <div className="flex h-10 w-full rounded-lg bg-surface-darker p-1 mb-2">
            <button 
              onClick={() => setVoltageType('rms')}
              className={`flex-1 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all ${voltageType === 'rms' ? 'bg-primary text-white shadow-sm' : 'text-slate-500'}`}
            >
              Voltaje RMS
            </button>
            <button 
              onClick={() => setVoltageType('peak')}
              className={`flex-1 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all ${voltageType === 'peak' ? 'bg-primary text-white shadow-sm' : 'text-slate-500'}`}
            >
              Voltaje Pico
            </button>
          </div>

          <div className="bg-surface-darker rounded-xl p-4 border border-gray-800">
            <label className="flex flex-col gap-2">
              <span className="text-slate-300 text-sm font-semibold flex items-center gap-2">
                Voltaje medido ({voltageType.toUpperCase()})
              </span>
              <div className="relative">
                <input 
                  type="number" 
                  value={voltage}
                  onChange={(e) => setVoltage(e.target.value)}
                  className="w-full bg-surface-dark text-white border border-gray-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all text-lg font-medium"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">V</span>
              </div>
            </label>
          </div>

          <div className="bg-surface-darker rounded-xl p-4 border border-gray-800">
            <label className="flex flex-col gap-2">
              <span className="text-slate-300 text-sm font-semibold">Impedancia Bocina (Ω)</span>
              <div className="relative">
                <input 
                  type="number"
                  value={impedance}
                  onChange={(e) => setImpedance(e.target.value)}
                  className="w-full bg-surface-dark text-white border border-gray-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary outline-none transition-all text-lg font-medium"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">Ohms</span>
              </div>
            </label>
          </div>
        </section>

        <button 
          onClick={handleCalculate}
          className="w-full bg-primary hover:bg-blue-600 text-white font-bold text-lg py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined">flash_on</span>
          Calcular Watts Reales
        </button>

        {result !== null && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-surface-darker rounded-2xl overflow-hidden border border-gray-800 shadow-lg">
              <div className="p-6 text-center border-b border-gray-800 bg-gradient-to-b from-primary/5 to-transparent">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Potencia RMS</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold text-white tracking-tighter">{result.toFixed(1)}</span>
                  <span className="text-xl font-medium text-primary">Watts</span>
                </div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-gray-800 bg-black/20">
                <div className="p-4 text-center">
                  <p className="text-[10px] text-slate-500 mb-1 uppercase font-bold">V. Pico Relativo</p>
                  <p className="text-lg font-bold text-slate-200">
                    {(voltageType === 'peak' ? parseFloat(voltage) : rmsToPeak(parseFloat(voltage))).toFixed(1)}V
                  </p>
                </div>
                <div className="p-4 text-center">
                  <p className="text-[10px] text-slate-500 mb-1 uppercase font-bold">Amperaje Surtido</p>
                  <p className="text-lg font-bold text-slate-200">
                    {(result / (voltageType === 'rms' ? parseFloat(voltage) : parseFloat(voltage)/1.414)).toFixed(1)}A
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default AmplifierView;
