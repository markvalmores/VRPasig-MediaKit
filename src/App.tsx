import React, { useRef } from 'react';
import { Compass, ExternalLink, Gamepad, Sparkles, Trophy, MapPin, Phone, Users, ShieldCheck, Github } from 'lucide-react';
import AssetDownloader from './components/AssetDownloader';
import ColorSwatches from './components/ColorSwatches';
import MetricsDashboard from './components/MetricsDashboard';
import ConsoleSandbox from './components/ConsoleSandbox';
import SponsorshipForm from './components/SponsorshipForm';
import CodeExporter from './components/CodeExporter';

export default function App() {
  const sponsorshipRef = useRef<HTMLDivElement | null>(null);
  const sandboxRef = useRef<HTMLDivElement | null>(null);

  const scrollToSponsorship = () => {
    sponsorshipRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSandbox = () => {
    sandboxRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-slate-950 relative overflow-hidden">
      {/* Clean grid texture to replicate bold modern blueprint style */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[length:32px_32px] pointer-events-none z-0" />

      {/* STICKY TOP STATUS ROW */}
      <div className="bg-slate-900/90 border-b border-slate-800 backdrop-blur sticky top-0 z-50 py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-4">
            <div className="bg-sky-500 text-black font-black px-3 py-1 text-xl tracking-tighter">VR/P</div>
            <span className="text-xs font-display font-bold text-slate-400 tracking-[0.3em] uppercase">
              Official Press & Media Kit
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono text-slate-500 uppercase hidden md:block">v2.0 // PASIG_CITY_HERITAGE</span>
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 px-3 py-1 text-[10px] text-slate-300 font-mono">
              <span className="h-1.5 w-1.5 bg-sky-500" />
              <span>PASIG_HUB_PRIMARY</span>
            </div>
          </div>
        </div>
      </div>

      {/* CORE WEB-APP BODY CONTAINER */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-8 md:py-16 w-full space-y-12 z-10">
        
        {/* HERO TITLE BLOCK */}
        <section className="relative overflow-hidden bg-slate-900 border border-slate-800 p-6 md:p-12 space-y-8">
          <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-500/10 border border-sky-500/30 text-sky-400 text-[10px] font-mono uppercase tracking-widest font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Media Kit & Brand Center 2026</span>
              </div>
              <div className="space-y-1">
                <h1 className="text-6xl md:text-[100px] leading-[0.85] font-black tracking-tighter uppercase text-white">
                  VR<span className="text-sky-500">.</span>PASIG
                </h1>
                <p className="text-xl md:text-2xl font-light text-slate-300 tracking-tight">
                  Heritage conservation of Pasig City through <span className="font-bold text-sky-400 uppercase">high-fidelity virtual reality</span> experiences.
                </p>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
                Official high-resolution assets, dynamic typography pairings, live emulated views, outreach statistics, and transactional sandbox modules for VR PASIG Zero Zone Mark — Metro Manila's premier VR cyber café sanctuary located in Kapitolyo, Pasig.
              </p>
              
              {/* Secondary Coordinates & Contact Row */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] font-mono uppercase text-slate-450 pt-2 border-t border-slate-850/60">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>30-A San Lorenzo Street, Kapitolyo, Pasig City</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>Press Liaison: <span className="text-slate-200">0917-888-8888</span></span>
                </div>
              </div>
            </div>

            {/* Launch Buttons Column */}
            <div className="flex flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
              <button
                onClick={scrollToSponsorship}
                className="flex-1 sm:flex-none px-6 py-3.5 bg-sky-500 hover:bg-sky-400 text-black rounded-none text-xs font-display font-black uppercase tracking-wider transition-all cursor-pointer text-center"
              >
                Inquiries & Sponsor Hub
              </button>
              <a
                href="https://vrpasig.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none px-6 py-3.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 rounded-none text-xs font-mono font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center"
              >
                <span>Launch Live Site</span>
                <ExternalLink className="w-3.5 h-3.5 text-sky-500" />
              </a>
            </div>
          </div>
        </section>

        {/* DOUBLE COLUMN GRID INTERACTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT CHUNKS PANEL (width 8) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Visual assets downloader and synthwave backdrop customizer */}
            <AssetDownloader />

            {/* Brand Colors row swatches */}
            <ColorSwatches />

            {/* Dynamic statistics and projections dashboard */}
            <MetricsDashboard />
          </div>

          {/* RIGHT CHUNKS PANEL (width 4) */}
          <div className="lg:col-span-4 space-y-8">
            {/* Inquiries email submit brief */}
            <div ref={sponsorshipRef}>
              <SponsorshipForm />
            </div>

            {/* Deploy starter template script */}
            <CodeExporter />
          </div>

        </section>

        {/* FULL WIDTH INTERACTIVE EMULATOR PANEL */}
        <section ref={sandboxRef} className="border-t border-slate-800 pt-12">
          <div className="space-y-3 mb-8 pl-4 border-l-2 border-sky-500">
            <span className="text-[10px] font-mono text-sky-500 uppercase tracking-widest font-bold block">FULL RESOLUTION EMULATION</span>
            <h2 className="text-2xl md:text-3xl font-display font-black text-white uppercase tracking-tight">
              VR PASIG Cyber App Experience Sandbox
            </h2>
            <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">
              Explore the customized virtual sandbox below. Simulate broadband diagnostics speed checks, compile GCash session receipt tickets, participate in real-time community chat threads, or chat with representatives instantly.
            </p>
          </div>
          
          {/* Embedded Sandbox */}
          <ConsoleSandbox />
        </section>

      </main>

      {/* COMPACT CLEAN FOOTER */}
      <footer className="border-t border-slate-800 bg-slate-950 py-10 px-6 relative z-10 text-center space-y-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-sky-500" />
            <span className="text-slate-400 uppercase tracking-wider text-[10px] font-mono">Official Brand Assets and Secure Booking Portal // CONFIDENTIAL / FOR PRESS USE ONLY</span>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
            <span>VR PASIG // Zero Zone Core Engine v2.0 // PASIG_CITY_HERITAGE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
