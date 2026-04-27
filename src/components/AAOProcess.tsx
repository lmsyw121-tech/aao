import React from 'react';
import { motion } from 'motion/react';
import { Droplet, Thermometer, Wind, Beaker, ArrowRight } from 'lucide-react';
import { ProcessData } from '../hooks/useSimulation';

interface AAOProcessProps {
  data: ProcessData;
}

export function AAOProcess({ data }: AAOProcessProps) {
  return (
    <div className="relative w-full h-[600px] bg-slate-900 rounded-xl border border-slate-800 overflow-hidden p-8 font-sans text-slate-300">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

      {/* Header Info */}
      <div className="flex justify-between items-start mb-12">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center">
            <Droplet className="mr-2 text-blue-500" /> AAO 工艺流程数字孪生
          </h2>
          <p className="text-slate-500 text-sm">实时监测及动态模拟</p>
        </div>
        <div className="flex space-x-4">
          <div className="bg-slate-800/50 p-2 px-4 rounded border border-slate-700">
            <p className="text-xs text-slate-500">进水流量</p>
            <p className="text-xl font-mono text-blue-400 font-bold">{data.inlet.flow} <span className="text-sm font-normal">m³/h</span></p>
          </div>
          <div className="bg-slate-800/50 p-2 px-4 rounded border border-slate-700">
            <p className="text-xs text-slate-500">好氧池温度</p>
            <p className="text-xl font-mono text-orange-400 font-bold">{data.oxic.temp} <span className="text-sm font-normal">℃</span></p>
          </div>
        </div>
      </div>

      {/* Process Flow Diagram */}
      <div className="relative h-64 flex items-center justify-between px-10">
        
        {/* Connection Lines (Animated) */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-800 -translate-y-1/2 -z-10" />
        
        {/* AAO Tanks */}
        <ProcessTank 
          title="厌氧池" 
          subtitle="Anaerobic" 
          metrics={[
            { label: '磷释放', value: data.anaerobic.phosphorus, unit: 'mg/L' },
            { label: '停留时间', value: data.anaerobic.anaerobicTime, unit: 'h' }
          ]}
          color="bg-purple-600"
          active={true}
        />

        <div className="flex flex-col items-center">
          <motion.div animate={{ x: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <ArrowRight className="text-slate-600" />
          </motion.div>
        </div>

        <ProcessTank 
          title="缺氧池" 
          subtitle="Anoxic" 
          metrics={[
            { label: '硝酸盐', value: data.anoxic.nitrate, unit: 'mg/L' },
            { label: '反硝化率', value: data.anoxic.denitrificationRate, unit: '' }
          ]}
          color="bg-blue-600"
          active={true}
        />

        <div className="flex flex-col items-center">
          <motion.div animate={{ x: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}>
            <ArrowRight className="text-slate-600" />
          </motion.div>
        </div>

        <ProcessTank 
          title="好氧池" 
          subtitle="Oxic" 
          metrics={[
            { label: 'DO', value: data.oxic.do, unit: 'mg/L' },
            { label: 'MLSS', value: data.oxic.mlss, unit: 'mg/L' }
          ]}
          color="bg-cyan-500"
          active={true}
          isOxic={true}
        />

        <div className="flex flex-col items-center">
          <motion.div animate={{ x: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 1 }}>
            <ArrowRight className="text-slate-600" />
          </motion.div>
        </div>

        <ProcessTank 
          title="二沉池" 
          subtitle="Secondary Clarifier" 
          metrics={[
            { label: '出水COD', value: data.outlet.cod, unit: 'mg/L' },
            { label: '出水TP', value: data.outlet.tp, unit: 'mg/L' }
          ]}
          color="bg-blue-400"
          active={true}
        />
      </div>

      {/* Internal Recycle (Nitrate Recycle) */}
      <div className="mt-12 flex justify-center">
        <div className="relative w-[500px] h-20 border-b-2 border-l-2 border-r-2 border-slate-700/50 rounded-b-3xl">
          <div className="absolute top-0 right-0 -translate-y-1/2 flex items-center text-xs text-blue-400">
            <div className="mr-2">内回流 (硝化液回流)</div>
            <ArrowRight size={14} />
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-8">
            <span className="text-[10px] text-slate-500 font-mono">FLOW: 3600 m³/h</span>
            <span className="text-[10px] text-slate-500 font-mono">PUMP: #4 ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Sludge Recycle */}
      <div className="mt-4 flex justify-center">
        <div className="relative w-[700px] h-32 border-b-2 border-l-2 border-r-2 border-slate-700/30 rounded-b-[4rem]">
          <div className="absolute top-0 right-0 -translate-y-1/2 flex items-center text-xs text-purple-400">
            <div className="mr-2">外回流 (污泥回流)</div>
            <ArrowRight size={14} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProcessTank({ title, subtitle, metrics, color, active, isOxic }: any) {
  return (
    <div className="relative flex flex-col items-center group">
      <div className={cn(
        "w-36 h-48 rounded-t-lg border-2 border-slate-700 relative overflow-hidden transition-all duration-500",
        active ? "bg-slate-800/80" : "bg-slate-900"
      )}>
        {/* Liquid level */}
        <motion.div 
          initial={{ height: '70%' }}
          animate={{ height: ['68%', '72%', '70%'] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className={cn("absolute bottom-0 left-0 right-0 opacity-40", color)}
        />

        {/* Bubbles for Oxic */}
        {isOxic && (
          <div className="absolute inset-0">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: 200, x: Math.random() * 100, opacity: 0 }}
                animate={{ y: -50, opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 2 + Math.random() * 2, delay: Math.random() * 2 }}
                className="absolute w-2 h-2 bg-white rounded-full blur-[1px]"
              />
            ))}
          </div>
        )}

        <div className="absolute inset-0 flex flex-col items-center justify-center p-2 z-10">
          <span className="text-xs font-bold text-white mb-1">{title}</span>
          <span className="text-[10px] text-slate-500 mb-2 uppercase tracking-wider">{subtitle}</span>
          
          <div className="space-y-1 w-full">
            {metrics.map((m: any, i: number) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-[10px] text-slate-400 leading-none">{m.label}</span>
                <span className="text-sm font-mono text-white font-bold">{m.value} <span className="text-[10px] font-normal text-slate-500">{m.unit}</span></span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Tank Feet */}
      <div className="flex justify-between w-full px-4">
        <div className="w-1 h-3 bg-slate-700" />
        <div className="w-1 h-3 bg-slate-700" />
      </div>
    </div>
  );
}

import { cn } from '../lib/utils';
