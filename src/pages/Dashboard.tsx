import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2, 
  Clock,
  Waves,
  Zap,
  Droplets
} from 'lucide-react';
import { ProcessData } from '../hooks/useSimulation';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

interface DashboardProps {
  data: ProcessData;
}

export function Dashboard({ data }: DashboardProps) {
  const waterQualityData = [
    { name: 'COD', inlet: data.inlet.cod, outlet: data.outlet.cod, standard: 50 },
    { name: '氨氮', inlet: data.inlet.nh3n, outlet: data.outlet.nh3n, standard: 5 },
    { name: '总磷', inlet: data.inlet.tp, outlet: data.outlet.tp, standard: 0.5 },
    { name: '总氮', inlet: data.inlet.tn, outlet: data.outlet.tn, standard: 15 },
  ];

  const energyData = [
    { time: '00:00', value: 450 },
    { time: '04:00', value: 420 },
    { time: '08:00', value: 850 },
    { time: '12:00', value: 920 },
    { time: '16:00', value: 880 },
    { time: '20:00', value: 750 },
    { time: '23:59', value: 500 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white uppercase tracking-wider">系统驾驶舱</h1>
        <div className="text-slate-400 text-sm flex items-center bg-slate-800 p-2 rounded">
           <Clock size={16} className="mr-2" /> 最后更新：{new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="进水流量" 
          value={data.inlet.flow} 
          unit="m³/h" 
          change="+2.4%" 
          trend="up" 
          icon={Waves} 
          color="blue" 
        />
        <KPICard 
          title="处理负荷" 
          value="84.2" 
          unit="%" 
          change="-1.2%" 
          trend="down" 
          icon={Zap} 
          color="orange" 
        />
        <KPICard 
          title="出水合格率" 
          value="100" 
          unit="%" 
          change="0.0%" 
          trend="up" 
          icon={CheckCircle2} 
          color="emerald" 
        />
        <KPICard 
          title="当日能耗" 
          value="12,450" 
          unit="kWh" 
          change="+5.1%" 
          trend="up" 
          icon={Droplets} 
          color="cyan" 
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Water Quality Comparison */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-medium text-white mb-6">关键指标进出水对比 (mg/L)</h3>
          <div className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={waterQualityData}>
                 <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                 <XAxis dataKey="name" stroke="#94a3b8" />
                 <YAxis stroke="#94a3b8" />
                 <Tooltip 
                   contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', color: '#f1f5f9' }}
                   itemStyle={{ color: '#94a3b8' }}
                 />
                 <Bar dataKey="inlet" name="进水" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                 <Bar dataKey="outlet" name="出水" fill="#10b981" radius={[4, 4, 0, 0]} />
                 <Bar dataKey="standard" name="标准" fill="#64748b" radius={[4, 4, 0, 0]} />
               </BarChart>
             </ResponsiveContainer>
          </div>
        </div>

        {/* Status Breakdown */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-medium text-white mb-6">设备运行负荷</h3>
          <div className="h-[250px] flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={[
                     { name: '运行中', value: 85 },
                     { name: '待机', value: 10 },
                     { name: '维修', value: 5 },
                   ]}
                   cx="50%"
                   cy="50%"
                   innerRadius={60}
                   outerRadius={80}
                   paddingAngle={5}
                   dataKey="value"
                 >
                   <Cell fill="#10b981" />
                   <Cell fill="#f59e0b" />
                   <Cell fill="#ef4444" />
                 </Pie>
                 <Tooltip />
               </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="flex items-center text-slate-400"><div className="w-3 h-3 bg-emerald-500 rounded-full mr-2" /> 正常运行</span>
              <span className="text-white font-medium">85%</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="flex items-center text-slate-400"><div className="w-3 h-3 bg-amber-500 rounded-full mr-2" /> 待机状态</span>
              <span className="text-white font-medium">10%</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="flex items-center text-slate-400"><div className="w-3 h-3 bg-rose-500 rounded-full mr-2" /> 故障维修</span>
              <span className="text-white font-medium">5%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Energy Usage */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <h3 className="text-lg font-medium text-white mb-6">实时能耗趋势 (kWh)</h3>
        <div className="h-[300px]">
           <ResponsiveContainer width="100%" height="100%">
             <AreaChart data={energyData}>
               <defs>
                 <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                   <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                 </linearGradient>
               </defs>
               <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
               <XAxis dataKey="time" stroke="#94a3b8" />
               <YAxis stroke="#94a3b8" />
               <Tooltip />
               <Area type="monotone" dataKey="value" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorValue)" />
             </AreaChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function KPICard({ title, value, unit, change, trend, icon: Icon, color }: any) {
  const colors: any = {
    blue: 'text-blue-400 bg-blue-400/10',
    emerald: 'text-emerald-400 bg-emerald-400/10',
    orange: 'text-orange-400 bg-orange-400/10',
    cyan: 'text-cyan-400 bg-cyan-400/10',
  };

  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl relative overflow-hidden group hover:border-slate-700 transition-all">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-slate-500 text-sm mb-1">{title}</p>
          <h4 className="text-2xl font-bold text-white font-mono">{value} <span className="text-sm font-normal text-slate-500 uppercase">{unit}</span></h4>
        </div>
        <div className={cn("p-3 rounded-lg", colors[color])}>
          <Icon size={20} />
        </div>
      </div>
      <div className="mt-4 flex items-center">
        {trend === 'up' ? <TrendingUp size={14} className="text-emerald-500 mr-1" /> : <TrendingDown size={14} className="text-rose-500 mr-1" />}
        <span className={cn("text-xs font-medium", trend === 'up' ? 'text-emerald-500' : 'text-rose-500')}>{change}</span>
        <span className="text-slate-500 text-xs ml-2">较昨日同时段</span>
      </div>
    </div>
  );
}

import { cn } from '../lib/utils';
