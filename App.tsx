
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardOverview } from './components/DashboardOverview';
import { ContractsDashboard } from './components/ContractsDashboard';
import { AIAssistant } from './components/AIAssistant';
import { NavigationItem } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationItem>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'contracts':
        return <ContractsDashboard />;
      case 'ai-assistant':
        return <AIAssistant />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-slate-400">
            <div className="text-center">
              <h2 className="text-2xl font-semibold mb-2 capitalize">{activeTab}</h2>
              <p>This module is currently being updated.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8F9FB]">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        isOpen={isSidebarOpen} 
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <Header activeTab={activeTab} />
        
        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
