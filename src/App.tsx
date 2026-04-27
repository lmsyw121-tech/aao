/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { useSimulation } from './hooks/useSimulation';
import { Dashboard } from './pages/Dashboard';
import { ProcessMonitoring } from './pages/ProcessMonitoring';
import { EquipmentManagement } from './pages/EquipmentManagement';
import { DataAnalysis } from './pages/DataAnalysis';
import { Reports } from './pages/Reports';
import { Inspection } from './pages/Inspection';
import { Security } from './pages/Security';

export default function App() {
  const [activeTab, setActiveTab] = useState('cockpit');
  const data = useSimulation();

  const renderContent = () => {
    switch (activeTab) {
      case 'cockpit':
        return <Dashboard data={data} />;
      case 'process':
        return <ProcessMonitoring data={data} />;
      case 'equipment':
        return <EquipmentManagement />;
      case 'reports':
        return <Reports />;
      case 'analysis':
        return <DataAnalysis />;
      case 'inspection':
        return <Inspection />;
      case 'security':
        return <Security />;
      default:
        return <Dashboard data={data} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#020617] overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        {/* Top Header Placeholder (optional, already handled in pages) */}
        <div className="max-w-7xl mx-auto h-full">
          {renderContent()}
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0f172a;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }
      `}</style>
    </div>
  );
}

