import React, { useState } from 'react';
import { Terminal, Copy, Check, ExternalLink } from 'lucide-react';

export default function CodeExporter() {
  const [copied, setCopied] = useState(false);

  const starterCode = `/**
 * VR PASIG Zero Zone Mark - Brand Media Kit Bootstrap Template
 * Deployable directly on Vercel with standard React/Vite setups.
 */
import React from 'react';

export default function BrandMediaKit() {
  const brandColors = {
    skyBlue: '#38bdf8',
    cobaltBlue: '#1d4ed8',
    slateDark: '#020617',
  };

  return (
    <div style={{ backgroundColor: brandColors.slateDark, color: '#f1f5f9', minHeight: '100vh', padding: '2rem', fontFamily: 'sans-serif' }}>
      <header style={{ borderBottom: '1px solid #1e293b', paddingBottom: '1rem', marginBottom: '2rem' }}>
        <h1 style={{ letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: '900' }}>VR PASIG Media Portal</h1>
        <p style={{ color: '#94a3b8' }}>Official Press & Collaboration Kit</p>
      </header>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        <div style={{ background: '#0f172a', border: '1px solid #334155', padding: '1.5rem' }}>
          <h2 style={{ color: brandColors.skyBlue }}>8,500+ Active Players</h2>
          <p style={{ color: '#94a3b8' }}>Registered gaming accounts across Pasig City.</p>
        </div>
        <div style={{ background: '#0f172a', border: '1px solid #334155', padding: '1.5rem' }}>
          <h2 style={{ color: brandColors.skyBlue }}>1.2 Gbps Dedicated Buffer</h2>
          <p style={{ color: '#94a3b8' }}>Pure fiber bandwidth headroom for low-latency streaming.</p>
        </div>
      </section>
    </div>
  );
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(starterCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-none p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-sm font-display font-black tracking-wider uppercase text-slate-300 flex items-center gap-2">
          <Terminal className="w-4.5 h-4.5 text-sky-500" />
          <span>Vercel Deploy Source Code</span>
        </h2>
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">CLI Repository</span>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed">
        Want to deploy your own version of this media kit? Copy this clean, self-contained React bootstrap starter template to immediately spin up a repository on Vercel.
      </p>

      {/* Code Display pre tag with line numbers */}
      <div className="relative bg-slate-950 border border-slate-800 rounded-none overflow-hidden">
        <div className="bg-slate-900/50 px-4 py-2 border-b border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span className="uppercase font-bold text-slate-400">BrandMediaKit.tsx (React Component)</span>
          <span className="text-sky-400 uppercase font-bold text-[9px]">ESM Standard compliant</span>
        </div>

        <pre className="p-4 overflow-x-auto text-[10px] font-mono text-slate-300 max-h-56 no-scrollbar select-all">
          <code>{starterCode}</code>
        </pre>

        <button
          onClick={handleCopy}
          className="absolute bottom-3 right-3 py-1.5 px-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] font-mono font-bold text-slate-350 rounded-none transition-colors flex items-center gap-1.5 cursor-pointer shadow-lg uppercase"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-bold">CODE COPIED!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-sky-500" />
              <span>COPY STARTER CODE</span>
            </>
          )}
        </button>
      </div>

      {/* Deploy to Vercel Button Simulation */}
      <a
        href="https://vercel.com/new"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-3 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 rounded-none transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase font-bold"
      >
        <span>Bootstrap Live Project on Vercel Dashboard</span>
        <ExternalLink className="w-3.5 h-3.5 text-sky-500" />
      </a>
    </div>
  );
}
