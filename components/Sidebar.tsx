
import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Layers, 
  Users, 
  Share2, 
  FileText, 
  Settings, 
  MessageSquare,
  Search,
  Bell,
  Sparkles,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Info,
  X
} from 'lucide-react';
import { NavigationItem } from '../types';

interface SidebarProps {
  activeTab: NavigationItem;
  onTabChange: (tab: NavigationItem) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, isOpen, onToggle }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'resources', label: 'Resources', icon: Layers },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'integrations', label: 'Integrations', icon: Share2 },
    { id: 'contracts', label: 'Contracts', icon: FileText },
    { id: 'ai-assistant', label: 'AI Assistant', icon: Sparkles },
  ];

  const favorites = [
    { id: 'contracts-fav', label: 'Contracts' },
    { id: 'content-fav', label: 'Content' },
    { id: 'summaries-fav', label: 'Summaries' },
  ];

  return (
    <div className={`${isOpen ? 'w-64' : 'w-20'} transition-all duration-300 h-full bg-white border-r border-slate-200 flex flex-col flex-shrink-0 z-50`}>
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white">
            <span className="font-bold">L</span>
          </div>
          {isOpen && <span className="font-bold text-lg tracking-tight">Lunor Group</span>}
        </div>
        <button onClick={onToggle} className="p-1 hover:bg-slate-100 rounded-md">
          {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>

      <div className="px-4 py-2 space-y-1">
        <div className="relative group">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
          <input 
            type="text" 
            placeholder={isOpen ? "Search..." : ""} 
            className={`w-full bg-slate-50 border border-slate-100 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 ${!isOpen && 'opacity-0 pointer-events-none'}`}
          />
          {!isOpen && <Search size={16} className="absolute left-1/2 -translate-x-1/2 top-2.5 text-slate-400 group-hover:text-black cursor-pointer" />}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6 custom-scrollbar">
        <div className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id as NavigationItem)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === item.id 
                ? 'bg-slate-100 text-black' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-black'
              }`}
            >
              <item.icon size={18} />
              {isOpen && <span className="flex-1 text-left">{item.label}</span>}
              {isOpen && item.id === 'dashboard' && <div className="w-2 h-2 bg-red-500 rounded-full" />}
            </button>
          ))}
        </div>

        {isOpen && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3">
              Favorites
              <ChevronDown size={12} />
            </div>
            <div className="space-y-1">
              {favorites.map((fav) => (
                <button key={fav.id} className="w-full flex items-center gap-3 px-3 py-1.5 text-sm font-medium text-slate-500 hover:text-black transition-colors">
                  <div className="w-2 h-2 rounded-sm bg-slate-800" />
                  {fav.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-100 space-y-4">
        {isOpen && (
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-3 relative">
            <button className="absolute top-2 right-2 text-slate-400 hover:text-black">
              <X size={14} />
            </button>
            <div className="font-bold text-sm">4 Days Left!</div>
            <p className="text-xs text-slate-500 leading-relaxed">Select a plan and unlock unlimited premium features.</p>
            <button className="w-full bg-white border border-slate-200 rounded-lg py-1.5 text-xs font-semibold hover:bg-slate-50 transition-colors">
              Select plan &rsaquo;
            </button>
          </div>
        )}

        <div className="space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-500 hover:text-black">
            <MessageSquare size={18} />
            {isOpen && <span>Feedback</span>}
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-500 hover:text-black">
            <Settings size={18} />
            {isOpen && <span>Settings</span>}
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-500 hover:text-black">
            <Info size={18} />
            {isOpen && <span>Help Center</span>}
          </button>
        </div>
      </div>
    </div>
  );
};
