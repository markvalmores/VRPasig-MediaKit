import React, { useState } from 'react';
import { Palette, Check, Copy } from 'lucide-react';
import { BrandSwatch } from '../types';

const BRAND_SWATCHES: BrandSwatch[] = [
  {
    name: 'Sky Blue',
    hex: '#38bdf8',
    description: 'Primary visual accent representing telemetry monitors, dynamic speed dials, and 1 Gbps active streams.',
    bgClass: 'bg-sky-500',
    textClass: 'text-sky-400',
  },
  {
    name: 'Cobalt Blue',
    hex: '#1d4ed8',
    description: 'Secondary brand accent denoting server mainframes, booking confirmations, and digital blueprint layouts.',
    bgClass: 'bg-blue-700',
    textClass: 'text-blue-450',
  },
  {
    name: 'Emerald Green',
    hex: '#10b981',
    description: 'Operational status indicator denoting live server nodes, validated tickets, and stable ping rates.',
    bgClass: 'bg-emerald-500',
    textClass: 'text-emerald-400',
  },
  {
    name: 'Amber Gold',
    hex: '#f59e0b',
    description: 'Telemetry warning accent highlighting hardware diagnostic alerts and custom booking ticket flags.',
    bgClass: 'bg-amber-500',
    textClass: 'text-amber-400',
  },
  {
    name: 'Slate Deep',
    hex: '#020617',
    description: 'High-contrast backdrop black, mimicking luxury leather console bays and raw terminal command line views.',
    bgClass: 'bg-slate-950',
    textClass: 'text-slate-400',
  },
];

export default function ColorSwatches() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-none p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="space-y-0.5">
          <h2 className="text-sm font-display font-black tracking-wider uppercase text-slate-300 flex items-center gap-2">
            <Palette className="w-4.5 h-4.5 text-sky-500" />
            <span>Brand Colors & Color Swatches</span>
          </h2>
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">CLICK SWATCH TO COPY COLOR HEX</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3.5">
        {BRAND_SWATCHES.map((swatch) => {
          const isCopied = copiedHex === swatch.hex;
          return (
            <button
              key={swatch.name}
              onClick={() => handleCopy(swatch.hex)}
              className="bg-slate-950 hover:bg-slate-900 border border-slate-800 p-4 rounded-none transition-all text-left space-y-3 cursor-pointer group flex flex-col justify-between"
            >
              <div className="space-y-2 w-full">
                {/* Visual Swatch Box */}
                <div className="flex items-center justify-between w-full">
                  <div className={`w-8 h-8 rounded-none ${swatch.bgClass} shadow-inner border border-white/10`} />
                  {isCopied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </div>

                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-slate-200 truncate">{swatch.name}</p>
                  <p className={`text-[10px] font-mono font-bold ${swatch.textClass}`}>{swatch.hex}</p>
                </div>
              </div>

              <p className="text-[10px] text-slate-400 leading-normal border-t border-slate-800 pt-2 mt-2">
                {swatch.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
