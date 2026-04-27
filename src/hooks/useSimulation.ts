import { useState, useEffect } from 'react';

export interface ProcessData {
  anaerobic: {
    phosphorus: number; // mg/L
    anaerobicTime: number; // hours
  };
  anoxic: {
    nitrate: number; // mg/L
    denitrificationRate: number;
  };
  oxic: {
    do: number; // mg/L
    mlss: number; // mg/L
    ph: number;
    temp: number;
  };
  inlet: {
    flow: number; // m3/h
    cod: number;
    nh3n: number;
    tp: number;
    tn: number;
  };
  outlet: {
    cod: number;
    nh3n: number;
    tp: number;
    tn: number;
  };
}

export function useSimulation() {
  const [data, setData] = useState<ProcessData>({
    anaerobic: { phosphorus: 12.5, anaerobicTime: 1.5 },
    anoxic: { nitrate: 8.2, denitrificationRate: 0.85 },
    oxic: { do: 2.1, mlss: 3500, ph: 7.2, temp: 22.5 },
    inlet: { flow: 1200, cod: 350, nh3n: 35, tp: 6.5, tn: 45 },
    outlet: { cod: 30, nh3n: 1.2, tp: 0.3, tn: 12 },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        ...prev,
        anaerobic: {
          phosphorus: +(prev.anaerobic.phosphorus + (Math.random() - 0.5) * 0.2).toFixed(2),
          anaerobicTime: prev.anaerobic.anaerobicTime,
        },
        anoxic: {
          nitrate: +(prev.anoxic.nitrate + (Math.random() - 0.5) * 0.1).toFixed(2),
          denitrificationRate: +(0.8 + Math.random() * 0.1).toFixed(2),
        },
        oxic: {
          do: +(prev.oxic.do + (Math.random() - 0.5) * 0.1).toFixed(2),
          mlss: +(prev.oxic.mlss + (Math.random() - 0.5) * 10).toFixed(0),
          ph: +(7.0 + Math.random() * 0.4).toFixed(2),
          temp: +(22 + Math.random() * 1).toFixed(1),
        },
        inlet: {
          ...prev.inlet,
          flow: +(prev.inlet.flow + (Math.random() - 0.5) * 20).toFixed(0),
        },
        outlet: {
          cod: +(25 + Math.random() * 10).toFixed(1),
          nh3n: +(1.0 + Math.random() * 0.5).toFixed(2),
          tp: +(0.2 + Math.random() * 0.2).toFixed(2),
          tn: +(10 + Math.random() * 4).toFixed(1),
        }
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return data;
}
