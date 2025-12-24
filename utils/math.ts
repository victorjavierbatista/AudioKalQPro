
/**
 * Audio calculation utilities
 */

export const calculatePower = (voltage: number, impedance: number) => {
  if (impedance <= 0) return 0;
  return (voltage * voltage) / impedance;
};

export const calculateVoltageFromPower = (power: number, impedance: number) => {
  return Math.sqrt(power * impedance);
};

export const rmsToPeak = (rms: number) => rms * Math.sqrt(2);
export const peakToRms = (peak: number) => peak / Math.sqrt(2);

const COMMERCIAL_CAPS = [1.0, 1.5, 2.2, 3.3, 4.7, 5.6, 6.8, 8.2, 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82, 100];
const COMMERCIAL_COILS = [0.1, 0.15, 0.18, 0.22, 0.27, 0.33, 0.39, 0.47, 0.56, 0.68, 0.82, 1.0, 1.2, 1.5, 1.8, 2.0, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2, 10];

const findNearest = (val: number, list: number[]) => {
  return list.reduce((prev, curr) => Math.abs(curr - val) < Math.abs(prev - val) ? curr : prev);
};

export const calculateCrossover = (freq: number, rh: number, rl: number, ampPower: number = 0, order: 1 | 2 | 4 = 2) => {
  let chTeorico = 0, lhTeorico = 0, clTeorico = 0, llTeorico = 0;
  
  if (order === 1) {
    chTeorico = 1 / (2 * Math.PI * freq * rh);
    lhTeorico = rl / (2 * Math.PI * freq);
  } else if (order === 2) {
    chTeorico = 1 / (4 * Math.PI * freq * rh);
    lhTeorico = rh / (Math.PI * freq);
    clTeorico = 1 / (Math.PI * freq * rl);
    llTeorico = rl / (4 * Math.PI * freq);
  } else if (order === 4) {
    chTeorico = 1 / (Math.sqrt(2) * 4 * Math.PI * freq * rh);
    lhTeorico = (Math.sqrt(2) * rh) / (Math.PI * freq);
    clTeorico = 1 / (Math.PI * freq * rl);
    llTeorico = rl / (4 * Math.PI * freq);
  }

  const vrms = Math.sqrt(ampPower * rh);
  const vPeak = vrms * 1.414;
  const minVolts = Math.ceil((vPeak * 2.5) / 50) * 50; 

  return {
    highPass: {
      capacitor: (chTeorico * 1000000).toFixed(2),
      inductor: (lhTeorico * 1000).toFixed(2),
      commCap: findNearest(chTeorico * 1000000, COMMERCIAL_CAPS),
      commCoil: findNearest(lhTeorico * 1000, COMMERCIAL_COILS),
      minVolts: Math.max(100, minVolts)
    },
    lowPass: {
      capacitor: (clTeorico * 1000000).toFixed(2),
      inductor: (llTeorico * 1000).toFixed(2),
      commCap: findNearest(clTeorico * 1000000, COMMERCIAL_CAPS),
      commCoil: findNearest(llTeorico * 1000, COMMERCIAL_COILS),
      minVolts: Math.max(100, minVolts)
    }
  };
};

export const calculateZobel = (re: number, leMh: number, ampPower: number = 0) => {
  const rz = re * 1.25;
  const cz = (leMh / 1000) / (rz * rz);
  const pSug = ampPower * 0.15;
  return {
    resistor: rz.toFixed(2),
    capacitor: (cz * 1000000).toFixed(2),
    commCap: findNearest(cz * 1000000, COMMERCIAL_CAPS),
    minWatts: Math.max(10, Math.ceil(pSug / 5) * 5)
  };
};

export const calculateLPad = (rs: number, attenDb: number, ampPower: number = 0) => {
  const ratio = Math.pow(10, attenDb / 20);
  const r1 = rs * (ratio - 1) / ratio;
  const r2 = rs / (ratio - 1);
  const attenPowerRatio = 1 - Math.pow(10, -attenDb / 10);
  const p1 = ampPower * attenPowerRatio;
  const p2 = (ampPower - p1) * 0.5;
  return {
    r1: r1.toFixed(2), r2: r2.toFixed(2),
    p1: Math.max(10, Math.ceil(p1 / 5) * 5),
    p2: Math.max(5, Math.ceil(p2 / 5) * 5)
  };
};

export const calculatePowerSupply = (vSec: number, iSec: number, ripplePerc: number, freq: number = 60) => {
  // Rectificación de onda completa
  const vPeak = vSec * Math.sqrt(2) - 1.4; 
  // vRipple es el voltaje pico a pico permitido
  const vRipple = (ripplePerc / 100) * vPeak;
  // C = I / (2 * f * Vripple) -> Onda completa
  const cFarad = iSec / (2 * freq * vRipple);
  
  // Cálculo de AWG para transformador (basado en densidad de corriente de ~4A/mm2)
  const awgData = [
    { g: "10", i: 30 }, { g: "12", i: 20 }, { g: "14", i: 15 },
    { g: "16", i: 10 }, { g: "18", i: 6 }, { g: "20", i: 4 },
    { g: "22", i: 2.5 }, { g: "24", i: 1.5 }, { g: "26", i: 0.9 }
  ];
  let bestAwg = "30";
  for (const wire of awgData) {
    if (wire.i >= iSec) bestAwg = wire.g;
  }

  return {
    vPeak: vPeak.toFixed(2),
    vRipple: vRipple.toFixed(2),
    capacitance: (cFarad * 1000000).toFixed(0),
    va: (vSec * iSec).toFixed(1),
    awg: bestAwg
  };
};

export const getCableGauge = (current: number, lengthMeters: number, maxDropPercent: number) => {
  const awgData = [
    { gauge: "4/0", res: 0.000161, amp: 380 },
    { gauge: "3/0", res: 0.000203, amp: 328 },
    { gauge: "2/0", res: 0.000256, amp: 283 },
    { gauge: "1/0", res: 0.000322, amp: 245 },
    { gauge: "2", res: 0.000512, amp: 181 },
    { gauge: "4", res: 0.000815, amp: 135 },
    { gauge: "8", res: 0.002061, amp: 73 },
    { gauge: "10", res: 0.003277, amp: 55 },
    { gauge: "12", res: 0.005211, amp: 41 },
    { gauge: "14", res: 0.008285, amp: 32 },
  ];
  const targetVoltage = 14.4;
  const maxVoltageDrop = (maxDropPercent / 100) * targetVoltage;
  
  let best = null;
  // Buscamos desde el más delgado al más grueso
  for (const wire of [...awgData].reverse()) {
    const voltageDrop = current * wire.res * lengthMeters;
    if (voltageDrop <= maxVoltageDrop && wire.amp >= current) {
      best = wire;
      break;
    }
  }
  
  if (!best) {
    const wire = awgData[0]; // El más grueso disponible
    const actualDrop = current * wire.res * lengthMeters;
    return {
      gauge: wire.gauge,
      drop: actualDrop.toFixed(2),
      dropPerc: ((actualDrop / targetVoltage) * 100).toFixed(1),
      warning: "REQUERIMIENTO EXTREMO: Ni siquiera un calibre 4/0 cumple los requisitos. Use múltiples cables en paralelo."
    };
  }

  const actualDrop = current * best.res * lengthMeters;
  return {
    gauge: best.gauge,
    drop: actualDrop.toFixed(2),
    dropPerc: ((actualDrop / targetVoltage) * 100).toFixed(1)
  };
};

export const calculateEnclosure = (fs: number, qts: number, vas: number, type: 'sealed' | 'ported', fb?: number) => {
  if (type === 'sealed') {
    const qtc = 0.707;
    const vb = vas / (Math.pow(qtc / qts, 2) - 1);
    return { volume: vb.toFixed(2), f3: Math.round(fs * (qtc / qts)), qtc: qtc.toFixed(3) };
  } else {
    const targetVb = vas * 20 * Math.pow(qts, 3.3);
    return { volume: targetVb.toFixed(2), f3: Math.round(fs * Math.pow(vas / targetVb, 0.44)), tuning: fb || Math.round(fs * 1.1) };
  }
};

export const calculatePortLength = (vbLiters: number, fbHz: number, portDiamCm: number) => {
  const vbCuIn = vbLiters * 61.0237;
  const radius = (portDiamCm / 2.54) / 2;
  const area = Math.PI * Math.pow(radius, 2);
  const lengthInches = (1.463 * Math.pow(10, 7) * area) / (Math.pow(fbHz, 2) * vbCuIn) - (1.463 * radius);
  return (lengthInches * 2.54).toFixed(2);
};
