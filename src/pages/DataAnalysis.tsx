import React, { useState } from 'react';
import { BarChart3, Brain, Sparkles, TrendingUp, Filter, Calendar } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ComposedChart, Bar, Line
} from 'recharts';
import { cn } from '../lib/utils';
import { GoogleGenAI } from "@google/genai";

const sampleData = [
  { time: '04-20', cod: 320, flow: 1100, electricity: 850 },
  { time: '04-21', cod: 340, flow: 1250, electricity: 920 },
  { time: '04-22', cod: 280, flow: 1180, electricity: 880 },
  { time: '04-23', cod: 310, flow: 1300, electricity: 980 },
  { time: '04-24', cod: 360, flow: 1400, electricity: 1050 },
  { time: '04-25', cod: 350, flow: 1350, electricity: 1020 },
  { time: '04-26', cod: 330, flow: 1200, electricity: 950 },
];

export function DataAnalysis() {
  const [insight, setInsight] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const generateInsight = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "根据近一周的数据：COD波动在280-360之间，流量波动在1100-1400之间，电耗随流量正相关。请给出简单的分析报告和工艺优化建议（50字以内）。",
        config: {
          systemInstruction: "你是一个专业的污水处理工艺工程师，擅长通过数字化数据分析工艺瓶颈和给出优化建议。",
        },
      });
      setInsight(response.text || "暂无AI洞察建议。");
    } catch (e) {
      setInsight("无法连接AI服务，请检查网络或密钥配置。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white uppercase tracking-wider">数据挖掘与智能分析</h1>
        <div className="flex space-x-2">
          <button className="bg-slate-800 p-2 rounded text-slate-400 border border-slate-700"><Calendar size={18} /></button>
          <button className="bg-slate-800 p-2 rounded text-slate-400 border border-slate-700"><Filter size={18} /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium text-white">进水COD与流量相关性分析</h3>
            <div className="flex space-x-4 text-xs">
              <span className="flex items-center text-blue-400"><div className="w-2 h-2 bg-blue-400 rounded-full mr-1" /> 流量</span>
              <span className="flex items-center text-emerald-400"><div className="w-2 h-2 bg-emerald-400 rounded-full mr-1" /> COD</span>
            </div>
          </div>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={sampleData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis yAxisId="left" stroke="#94a3b8" />
                <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }} />
                <Bar yAxisId="left" dataKey="flow" fill="#3b82f6" opacity={0.3} radius={[4, 4, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="cod" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: "#10b981" }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight Sidebar */}
        <div className="bg-blue-900/10 border border-blue-500/20 rounded-xl p-6 flex flex-col">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
              <Brain size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">AI 智能辅助洞察</h3>
              <p className="text-xs text-blue-400/60 leading-none mt-1">基于 Gemini 模型实时分析</p>
            </div>
          </div>

          <div className="flex-1 bg-slate-900/50 rounded-lg border border-slate-800 p-4 mb-6">
            {loading ? (
              <div className="h-full flex items-center justify-center">
                <span className="flex h-5 w-5 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
              </div>
            ) : insight ? (
              <div className="space-y-4">
                 <div className="flex items-start">
                    <Sparkles className="text-amber-400 mr-2 shrink-0 mt-1" size={16} />
                    <p className="text-sm text-slate-300 leading-relaxed italic">"{insight}"</p>
                 </div>
                 <div className="pt-4 border-t border-slate-800 space-y-2">
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">关键建议词</span>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] rounded border border-blue-500/30">精确曝气</span>
                      <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] rounded border border-blue-500/30">负荷调节</span>
                      <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] rounded border border-blue-500/30">能效平衡</span>
                    </div>
                 </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-3">
                <BarChart3 className="text-slate-700" size={48} />
                <p className="text-sm text-slate-500">点击下方按钮，由 AI 生成当前的工艺健康诊断报告。</p>
              </div>
            )}
          </div>

          <button 
            onClick={generateInsight}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center shadow-lg shadow-blue-900/20"
          >
            <Sparkles size={18} className="mr-2" /> 生成智能报告
          </button>
        </div>
      </div>
    </div>
  );
}
