
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FileText, Clock, FileCheck, AlertCircle, Calendar, Search, Filter, MoreVertical, Edit, Share2, Grid } from 'lucide-react';
import { MOCK_CONTRACTS, CONTRACTS_TIMELINE_DATA } from '../constants';

const StatsCardSmall = ({ title, value, icon: Icon }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center justify-between shadow-sm">
    <div className="space-y-1">
      <div className="text-slate-400 text-xs font-medium">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
    <div className="w-12 h-10 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center">
      <Icon size={20} className="text-slate-400" />
    </div>
  </div>
);

export const ContractsDashboard: React.FC = () => {
  const templates = [
    { title: 'NDA Agreement', desc: 'To make sure our data is secure when we build', icon: FileText, color: 'bg-indigo-50 text-indigo-600', count: '240+' },
    { title: 'Service Level Agreement', desc: 'Defines the expected level of service performance', icon: FileText, color: 'bg-amber-50 text-amber-600', count: '50+' },
    { title: 'User Onboarding Guide', desc: 'A comprehensive guide to help new users start', icon: FileText, color: 'bg-emerald-50 text-emerald-600', count: '89+' },
    { title: 'Privacy Policy', desc: 'Details on how we handle user data and privacy', icon: FileText, color: 'bg-rose-50 text-rose-600', count: '350+' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          Welcome back, John Doe! <span className="text-2xl">👋</span>
        </h2>
        <div className="text-sm text-slate-400 flex items-center gap-1">
          <Clock size={14} /> Last update at 14:45
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCardSmall title="Active Contracts" value="150" icon={FileCheck} />
        <StatsCardSmall title="Pending signatures" value="267" icon={Clock} />
        <StatsCardSmall title="Total contracts" value="680" icon={FileText} />
        <StatsCardSmall title="Expiring soon" value="22" icon={AlertCircle} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Signed Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-lg">Signed over time</h3>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-100 transition-colors">
              <Calendar size={14} />
              Jan - Jun
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CONTRACTS_TIMELINE_DATA}>
                <defs>
                  <linearGradient id="colorSigned" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e293b" stopOpacity={0.05}/>
                    <stop offset="95%" stopColor="#1e293b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="signed" stroke="#1e293b" strokeWidth={3} fillOpacity={1} fill="url(#colorSigned)" dot={{ r: 4, fill: '#fff', stroke: '#1e293b', strokeWidth: 2 }} />
                <Area type="monotone" dataKey="pending" stroke="#94a3b8" strokeWidth={2} strokeDasharray="6 6" fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Contracts List */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">Recent contracts</h3>
            <div className="flex items-center gap-2">
              <button className="p-1.5 hover:bg-slate-100 rounded-md text-slate-400"><Search size={16} /></button>
              <button className="p-1.5 hover:bg-slate-100 rounded-md text-slate-400"><Filter size={16} /></button>
            </div>
          </div>
          <div className="flex-1">
            <div className="grid grid-cols-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-4">
              <span>Paper name</span>
              <span>Recipient</span>
              <span className="text-right">Due date</span>
            </div>
            <div className="space-y-4">
              {MOCK_CONTRACTS.map((contract) => (
                <div key={contract.id} className="grid grid-cols-3 items-center px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100">
                  <div className="flex items-center gap-2">
                    <FileText size={16} className="text-slate-400" />
                    <span className="text-xs font-semibold truncate">{contract.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <img src={contract.avatar} className="w-5 h-5 rounded-full" />
                    <span className="text-[10px] text-slate-600 font-medium truncate">{contract.recipient}</span>
                  </div>
                  <div className="text-right text-[10px] text-slate-400 font-mono">{contract.dueDate}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Your Contacts Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">Your Contacts</h3>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
              <input type="text" placeholder="Search..." className="bg-white border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 w-64" />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
              <Grid size={16} />
              Categories
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {templates.map((tpl, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between mb-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map(n => (
                    <img key={n} src={`https://picsum.photos/seed/${tpl.title}${n}/40/40`} className="w-10 h-10 rounded-full border-2 border-white" alt="Avatar" />
                  ))}
                  <div className="w-10 h-10 rounded-full bg-slate-50 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-400">
                    {tpl.count}
                  </div>
                </div>
                <button className="p-1 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreVertical size={18} />
                </button>
              </div>
              <div className="mb-6 h-24">
                <div className="w-12 h-14 bg-slate-50 border border-slate-100 rounded-lg mb-4 flex items-center justify-center relative">
                   <div className="absolute top-2 left-2 w-4 h-0.5 bg-slate-200" />
                   <div className="absolute top-4 left-2 w-8 h-0.5 bg-slate-200" />
                </div>
                <h4 className="font-bold text-base mb-1">{tpl.title}</h4>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{tpl.desc}</p>
              </div>
              <div className="flex items-center gap-2 pt-4 border-t border-slate-50">
                <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-black text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition-colors">
                  <Share2 size={14} />
                  Share
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 border border-slate-200 text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors">
                  <Edit size={14} />
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
