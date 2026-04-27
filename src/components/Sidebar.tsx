import React from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  Settings, 
  FileText, 
  BarChart3, 
  ShieldCheck, 
  Video,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const menuItems = [
  { id: 'cockpit', name: '驾驶舱', icon: LayoutDashboard },
  { id: 'process', name: '工艺监控', icon: Activity },
  { id: 'equipment', name: '设备管理', icon: Settings },
  { id: 'reports', name: '报表系统', icon: FileText },
  { id: 'analysis', name: '数据分析', icon: BarChart3 },
  { id: 'inspection', name: '巡检管理', icon: ShieldCheck },
  { id: 'security', name: '视频安防', icon: Video },
];

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={cn(
      "h-screen bg-[#0f172a] text-slate-300 border-r border-slate-800 transition-all duration-300 flex flex-col",
      isCollapsed ? "w-16" : "w-64"
    )}>
      <div className="p-4 flex items-center justify-between border-bottom border-slate-800">
        {!isCollapsed && <span className="font-bold text-xl text-blue-400 truncate">污水处理孪生系统</span>}
        <button onClick={() => setIsCollapsed(!isCollapsed)} className="p-1 hover:bg-slate-800 rounded">
          {isCollapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      <nav className="flex-1 mt-4 px-2 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center p-3 rounded-lg transition-colors group relative",
              activeTab === item.id 
                ? "bg-blue-600/20 text-blue-400" 
                : "hover:bg-slate-800 hover:text-white"
            )}
          >
            <item.icon size={20} className={cn(
              "transition-colors",
              activeTab === item.id ? "text-blue-400" : "text-slate-400 group-hover:text-white"
            )} />
            {!isCollapsed && (
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="ml-3 font-medium"
              >
                {item.name}
              </motion.span>
            )}
            {activeTab === item.id && (
              <motion.div 
                layoutId="active-pill"
                className="absolute right-0 w-1 h-8 bg-blue-500 rounded-l-full"
              />
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">管理员</div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white truncate">系统管理员</span>
              <span className="text-xs text-slate-500 truncate">在线中</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
