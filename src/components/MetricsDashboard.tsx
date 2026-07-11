import React, { useState } from 'react';
import { BarChart3, Users, Wifi, Ticket, TrendingUp, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function MetricsDashboard() {
  const [scope, setScope] = useState<'local' | 'city' | 'regional'>('city');
  const [audience, setAudience] = useState<'all' | 'vr' | 'console'>('all');

  // Dynamic calculations based on toggle configurations
  const getClientele = () => {
    let base = 8500;
    if (scope === 'local') base = 2100;
    if (scope === 'regional') base = 34000;
    
    if (audience === 'vr') return Math.round(base * 0.4);
    if (audience === 'console') return Math.round(base * 0.6);
    return base;
  };

  const getBookings = () => {
    let base = 180;
    if (scope === 'local') base = 45;
    if (scope === 'regional') base = 720;
    
    if (audience === 'vr') return Math.round(base * 0.45);
    if (audience === 'console') return Math.round(base * 0.55);
    return base;
  };

  const getSpeed = () => {
    if (scope === 'local') return '1.0 Gbps';
    if (scope === 'regional') return '10.0 Gbps (Net)';
    return '1.2 Gbps';
  };

  const getLabelSuffix = () => {
    if (scope === 'local') return 'Kapitolyo Precinct';
    if (scope === 'regional') return 'Metro Manila Area';
    return 'Pasig Cyber-Hub';
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-none p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-3">
        <div className="space-y-1">
          <h2 className="text-sm font-display font-black tracking-wider uppercase text-slate-300 flex items-center gap-2">
            <BarChart3 className="w-4.5 h-4.5 text-sky-500" />
            <span>Target Metrics & Outreach</span>
          </h2>
          <p className="text-xs text-slate-400">
            Interactive analytical projections tracking registered clientele, bandwidth performance, and transactional slots.
          </p>
        </div>

        {/* Projections Configurator Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1 border border-slate-800 rounded-none self-start">
          <button
            onClick={() => setScope('local')}
            className={`px-3 py-1.5 text-[10px] font-mono rounded-none cursor-pointer transition-all ${scope === 'local' ? 'bg-sky-500 text-black font-black' : 'text-slate-400 hover:text-slate-200 border border-transparent'}`}
          >
            LOCAL
          </button>
          <button
            onClick={() => setScope('city')}
            className={`px-3 py-1.5 text-[10px] font-mono rounded-none cursor-pointer transition-all ${scope === 'city' ? 'bg-sky-500 text-black font-black' : 'text-slate-400 hover:text-slate-200 border border-transparent'}`}
          >
            PASIG
          </button>
          <button
            onClick={() => setScope('regional')}
            className={`px-3 py-1.5 text-[10px] font-mono rounded-none cursor-pointer transition-all ${scope === 'regional' ? 'bg-sky-500 text-black font-black' : 'text-slate-400 hover:text-slate-200 border border-transparent'}`}
          >
            REGIONAL
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Active Clientele */}
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-none space-y-3 relative overflow-hidden flex flex-col justify-between h-36">
          <div className="flex justify-between items-start">
            <div className="space-y-0.5">
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Active Clientele</p>
              <h3 className="text-3xl font-display font-black text-sky-450 tracking-tight uppercase">
                {getClientele().toLocaleString()}+
              </h3>
            </div>
            <Users className="w-5 h-5 text-sky-500/30" />
          </div>
          
          <div className="space-y-1.5">
            <div className="w-full bg-slate-900 rounded-none h-1.5 overflow-hidden">
              <div 
                className="bg-sky-500 h-1.5 rounded-none transition-all duration-500" 
                style={{ width: scope === 'local' ? '30%' : scope === 'city' ? '65%' : '95%' }}
              />
            </div>
            <p className="text-[9px] text-slate-400 font-mono flex justify-between uppercase font-bold">
              <span>{getLabelSuffix()}</span>
              <span>EST. ACCOUNTS</span>
            </p>
          </div>
        </div>

        {/* Network Buffer */}
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-none space-y-3 relative overflow-hidden flex flex-col justify-between h-36">
          <div className="flex justify-between items-start">
            <div className="space-y-0.5">
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Network Speed</p>
              <h3 className="text-3xl font-display font-black text-sky-450 tracking-tight uppercase">
                {getSpeed()}
              </h3>
            </div>
            <Wifi className="w-5 h-5 text-sky-500/30" />
          </div>

          <div className="space-y-1.5">
            <div className="w-full bg-slate-900 rounded-none h-1.5 overflow-hidden">
              <div 
                className="bg-sky-500 h-1.5 rounded-none transition-all duration-500" 
                style={{ width: scope === 'local' ? '40%' : scope === 'city' ? '80%' : '100%' }}
              />
            </div>
            <p className="text-[9px] text-slate-400 font-mono flex justify-between uppercase font-bold">
              <span>Dedicated Pure Fiber</span>
              <span>HEADROOM BOOST</span>
            </p>
          </div>
        </div>

        {/* Weekly Transactions */}
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-none space-y-3 relative overflow-hidden flex flex-col justify-between h-36">
          <div className="flex justify-between items-start">
            <div className="space-y-0.5">
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Weekly Bookings</p>
              <h3 className="text-3xl font-display font-black text-sky-450 tracking-tight uppercase">
                {getBookings()}+
              </h3>
            </div>
            <Ticket className="w-5 h-5 text-sky-500/30" />
          </div>

          <div className="space-y-1.5">
            <div className="w-full bg-slate-900 rounded-none h-1.5 overflow-hidden">
              <div 
                className="bg-sky-500 h-1.5 rounded-none transition-all duration-500" 
                style={{ width: scope === 'local' ? '25%' : scope === 'city' ? '70%' : '95%' }}
              />
            </div>
            <p className="text-[9px] text-slate-400 font-mono flex justify-between uppercase font-bold">
              <span>Online Slot GCash Requests</span>
              <span>SLOTS RECORDED</span>
            </p>
          </div>
        </div>
      </div>

      {/* Secondary Demographic Filtration */}
      <div className="bg-slate-950 border border-slate-800 p-4 rounded-none flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-sky-500" />
          <span className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-wider">Demographic Focus Filter:</span>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          {[
            { id: 'all', label: 'All Players' },
            { id: 'vr', label: 'VR Cabins (Quest 3)' },
            { id: 'console', label: 'Retro / PS5 Rigs' },
          ].map((type) => (
            <button
              key={type.id}
              onClick={() => setAudience(type.id as any)}
              className={`flex-1 sm:flex-none px-3 py-1.5 rounded-none text-[10px] font-mono font-bold transition-all border cursor-pointer uppercase ${audience === type.id ? 'bg-sky-500 border-sky-500 text-black' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'}`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
