
import React, { useState, useEffect } from 'react';
import TopBar from '../components/TopBar';
import { getCableGauge } from '../utils/math';

interface CableGaugeViewProps { onBack: () => void; }

const CableGaugeView: React.FC<CableGaugeViewProps> = ({ onBack }) => {
  const [current, setCurrent] = useState<string>('30');
  const [length, setLength] = useState<string>('5');
  const [drop, setDrop] = useState<number>(3);
  const [result, setResult] = useState<any>(null);

  const handleCalculate = () => {
    const i = parseFloat(current);
    const l = parseFloat(length);
    if (!isNaN(i) && !isNaN(l)) setResult(getCableGauge(i, l, drop));
  };

  useEffect(() => { handleCalculate(); }, [drop]);

  return (
    <div className="min-h-screen bg-background-dark pb-32">
      <TopBar title="Calibre de Cable" onBack={onBack} />
      <main className="max-w-lg mx-auto p-4 flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col bg-surface-darker p-4 rounded-xl border border-gray-800">
            <span className="text-xs text-slate-500 mb-1">Corriente (A)</span>
            <input type="number" value={current} onChange={(e) => setCurrent(e.target.value)} className="bg-transparent text-white font-bold p-0 border-none focus:ring-0" />
          </label>
          <label className="flex flex-col bg-surface-darker p-4 rounded-xl border border-gray-800">
            <span className="text-xs text-slate-500 mb-1">Longitud (m)</span>
            <input type="number" value={length} onChange={(e) => setLength(e.target.value)} className="bg-transparent text-white font-bold p-0 border-none focus:ring-0" />
          </label>
        </div>
        <button onClick={handleCalculate} className="w-full bg-primary h-14 rounded-xl font-bold">Calcular Calibre</button>

        {result && (
          <div className={`p-8 rounded-xl border text-center relative overflow-hidden transition-all ${result.warning ? 'bg-rose-900/20 border-rose-500/30' : 'bg-primary/10 border-primary/20'}`}>
            <h3 className={`text-5xl font-bold mb-2 ${result.warning ? 'text-rose-400' : 'text-white'}`}>{result.gauge} AWG</h3>
            <p className="text-slate-400 text-xs">Caída: {result.dropPerc}% ({result.drop}V)</p>
            {result.warning && (
              <div className="mt-4 p-3 bg-rose-500/20 rounded-lg text-[10px] text-rose-200 font-bold uppercase tracking-tight leading-normal">
                {result.warning}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default CableGaugeView;
