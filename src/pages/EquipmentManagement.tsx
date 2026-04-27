import React from 'react';
import { Settings, Search, Filter, Plus, PenSquare, Trash2, Power } from 'lucide-react';
import { cn } from '../lib/utils';

const equipment = [
  { id: 'PMP-001', name: '进水提升泵 #1', type: '潜污泵', status: 'Running', health: 98, location: '进水泵房' },
  { id: 'PMP-002', name: '进水提升泵 #2', type: '潜污泵', status: 'Standby', health: 95, location: '进水泵房' },
  { id: 'BLW-001', name: '罗茨风机 #1', type: '鼓风机', status: 'Running', health: 88, location: '鼓风机房' },
  { id: 'BLW-002', name: '罗茨风机 #2', type: '鼓风机', status: 'Offline', health: 45, location: '鼓风机房' },
  { id: 'MIX-001', name: '潜水搅拌机 #1', type: '搅拌机', status: 'Running', health: 92, location: '厌氧池' },
  { id: 'MIX-002', name: '潜水搅拌机 #2', type: '搅拌机', status: 'Running', health: 90, location: '缺氧池' },
  { id: 'SCR-001', name: '周边传动刮泥机', type: '刮泥机', status: 'Running', health: 96, location: '二沉池' },
];

export function EquipmentManagement() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white uppercase tracking-wider">设备管理资产台账</h1>
        <div className="flex space-x-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm flex items-center">
            <Plus size={16} className="mr-2" /> 新增设备
          </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex flex-wrap gap-4 items-center justify-between">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input 
              type="text" 
              placeholder="搜索设备名称/ID..." 
              className="bg-slate-800 border-none rounded-lg pl-10 pr-4 py-2 text-sm text-white w-full focus:ring-1 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="flex space-x-2">
            <button className="bg-slate-800 p-2 rounded text-slate-400 hover:text-white border border-slate-700"><Filter size={18} /></button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-800/30 text-slate-400 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">设备编号</th>
                <th className="px-6 py-4 font-semibold">设备名称</th>
                <th className="px-6 py-4 font-semibold">类型</th>
                <th className="px-6 py-4 font-semibold">所在位置</th>
                <th className="px-6 py-4 font-semibold">运行状态</th>
                <th className="px-6 py-4 font-semibold">健康评分</th>
                <th className="px-6 py-4 font-semibold">操作</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-800">
              {equipment.map((eq) => (
                <tr key={eq.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-4 text-blue-400 font-mono font-medium">{eq.id}</td>
                  <td className="px-6 py-4 text-white font-medium">{eq.name}</td>
                  <td className="px-6 py-4 text-slate-400">{eq.type}</td>
                  <td className="px-6 py-4 text-slate-400">{eq.location}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-[10px] font-bold uppercase",
                      eq.status === 'Running' ? "bg-emerald-500/10 text-emerald-500" :
                      eq.status === 'Standby' ? "bg-amber-500/10 text-amber-500" :
                      "bg-rose-500/10 text-rose-500"
                    )}>
                      {eq.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden w-20">
                        <div 
                          className={cn(
                            "h-full rounded-full",
                            eq.health > 90 ? "bg-emerald-500" : 
                            eq.health > 70 ? "bg-amber-500" : "bg-rose-500"
                          )} 
                          style={{ width: `${eq.health}%` }} 
                        />
                      </div>
                      <span className="text-xs text-white">{eq.health}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-slate-800 text-blue-400 rounded hover:bg-slate-700"><PenSquare size={16} /></button>
                      <button className="p-2 bg-slate-800 text-rose-400 rounded hover:bg-slate-700"><Trash2 size={16} /></button>
                      <button className="p-2 bg-slate-800 text-emerald-400 rounded hover:bg-slate-700"><Power size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
