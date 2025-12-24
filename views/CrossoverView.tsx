
import React, { useState } from 'react';
import TopBar from '../components/TopBar';
import { calculateCrossover, calculateZobel, calculateLPad } from '../utils/math';

interface CrossoverViewProps {
  onBack: () => void;
}

const CrossoverView: React.FC<CrossoverViewProps> = ({ onBack }) => {
  const [freq, setFreq] = useState<string>('3000');
  const [rh, setRh] = useState<string>('4');
  const [rl, setRl] = useState<string>('4');
  const [ampPower, setAmpPower] = useState<string>('100');
  const [order, setOrder] = useState<1 | 2 | 4>(2);
  const [useZobel, setUseZobel] = useState(false);
  const [useLPad, setUseLPad] = useState(false);
  const [leMh, setLeMh] = useState<string>('0.5');
  const [attenDb, setAttenDb] = useState<string>('3');
  const [results, setResults] = useState<any>(null);

  const handleCalculate = () => {
    const f = parseFloat(freq);
    const h = parseFloat(rh);
    const l = parseFloat(rl);
    const p = parseFloat(ampPower) || 0;
    if (!isNaN(f) && !isNaN(h) && !isNaN(l)) {
      const cross = calculateCrossover(f, h, l, p, order);
      const zobel = useZobel ? calculateZobel(l, parseFloat(leMh), p) : null;
      const lpad = useLPad ? calculateLPad(h, parseFloat(attenDb), p) : null;
      setResults({ cross, zobel, lpad });
    }
  };

  const renderSchematic = () => {
    if (!results) return null;
    return (
      <div className="bg-surface-darker rounded-2xl p-6 border border-gray-800 mt-6 shadow-inner overflow-hidden">
        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-8 text-center">Esquema Eléctrico Sugerido</h4>
        <div className="flex flex-col gap-12 relative max-w-sm mx-auto">
          {/* Main Input Line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-700/50 -translate-x-4"></div>
          <div className="absolute left-0 top-0 w-8 h-px bg-gray-700/50 -translate-x-4"></div>
          <div className="absolute left-0 bottom-0 w-8 h-px bg-gray-700/50 -translate-x-4"></div>
          <span className="absolute -left-12 top-1/2 -translate-y-1/2 -rotate-90 text-[8px] font-bold text-slate-600 uppercase tracking-widest">Entrada Amp</span>

          {/* High Pass Section */}
          <div className="relative pl-6 py-4 border-l-2 border-primary/40 rounded-r-lg bg-primary/5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex flex-col items-center gap-1">
                <div className="w-8 h-px bg-primary/60"></div>
                <div className="flex flex-col items-center border-x-2 border-primary w-4 h-6 bg-surface-darker"></div>
                <div className="w-8 h-px bg-primary/60"></div>
                <span className="text-[9px] font-bold text-primary">C1</span>
              </div>
              {order >= 2 && (
                <div className="flex flex-col items-center gap-1">
                  <div className="w-6 h-6 border-2 border-primary/50 rounded-full flex items-center justify-center text-[10px] text-primary">
                    <span className="material-symbols-outlined text-sm">settings_backup_restore</span>
                  </div>
                  <span className="text-[9px] font-bold text-primary">L1</span>
                </div>
              )}
              {useLPad && (
                <div className="flex gap-2 border border-orange-500/30 p-2 rounded bg-black/20">
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-6 h-3 border border-orange-500/50 flex flex-col justify-center">
                      <div className="w-full h-px bg-orange-500/50 rotate-45"></div>
                    </div>
                    <span className="text-[8px] text-orange-400 font-bold">R1</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-6 h-3 border border-orange-500/50 flex flex-col justify-center">
                      <div className="w-full h-px bg-orange-500/50 rotate-45"></div>
                    </div>
                    <span className="text-[8px] text-orange-400 font-bold">R2</span>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2 ml-auto">
                <span className="material-symbols-outlined text-blue-400 text-xl">speaker</span>
                <span className="text-[10px] font-bold text-white tracking-widest uppercase">Hi</span>
              </div>
            </div>
          </div>

          {/* Low Pass Section */}
          <div className="relative pl-6 py-4 border-l-2 border-orange-500/40 rounded-r-lg bg-orange-500/5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex flex-col items-center gap-1">
                <div className="w-6 h-6 border-2 border-orange-500/50 rounded-full flex items-center justify-center text-orange-500">
                  <span className="material-symbols-outlined text-sm">settings_backup_restore</span>
                </div>
                <span className="text-[9px] font-bold text-orange-500">L2</span>
              </div>
              {order >= 2 && (
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-px bg-orange-500/60"></div>
                  <div className="flex flex-col items-center border-x-2 border-orange-500 w-4 h-6 bg-surface-darker"></div>
                  <div className="w-8 h-px bg-orange-500/60"></div>
                  <span className="text-[9px] font-bold text-orange-500">C2</span>
                </div>
              )}
              {useZobel && (
                <div className="flex gap-2 border border-emerald-500/30 p-2 rounded bg-black/20">
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-6 h-3 border border-emerald-500/50 flex flex-col justify-center">
                      <div className="w-full h-px bg-emerald-500/50 rotate-45"></div>
                    </div>
                    <span className="text-[8px] text-emerald-400 font-bold">Rz</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-6 h-3 border border-emerald-500/50 flex flex-col justify-center">
                      <div className="w-full h-px bg-emerald-500/50 rotate-45"></div>
                    </div>
                    <span className="text-[8px] text-emerald-400 font-bold">Cz</span>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2 ml-auto">
                <span className="material-symbols-outlined text-orange-400 text-xl">speaker_group</span>
                <span className="text-[10px] font-bold text-white tracking-widest uppercase">Lo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background-dark pb-32">
      <TopBar title="Crossover Pro" onBack={onBack} />
      <main className="max-w-lg mx-auto p-4 flex flex-col gap-6">
        
        {/* Fórmulas Aplicadas */}
        <div className="bg-surface-dark border border-gray-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-primary text-sm">function</span>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Fórmulas de Ingeniería</h4>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-black/30 rounded-lg p-2 border border-white/5 text-center">
              <code className="text-primary font-mono text-[10px] font-bold">C = 1 / (4πfR)</code>
            </div>
            <div className="bg-black/30 rounded-lg p-2 border border-white/5 text-center">
              <code className="text-primary font-mono text-[10px] font-bold">L = R / (πf)</code>
            </div>
            {useLPad && (
              <div className="col-span-2 bg-black/30 rounded-lg p-2 border border-white/5 text-center">
                <code className="text-orange-400 font-mono text-[10px] font-bold">R1 = Rs(1-10^(-dB/20))</code>
              </div>
            )}
          </div>
          <p className="text-[9px] text-slate-600 mt-2 text-center uppercase font-bold tracking-tighter italic">Cálculos basados en alineación Linkwitz-Riley</p>
        </div>

        <section className="bg-surface-darker rounded-xl border border-gray-800 overflow-hidden shadow-lg">
          <div className="bg-primary/5 px-4 py-3 border-b border-gray-800 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Configuración Base</span>
            <div className="flex gap-1">
              {[1, 2, 4].map(o => (
                <button 
                  key={o}
                  onClick={() => setOrder(o as any)}
                  className={`px-3 py-1 rounded text-[10px] font-bold transition-all ${order === o ? 'bg-primary text-white' : 'bg-gray-800 text-slate-500'}`}
                >
                  {o * 6}dB
                </button>
              ))}
            </div>
          </div>
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase ml-1 tracking-tighter">Cruce (Hz)</span>
                <input type="number" value={freq} onChange={(e) => setFreq(e.target.value)} className="w-full h-11 bg-surface-dark border-gray-700 rounded-lg text-white font-mono focus:ring-primary" />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase ml-1 tracking-tighter">Potencia (W RMS)</span>
                <input type="number" value={ampPower} onChange={(e) => setAmpPower(e.target.value)} className="w-full h-11 bg-surface-dark border-gray-700 rounded-lg text-white font-mono focus:ring-primary" />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase ml-1 tracking-tighter">Imp. Tweeter (Ω)</span>
                <input type="number" value={rh} onChange={(e) => setRh(e.target.value)} className="w-full h-11 bg-surface-dark border-gray-700 rounded-lg text-white font-mono focus:ring-primary" />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase ml-1 tracking-tighter">Imp. Woofer (Ω)</span>
                <input type="number" value={rl} onChange={(e) => setRl(e.target.value)} className="w-full h-11 bg-surface-dark border-gray-700 rounded-lg text-white font-mono focus:ring-primary" />
              </label>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setUseZobel(!useZobel)}
            className={`p-4 rounded-xl border flex flex-col gap-2 transition-all text-left group shadow-sm ${useZobel ? 'bg-emerald-500/10 border-emerald-500/50' : 'bg-surface-darker border-gray-800'}`}
          >
            <span className={`material-symbols-outlined transition-transform group-active:scale-90 ${useZobel ? 'text-emerald-400' : 'text-slate-500'}`}>auto_graph</span>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${useZobel ? 'text-white' : 'text-slate-500'}`}>Red Zobel</span>
          </button>
          <button 
            onClick={() => setUseLPad(!useLPad)}
            className={`p-4 rounded-xl border flex flex-col gap-2 transition-all text-left group shadow-sm ${useLPad ? 'bg-orange-500/10 border-orange-500/50' : 'bg-surface-darker border-gray-800'}`}
          >
            <span className={`material-symbols-outlined transition-transform group-active:scale-90 ${useLPad ? 'text-orange-400' : 'text-slate-500'}`}>linear_scale</span>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${useLPad ? 'text-white' : 'text-slate-500'}`}>Atenuador L-Pad</span>
          </button>
        </section>

        {useZobel && (
          <section className="bg-emerald-900/10 border border-emerald-900/30 rounded-xl p-4 animate-in slide-in-from-top-4 duration-300">
            <h4 className="text-[10px] font-bold text-emerald-500 uppercase mb-3 tracking-widest">Compensación de Impedancia</h4>
            <div className="grid grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="text-[9px] text-slate-500 uppercase ml-1 font-bold">Inductancia Le (mH)</span>
                <input type="number" value={leMh} onChange={(e) => setLeMh(e.target.value)} className="w-full h-10 bg-surface-dark border-emerald-800/30 rounded-lg text-white font-mono px-3" />
              </label>
            </div>
          </section>
        )}

        {useLPad && (
          <section className="bg-orange-900/10 border border-orange-900/30 rounded-xl p-4 animate-in slide-in-from-top-4 duration-300">
            <h4 className="text-[10px] font-bold text-orange-500 uppercase mb-3 tracking-widest">Atenuación de Tweeter</h4>
            <div className="grid grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="text-[9px] text-slate-500 uppercase ml-1 font-bold">Nivel a bajar (dB)</span>
                <input type="number" value={attenDb} onChange={(e) => setAttenDb(e.target.value)} className="w-full h-10 bg-surface-dark border-orange-800/30 rounded-lg text-white font-mono px-3" />
              </label>
            </div>
          </section>
        )}

        <button onClick={handleCalculate} className="w-full bg-primary h-14 rounded-xl text-white font-bold text-lg shadow-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">analytics</span>
          Generar Lista de Materiales
        </button>

        {results && (
          <div className="space-y-6 animate-in fade-in duration-500 pb-10">
            {/* Diagram */}
            {renderSchematic()}

            {/* Material List */}
            <div className="grid grid-cols-1 gap-4">
              {/* Tweeter Results */}
              <div className="bg-surface-dark border border-gray-800 rounded-2xl p-5 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h5 className="text-blue-400 text-[10px] font-bold uppercase tracking-widest">Componentes Tweeter ({order * 6}dB/oct)</h5>
                  <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">HI-PASS</span>
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                    <p className="text-[9px] text-slate-500 uppercase font-bold mb-1">Capacitor C1</p>
                    <p className="text-xl font-bold text-white">{results.cross.highPass.commCap} uF</p>
                    <div className="mt-1 flex items-center gap-1 text-emerald-400">
                      <span className="material-symbols-outlined text-[12px]">bolt</span>
                      <span className="text-[10px] font-bold">Mín: {results.cross.highPass.minVolts}V</span>
                    </div>
                  </div>
                  {order >= 2 && (
                    <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                      <p className="text-[9px] text-slate-500 uppercase font-bold mb-1">Inductor L1</p>
                      <p className="text-xl font-bold text-white">{results.cross.highPass.commCoil} mH</p>
                      <p className="text-[8px] text-slate-600 mt-1 uppercase">Núcleo de aire sug.</p>
                    </div>
                  )}
                </div>
                {results.lpad && (
                  <div className="mt-4 pt-4 border-t border-gray-800">
                    <p className="text-[9px] text-orange-400 uppercase font-bold mb-3 tracking-widest">Resistencias L-Pad</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-orange-500/5 rounded-xl border border-orange-500/10">
                        <span className="text-[8px] text-slate-500 uppercase block mb-1">R1 (Serie)</span>
                        <p className="text-lg font-bold text-white">{results.lpad.r1} Ω</p>
                        <p className="text-[10px] text-orange-300 font-bold mt-1">{results.lpad.p1}W Sug.</p>
                      </div>
                      <div className="p-3 bg-orange-500/5 rounded-xl border border-orange-500/10">
                        <span className="text-[8px] text-slate-500 uppercase block mb-1">R2 (Paralelo)</span>
                        <p className="text-lg font-bold text-white">{results.lpad.r2} Ω</p>
                        <p className="text-[10px] text-orange-300 font-bold mt-1">{results.lpad.p2}W Sug.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Woofer Results */}
              <div className="bg-surface-dark border border-gray-800 rounded-2xl p-5 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h5 className="text-orange-400 text-[10px] font-bold uppercase tracking-widest">Componentes Woofer ({order * 6}dB/oct)</h5>
                  <span className="text-[10px] bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded border border-orange-500/20">LOW-PASS</span>
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                    <p className="text-[9px] text-slate-500 uppercase font-bold mb-1">Inductor L2</p>
                    <p className="text-xl font-bold text-white">{results.cross.lowPass.commCoil} mH</p>
                    <p className="text-[8px] text-slate-600 mt-1 uppercase">Núcleo de ferrita sug.</p>
                  </div>
                  {order >= 2 && (
                    <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                      <p className="text-[9px] text-slate-500 uppercase font-bold mb-1">Capacitor C2</p>
                      <p className="text-xl font-bold text-white">{results.cross.lowPass.commCap} uF</p>
                      <div className="mt-1 flex items-center gap-1 text-emerald-400">
                        <span className="material-symbols-outlined text-[12px]">bolt</span>
                        <span className="text-[10px] font-bold">Mín: {results.cross.lowPass.minVolts}V</span>
                      </div>
                    </div>
                  )}
                </div>
                {results.zobel && (
                  <div className="mt-4 pt-4 border-t border-gray-800">
                    <p className="text-[9px] text-emerald-400 uppercase font-bold mb-3 tracking-widest">Compensación Zobel</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10">
                        <span className="text-[8px] text-slate-500 uppercase block mb-1">R. Zobel (Rz)</span>
                        <p className="text-lg font-bold text-white">{results.zobel.resistor} Ω</p>
                        <p className="text-[10px] text-emerald-300 font-bold mt-1">{results.zobel.minWatts}W Sug.</p>
                      </div>
                      <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10">
                        <span className="text-[8px] text-slate-500 uppercase block mb-1">C. Zobel (Cz)</span>
                        <p className="text-lg font-bold text-white">{results.zobel.commCap} uF</p>
                        <span className="text-[9px] text-slate-600 uppercase font-bold mt-1 block">Poliéster/Mylar</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary text-sm">info</span>
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Nota de Seguridad</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed italic">
                Asegúrese de que los capacitores tengan un voltaje de trabajo de al menos el doble del voltaje pico de salida para evitar explosiones por picos de transitorios. Use resistencias de óxido metálico o cerámica de alta potencia (min 10W-25W según cálculo).
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default CrossoverView;
