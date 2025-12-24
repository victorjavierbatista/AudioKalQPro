
import React, { useState } from 'react';
import TopBar from '../components/TopBar';
import { calculateEnclosure, calculatePortLength } from '../utils/math';

interface AcousticViewProps {
  onBack: () => void;
}

const AcousticView: React.FC<AcousticViewProps> = ({ onBack }) => {
  const [fs, setFs] = useState<string>('35');
  const [qts, setQts] = useState<string>('0.45');
  const [vas, setVas] = useState<string>('45.2');
  const [boxType, setBoxType] = useState<'sealed' | 'ported'>('sealed');
  const [portDiam, setPortDiam] = useState<string>('10');
  const [fb, setFb] = useState<string>('38');
  const [results, setResults] = useState<any>(null);

  const handleCalculate = () => {
    const f = parseFloat(fs);
    const q = parseFloat(qts);
    const v = parseFloat(vas);
    const tFb = parseFloat(fb);
    const pD = parseFloat(portDiam);
    
    if (!isNaN(f) && !isNaN(q) && !isNaN(v)) {
      const encResults = calculateEnclosure(f, q, v, boxType, tFb);
      let portLen = null;
      
      if (boxType === 'ported' && !isNaN(tFb) && !isNaN(pD)) {
        portLen = calculatePortLength(parseFloat(encResults.volume), tFb, pD);
      }
      
      setResults({ ...encResults, portLength: portLen });
    }
  };

  return (
    <div className="min-h-screen bg-background-dark pb-24">
      <TopBar title="Diseño de Recinto" onBack={onBack} />
      <main className="max-w-lg mx-auto p-4 flex flex-col gap-6">
        <div className="bg-surface-dark border border-gray-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-primary text-sm">function</span>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Fórmulas de Diseño</h4>
          </div>
          <div className="flex flex-col gap-2">
            <div className="bg-black/30 rounded-lg p-2 border border-white/5 text-center">
              <code className="text-primary font-mono text-xs font-bold">Vb = Vas / ((Qtc/Qts)² - 1)</code>
            </div>
            {boxType === 'ported' && (
              <div className="bg-black/30 rounded-lg p-2 border border-white/5 text-center">
                <code className="text-primary font-mono text-xs font-bold tracking-tighter">Lv = (23562.5*D² / Vb*Fb²) - k*D</code>
              </div>
            )}
          </div>
        </div>

        <div className="flex h-12 w-full items-center justify-center rounded-xl bg-surface-darker p-1">
          <button 
            onClick={() => setBoxType('sealed')}
            className={`flex-1 h-full rounded-lg text-sm font-bold transition-all ${boxType === 'sealed' ? 'bg-primary text-white shadow-sm' : 'text-slate-500'}`}
          >
            Sellada (Sealed)
          </button>
          <button 
            onClick={() => setBoxType('ported')}
            className={`flex-1 h-full rounded-lg text-sm font-bold transition-all ${boxType === 'ported' ? 'bg-primary text-white shadow-sm' : 'text-slate-500'}`}
          >
            Ventilada (Ported)
          </button>
        </div>

        <section className="space-y-4">
          <h3 className="text-white text-lg font-bold px-1">Parámetros Thiele/Small</h3>
          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col">
              <span className="text-slate-300 text-xs font-medium mb-2">Fs (Hz)</span>
              <input 
                type="number"
                value={fs}
                onChange={(e) => setFs(e.target.value)}
                className="w-full bg-surface-darker text-white border border-gray-800 rounded-xl px-4 h-14 focus:ring-primary focus:border-primary"
                placeholder="Ej: 35"
              />
            </label>
            <label className="flex flex-col">
              <span className="text-slate-300 text-xs font-medium mb-2">Qts</span>
              <input 
                type="number"
                value={qts}
                onChange={(e) => setQts(e.target.value)}
                className="w-full bg-surface-darker text-white border border-gray-800 rounded-xl px-4 h-14 focus:ring-primary focus:border-primary"
                placeholder="Ej: 0.45"
              />
            </label>
            <label className="flex flex-col col-span-2">
              <span className="text-slate-300 text-xs font-medium mb-2">Vas (Volumen Equivalente)</span>
              <div className="relative">
                <input 
                  type="number"
                  value={vas}
                  onChange={(e) => setVas(e.target.value)}
                  className="w-full bg-surface-darker text-white border border-gray-800 rounded-xl px-4 h-14 pr-12 focus:ring-primary focus:border-primary"
                  placeholder="Ej: 45.2"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">L</span>
              </div>
            </label>
          </div>
        </section>

        {boxType === 'ported' && (
          <section className="space-y-4 animate-in fade-in duration-300">
            <h3 className="text-white text-lg font-bold px-1">Ajuste de Puerto</h3>
            <div className="grid grid-cols-2 gap-4">
              <label className="flex flex-col">
                <span className="text-slate-300 text-xs font-medium mb-2">Sintonía Fb (Hz)</span>
                <input 
                  type="number"
                  value={fb}
                  onChange={(e) => setFb(e.target.value)}
                  className="w-full bg-surface-darker text-white border border-gray-800 rounded-xl px-4 h-14 focus:ring-primary focus:border-primary"
                  placeholder="Ej: 38"
                />
              </label>
              <label className="flex flex-col">
                <span className="text-slate-300 text-xs font-medium mb-2">Diámetro Ducto (cm)</span>
                <input 
                  type="number"
                  value={portDiam}
                  onChange={(e) => setPortDiam(e.target.value)}
                  className="w-full bg-surface-darker text-white border border-gray-800 rounded-xl px-4 h-14 focus:ring-primary focus:border-primary"
                  placeholder="Ej: 10"
                />
              </label>
            </div>
          </section>
        )}

        <button 
          onClick={handleCalculate}
          className="w-full bg-primary hover:bg-blue-600 text-white font-bold h-14 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined">calculate</span>
          Calcular Diseño Óptimo
        </button>

        {results && (
          <div className="bg-surface-darker rounded-2xl shadow-xl border border-gray-800 p-6 animate-in slide-in-from-bottom-8 duration-500">
            <h3 className="text-primary text-xs font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">verified</span>
              Resultados de Ingeniería
            </h3>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-white tracking-tight">{results.volume} <span className="text-sm text-slate-500">L</span></span>
                <span className="text-xs font-medium text-slate-400">Volumen Neto Sugerido</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-white tracking-tight">{results.f3} <span className="text-sm text-slate-500">Hz</span></span>
                <span className="text-xs font-medium text-slate-400">Punto F3 (-3dB)</span>
              </div>
              
              {boxType === 'sealed' ? (
                <div className="col-span-2 flex flex-col gap-1 pt-4 border-t border-gray-800">
                  <span className="text-xl font-bold text-emerald-400">{results.qtc}</span>
                  <span className="text-xs font-medium text-slate-400">Factor de Calidad Qtc (Alineación)</span>
                </div>
              ) : (
                <>
                  <div className="flex flex-col gap-1 pt-4 border-t border-gray-800">
                    <span className="text-2xl font-bold text-orange-400">{results.tuning} <span className="text-sm">Hz</span></span>
                    <span className="text-xs font-medium text-slate-400">Sintonía (Fb)</span>
                  </div>
                  <div className="flex flex-col gap-1 pt-4 border-t border-gray-800">
                    <span className="text-2xl font-bold text-emerald-400">{results.portLength} <span className="text-sm">cm</span></span>
                    <span className="text-xs font-medium text-slate-400">Longitud del Ducto</span>
                  </div>
                </>
              )}
            </div>

            <div className="mt-8 p-4 bg-primary/5 rounded-xl border border-primary/10">
              <p className="text-[10px] text-primary/70 font-medium leading-relaxed uppercase tracking-tight text-center">
                Nota: Fórmulas basadas en alineaciones de 4to orden Butterworth para ventiladas.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AcousticView;
