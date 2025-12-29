
import React from 'react';
import { MessageSquare, Bell, Share, Plus, RefreshCcw } from 'lucide-react';
import { NavigationItem } from '../types';

interface HeaderProps {
  activeTab: NavigationItem;
}

export const Header: React.FC<HeaderProps> = ({ activeTab }) => {
  return (
    <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md flex items-center justify-between px-4 md:px-8 sticky top-0 z-40">
      <div className="flex items-center gap-2">
        <h1 className="text-sm font-semibold text-slate-400 capitalize flex items-center gap-2">
          {activeTab === 'dashboard' ? 'Overview' : activeTab}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 mr-4 text-xs text-slate-400">
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <img key={i} src={`https://picsum.photos/seed/${i}/24/24`} className="w-6 h-6 rounded-full border-2 border-white" alt="Avatar" />
            ))}
          </div>
          <span>3 team members are active</span>
        </div>

        <button className="hidden sm:flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
          <MessageSquare size={18} />
          Messages
        </button>

        <div className="h-4 w-[1px] bg-slate-200 mx-2 hidden sm:block"></div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200">
            <Share size={16} />
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-slate-800 transition-colors shadow-sm">
            <Plus size={18} />
            {activeTab === 'contracts' ? 'Create Contract' : 'New Project'}
          </button>
        </div>
      </div>
    </header>
  );
};
