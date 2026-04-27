import React, { useState } from 'react';
import { AAOProcess } from '../components/AAOProcess';
import { AAOProcess3D } from '../components/AAOProcess3D';
import { ProcessData } from '../hooks/useSimulation';
import { Microscope, FlaskConical, Thermometer, Wind, Box, Layout } from 'lucide-react';

interface ProcessMonitoringProps {
  data: ProcessData;
}

export function ProcessMonitoring({ data }: ProcessMonitoringProps) {
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('3d');

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-white uppercase tracking-wider">工艺流程监控</h1>
          <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
            <button 
              onClick={() => setViewMode('2d')}
              className={cn(
                "p-2 rounded-md transition-all flex items-center gap-2 text-xs font-bold",
                viewMode === '2d' ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
              )}
            >
              <Layout size={14} /> 2D 平面
            </button>
            <button 
              onClick={() => setViewMode('3d')}
              className={cn(
                "p-2 rounded-md transition-all flex items-center gap-2 text-xs font-bold",
                viewMode === '3d' ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
              )}
            >
              <Box size={14} /> 3D 孪生
            </button>
          </div>
        </div>
        <div className="flex space-x-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition-colors shadow-lg shadow-blue-900/20">开启动态仿真</button>
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded text-sm transition-colors border border-slate-700">工艺参数设置</button>
        </div>
      </div>

      <div className="transition-all duration-700 ease-in-out">
        {viewMode === '2d' ? <AAOProcess data={data} /> : <AAOProcess3D data={data} />}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <StatusCard title="实验室化验数据" icon={FlaskConical} items={[
          { label: 'MLSS', value: '3450 mg/L', status: 'normal' },
          { label: 'SV30', value: '25%', status: 'normal' },
          { label: 'SVI', value: '72 mL/g', status: 'normal' },
        ]} />
        <StatusCard title="鼓风曝气系统" icon={Wind} items={[
          { label: '风机 #1', value: '运行中', status: 'success' },
          { label: '风机 #2', value: '待机', status: 'warning' },
          { label: '总风量', value: '8500 m³/h', status: 'normal' },
        ]} />
        <StatusCard title="二沉池状态" icon={Microscope} items={[
          { label: '刮泥机 #1', value: '运行中', status: 'success' },
          { label: '污泥层高度', value: '1.2 m', status: 'normal' },
          { label: '出水浊度', value: '2.4 NTU', status: 'success' },
        ]} />
        <StatusCard title="环境参数" icon={Thermometer} items={[
          { label: '环境温度', value: '18 ℃', status: 'normal' },
          { label: '大气压', value: '101.2 kPa', status: 'normal' },
          { label: '湿度', value: '65%', status: 'normal' },
        ]} />
      </div>
    </div>
  );
}

function StatusCard({ title, icon: Icon, items }: any) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:bg-slate-800/50 transition-colors">
      <div className="flex items-center space-x-3 mb-4">
        <div className="p-2 bg-blue-500/10 rounded text-blue-400">
          <Icon size={18} />
        </div>
        <h3 className="text-white font-medium text-sm">{title}</h3>
      </div>
      <div className="space-y-3">
        {items.map((item: any, i: number) => (
          <div key={i} className="flex justify-between items-center">
            <span className="text-xs text-slate-500">{item.label}</span>
            <span className={cn(
               "text-xs font-mono font-medium",
               item.status === 'success' ? 'text-emerald-500' : 
               item.status === 'warning' ? 'text-amber-500' :
               item.status === 'error' ? 'text-rose-500' : 'text-white'
            )}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

import { cn } from '../lib/utils';
