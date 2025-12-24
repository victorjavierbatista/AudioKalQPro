
import React from 'react';
import { Formula } from './types';

export const FORMULAS: Formula[] = [
  {
    id: 'ohm',
    name: 'Ley de Ohm (Voltaje)',
    category: 'Básico',
    description: 'Calcula el voltaje necesario para mover una corriente a través de una resistencia.',
    equation: 'V = I × R',
    icon: 'electric_bolt',
    color: 'text-primary'
  },
  {
    id: 'power',
    name: 'Ley de Watt (Potencia)',
    category: 'Básico',
    description: 'Calcula la potencia eléctrica consumida o entregada.',
    equation: 'P = V × I',
    icon: 'bolt',
    color: 'text-yellow-500'
  },
  {
    id: 'trans_rel',
    name: 'Relación de Transformación',
    category: 'Fuentes',
    description: 'Relación entre voltajes y número de vueltas en un transformador.',
    equation: 'Vp / Vs = Np / Ns = Is / Ip',
    icon: 'transformer',
    color: 'text-indigo-400'
  },
  {
    id: 'ripple_cap',
    name: 'Filtro de Fuente (Ripple)',
    category: 'Fuentes',
    description: 'Capacidad necesaria para filtrar el rizado de una fuente rectificada.',
    equation: 'C = I / (2 × f × Vripple)',
    icon: 'battery_full',
    color: 'text-emerald-400'
  },
  {
    id: 'rect_peak',
    name: 'Voltaje Pico Rectificado',
    category: 'Fuentes',
    description: 'Voltaje DC obtenido tras la rectificación de onda completa.',
    equation: 'Vdc = (Vrms × √2) - 1.4V',
    icon: 'settings_input_component',
    color: 'text-rose-400'
  },
  {
    id: 'zobel_imp',
    name: 'Red Zobel (Compensación)',
    category: 'Parlantes',
    description: 'Estabiliza la impedancia del parlante en altas frecuencias.',
    equation: 'Rz = 1.25 × Re, Cz = Le / Rz²',
    icon: 'auto_graph',
    color: 'text-blue-400'
  },
  {
    id: 'lpad_att',
    name: 'Atenuador L-Pad',
    category: 'Crossovers',
    description: 'Reduce la sensibilidad del tweeter manteniendo la impedancia constante.',
    equation: 'R1 = Rs(1-10^-dB/20), R2 = Rs/(10^dB/20 - 1)',
    icon: 'linear_scale',
    color: 'text-orange-400'
  },
  {
    id: 'wavelength',
    name: 'Longitud de Onda',
    category: 'Acústica',
    description: 'Distancia física que ocupa una frecuencia en el aire.',
    equation: 'λ = v / f',
    icon: 'waves',
    color: 'text-cyan-500'
  },
  {
    id: 'box_vol',
    name: 'Volumen de Caja Sellada',
    category: 'Cajas',
    description: 'Volumen óptimo para una respuesta plana.',
    equation: 'Vb = Vas / ((Qtc/Qts)² - 1)',
    icon: 'inventory_2',
    color: 'text-blue-400'
  },
  {
    id: 'port_tune',
    name: 'Sintonía de Puerto (Fb)',
    category: 'Cajas',
    description: 'Frecuencia a la que resuena el aire dentro del puerto.',
    equation: 'Lv = (23562.5*D² / Vb*Fb²) - k*D',
    icon: 'pipe',
    color: 'text-rose-400'
  }
];
