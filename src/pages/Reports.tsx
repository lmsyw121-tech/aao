import React from 'react';
import { FileText, Download, Share2, Filter, Printer } from 'lucide-react';

const reports = [
  { id: 'RPT-0426', name: '全厂日运行报表', date: '2026-04-26', type: '日报', author: '系统自动', size: '2.4 MB' },
  { id: 'RPT-0425', name: '全厂日运行报表', date: '2026-04-25', type: '日报', author: '系统自动', size: '2.3 MB' },
  { id: 'RPT-0424', name: '本周能耗分析报表', date: '2026-04-24', type: '周报', author: '张工', size: '5.1 MB' },
  { id: 'RPT-0423', name: '进水超标预警统计表', date: '2026-04-23', type: '专项', author: '系统自动', size: '1.2 MB' },
  { id: 'RPT-0422', name: '工艺调优参数记录表', date: '2026-04-22', type: '记录', author: '王主管', size: '0.8 MB' },
];

export function Reports() {
  return (
    <div className="space-y-6 animate-in hover:fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white uppercase tracking-wider">报表系统</h1>
        <div className="flex space-x-2">
          <button className="bg-slate-800 p-2 rounded text-slate-400 border border-slate-700"><Filter size={18} /></button>
          <button className="bg-slate-800 p-2 rounded text-slate-400 border border-slate-700"><Printer size={18} /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ReportSummary title="累计处理量" value="1,245.8" unit="万吨" color="blue" />
        <ReportSummary title="标准达标率" value="99.8" unit="%" color="emerald" />
        <ReportSummary title="吨水能耗" value="0.28" unit="kWh/m³" color="amber" />
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 bg-slate-800/30 flex justify-between items-center">
          <h3 className="text-white font-medium">历史报表列表</h3>
          <div className="text-xs text-slate-500">共计 {reports.length} 份报表</div>
        </div>
        <div className="divide-y divide-slate-800">
          {reports.map((rpt) => (
            <div key={rpt.id} className="p-4 flex items-center justify-between hover:bg-slate-800/30 transition-colors group">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-red-500/10 rounded text-red-500">
                  <FileText size={20} />
                </div>
                <div>
                  <h4 className="text-white font-medium font-sans">{rpt.name}</h4>
                  <div className="flex space-x-3 text-xs text-slate-500">
                    <span>{rpt.date}</span>
                    <span>•</span>
                    <span className="text-blue-400">{rpt.type}</span>
                    <span>•</span>
                    <span>{rpt.author} 生成</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-600 mr-4">{rpt.size}</span>
                <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"><Download size={18} /></button>
                <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"><Share2 size={18} /></button>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 bg-slate-800/10 text-center">
          <button className="text-sm text-blue-400 hover:text-blue-300 font-medium">查看更多历史报表</button>
        </div>
      </div>
    </div>
  );
}

function ReportSummary({ title, value, unit, color }: any) {
  const colors: any = {
    blue: 'border-l-blue-500',
    emerald: 'border-l-emerald-500',
    amber: 'border-l-amber-500',
  };
  return (
    <div className={cn("bg-slate-900 border border-slate-800 border-l-4 p-5 rounded-r-xl", colors[color])}>
      <p className="text-xs text-slate-500 mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-white font-mono">{value} <span className="text-sm font-normal text-slate-500">{unit}</span></h3>
    </div>
  );
}

import { cn } from '../lib/utils';
