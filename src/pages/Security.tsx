import React from 'react';
import { Camera, Fullscreen, Video, Volume2, ShieldAlert } from 'lucide-react';
import { cn } from '../lib/utils';

const cameras = [
  { id: 'CAM-01', name: '总进水口', location: '进水渠', status: 'online' },
  { id: 'CAM-02', name: '粗格栅', location: '预处理区', status: 'online' },
  { id: 'CAM-03', name: '细格栅', location: '预处理区', status: 'online' },
  { id: 'CAM-04', name: '厌氧池', location: '生物处理区', status: 'online' },
  { id: 'CAM-05', name: '缺氧池', location: '生物处理区', status: 'online' },
  { id: 'CAM-06', name: '好氧池', location: '生物处理区', status: 'online' },
  { id: 'CAM-07', name: '二沉池 #1', location: '沉淀区', status: 'online' },
  { id: 'CAM-08', name: '二沉池 #2', location: '沉淀区', status: 'offline' },
  { id: 'CAM-09', name: '出水监测', location: '出水口', status: 'online' },
];

export function Security() {
  return (
    <div className="space-y-6 animate-in zoom-in-95 duration-500 h-full flex flex-col">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white uppercase tracking-wider">视频安防监控</h1>
        <div className="flex space-x-2">
          <div className="bg-rose-500/10 text-rose-500 border border-rose-500/30 px-3 py-1.5 rounded flex items-center text-sm animate-pulse">
            <ShieldAlert size={16} className="mr-2" /> 实时告警：0
          </div>
          <button className="bg-slate-800 p-2 px-4 rounded text-slate-300 border border-slate-700 text-sm">布局设置</button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cameras.map((cam) => (
          <div key={cam.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden group border-2 hover:border-blue-500/50 transition-all flex flex-col">
            <div className="relative aspect-video bg-black flex items-center justify-center">
              {cam.status === 'online' ? (
                <>
                  {/* Simulated Video Placeholder */}
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 opacity-50" />
                  <div className="absolute top-2 left-2 flex items-center bg-black/60 px-2 py-1 rounded text-[10px] text-white">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2 animate-ping" /> REC {new Date().toLocaleTimeString()}
                  </div>
                  <Video className="text-slate-700/50" size={64} />
                  <div className="absolute bottom-2 right-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 bg-black/60 rounded text-white hover:bg-blue-600"><Fullscreen size={14} /></button>
                    <button className="p-1.5 bg-black/60 rounded text-white hover:bg-blue-600"><Volume2 size={14} /></button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center space-y-2 opacity-50">
                  <ShieldAlert size={48} className="text-slate-700" />
                  <span className="text-slate-700 text-xs font-bold uppercase">Signal Lost</span>
                </div>
              )}
            </div>
            <div className="p-3 bg-slate-900 flex justify-between items-center text-sm">
              <div>
                <h4 className="text-white font-medium">{cam.name}</h4>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">{cam.location}</p>
              </div>
              <span className={cn(
                "w-2 h-2 rounded-full",
                cam.status === 'online' ? "bg-emerald-500" : "bg-rose-500"
              )} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
