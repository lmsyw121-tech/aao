import React from 'react';
import { ShieldCheck, MapPin, Calendar, Clock, CheckCircle, AlertCircle, User } from 'lucide-react';
import { cn } from '../lib/utils';

const tasks = [
  { id: 'TSK-102', area: '二沉池区', task: '刮泥机链条润滑及运行检查', time: '09:00 - 10:00', worker: '李某', status: 'completed' },
  { id: 'TSK-103', area: '曝气池区', task: 'DO传感器标定及清理', time: '10:30 - 11:30', worker: '王某', status: 'pending' },
  { id: 'TSK-104', area: '中控室', task: 'SCADA系统备份与维护', time: '14:00 - 15:00', worker: '张某', status: 'in-progress' },
  { id: 'TSK-105', area: '变电所', task: '高压柜仪表读数记录', time: '15:00 - 16:00', worker: '陈某', status: 'pending' },
];

export function Inspection() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white uppercase tracking-wider">巡检管理</h1>
        <div className="bg-slate-800 p-2 px-4 rounded border border-slate-700 text-sm text-slate-300 flex items-center">
          <Calendar size={16} className="mr-2 text-blue-400" /> 2026年4月27日 星期一
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <InspectionStats icon={ShieldCheck} label="今日任务" value="12" color="blue" />
        <InspectionStats icon={CheckCircle} label="已完成" value="8" color="emerald" />
        <InspectionStats icon={AlertCircle} label="发现隐患" value="2" color="rose" />
        <InspectionStats icon={Clock} label="进行中" value="2" color="amber" />
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl">
        <div className="p-4 border-b border-slate-800 text-white font-medium">任务列表</div>
        <div className="divide-y divide-slate-800">
          {tasks.map((task) => (
            <div key={task.id} className="p-5 flex flex-wrap gap-4 items-center justify-between hover:bg-slate-800/20 transition-colors">
              <div className="flex items-start space-x-4">
                <div className={cn(
                  "p-3 rounded-lg",
                  task.status === 'completed' ? "bg-emerald-500/10 text-emerald-500" :
                  task.status === 'in-progress' ? "bg-blue-500/10 text-blue-500" :
                  "bg-slate-700/30 text-slate-500"
                )}>
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">{task.task}</h4>
                  <div className="flex flex-wrap gap-y-2 gap-x-4 text-xs text-slate-500">
                     <span className="flex items-center"><MapPin size={12} className="mr-1" /> {task.area}</span>
                     <span className="flex items-center"><Clock size={12} className="mr-1" /> {task.time}</span>
                     <span className="flex items-center"><User size={12} className="mr-1" /> 巡检员：{task.worker}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                 <span className={cn(
                   "text-xs px-3 py-1 rounded-full border",
                   task.status === 'completed' ? "border-emerald-500/30 text-emerald-500 bg-emerald-500/5" :
                   task.status === 'in-progress' ? "border-blue-500/30 text-blue-500 bg-blue-500/5" :
                   "border-slate-700 text-slate-500 bg-slate-800"
                 )}>
                   {task.status === 'completed' ? '已完成' : task.status === 'in-progress' ? '巡检中' : '待处理'}
                 </span>
                 <button className="text-sm text-blue-400 hover:text-blue-300 font-medium">任务详情</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InspectionStats({ icon: Icon, label, value, color }: any) {
  const colors: any = {
    blue: 'bg-blue-500/10 text-blue-500',
    emerald: 'bg-emerald-500/10 text-emerald-500',
    rose: 'bg-rose-500/10 text-rose-500',
    amber: 'bg-amber-500/10 text-amber-500',
  };
  return (
    <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex items-center space-x-4 shadow-sm">
      <div className={cn("p-3 rounded-lg", colors[color])}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-slate-500 text-xs uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-bold text-white font-mono">{value}</p>
      </div>
    </div>
  );
}
