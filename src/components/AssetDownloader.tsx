import React, { useState, useRef, useEffect } from 'react';
import { Download, Copy, Image, Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AssetDownloader() {
  const [copiedLogo, setCopiedLogo] = useState(false);
  const [copiedWallpaper, setCopiedWallpaper] = useState(false);
  const [customText, setCustomText] = useState('ZERO ZONE MARK');
  const [subText, setSubText] = useState('KAPITOLYO CYBERDOME');
  const [neonColor, setNeonColor] = useState('#38bdf8'); // Sky Cyan
  const [ambientIntensity, setAmbientIntensity] = useState(0.4);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Redraw wallpaper on canvas when inputs change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw grid wallpaper
    const w = canvas.width;
    const h = canvas.height;

    // Background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#020617'); // slate-950
    bgGrad.addColorStop(0.5, '#0b0f19');
    bgGrad.addColorStop(1, '#0f172a'); // slate-900
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Draw neon sunset sun (retro style)
    const sunX = w / 2;
    const sunY = h * 0.45;
    const sunR = Math.min(w, h) * 0.22;
    const sunGrad = ctx.createLinearGradient(0, sunY - sunR, 0, sunY + sunR);
    sunGrad.addColorStop(0, '#38bdf8'); // sky-400
    sunGrad.addColorStop(0.5, '#0284c7'); // sky-600
    sunGrad.addColorStop(1, '#0369a1'); // sky-700
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fill();

    // Retro horizon scanlines over the sun
    ctx.fillStyle = '#020617';
    for (let y = sunY - sunR; y < sunY + sunR; y += 12) {
      if (y > sunY - sunR + 10) {
        const thickness = Math.max(1, (y - (sunY - sunR)) / 18);
        ctx.fillRect(sunX - sunR, y, sunR * 2, thickness);
      }
    }

    // Draw 3D synthwave perspective grid in bottom half
    const gridYStart = h * 0.55;
    const gridCount = 28;
    ctx.strokeStyle = neonColor;
    ctx.lineWidth = 1.5;

    // Vanishing point
    const vpX = w / 2;
    const vpY = h * 0.45;

    // Vertical perspective lines
    for (let i = 0; i <= gridCount; i++) {
      const xRatio = i / gridCount;
      const startX = w * (xRatio * 3 - 1.0); // Spread lines out wide at the bottom
      ctx.beginPath();
      ctx.moveTo(startX, h);
      ctx.lineTo(vpX, vpY);
      ctx.stroke();
    }

    // Horizontal perspective lines (exponentially spaced)
    ctx.lineWidth = 1;
    for (let i = 0; i < 18; i++) {
      const ratio = Math.pow(i / 18, 2.5); // non-linear spacing for depth
      const y = gridYStart + (h - gridYStart) * ratio;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Laser glow line at horizon
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, gridYStart);
    ctx.lineTo(w, gridYStart);
    ctx.stroke();

    ctx.strokeStyle = neonColor;
    ctx.shadowBlur = 12;
    ctx.shadowColor = neonColor;
    ctx.beginPath();
    ctx.moveTo(0, gridYStart);
    ctx.lineTo(w, gridYStart);
    ctx.stroke();

    // Reset shadow
    ctx.shadowBlur = 0;

    // Add neon ambient overlay
    ctx.fillStyle = `rgba(56, 189, 248, ${ambientIntensity * 0.15})`;
    ctx.fillRect(0, 0, w, h);

    // Draw Main Title text
    ctx.shadowColor = neonColor;
    ctx.shadowBlur = 20;
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 36px "Outfit", "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(customText.toUpperCase(), w / 2, h * 0.35);

    // Draw glowing text stroke
    ctx.strokeStyle = neonColor;
    ctx.lineWidth = 2;
    ctx.strokeText(customText.toUpperCase(), w / 2, h * 0.35);

    // Draw Subtext
    ctx.shadowColor = '#38bdf8'; // sky glow
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#f0f9ff';
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText(subText.toUpperCase(), w / 2, h * 0.35 + 38);

    // Reset shadow
    ctx.shadowBlur = 0;
  }, [customText, subText, neonColor, ambientIntensity]);

  const handleDownloadWallpaper = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/jpeg', 0.9);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vr_pasig_zero_zone_wallpaper.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setCopiedWallpaper(true);
    setTimeout(() => setCopiedWallpaper(false), 2000);
  };

  const handleCopySVG = () => {
    const svgCode = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">
  <defs>
    <linearGradient id="cyber" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8" />
      <stop offset="100%" stop-color="#0284c7" />
    </linearGradient>
  </defs>
  <rect width="100" height="100" rx="0" fill="#020617"/>
  <circle cx="50" cy="50" r="32" stroke="url(#cyber)" stroke-width="4" fill="none"/>
  <path d="M35,45 L50,65 L65,45" fill="none" stroke="url(#cyber)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
    navigator.clipboard.writeText(svgCode);
    setCopiedLogo(true);
    setTimeout(() => setCopiedLogo(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-none p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-sm font-display font-black tracking-wider uppercase text-slate-300 flex items-center gap-2">
          <Image className="w-4.5 h-4.5 text-sky-500" />
          <span>Brand Assets & Visual Downloads</span>
        </h2>
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Interactive Portal</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Logo Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-none p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-2 border-l-2 border-sky-500 pl-4">
            <h3 className="text-xs font-mono font-bold tracking-wider text-sky-400 uppercase">VR Pasig Primary Emblem</h3>
            <p className="text-xs text-slate-450 leading-relaxed">
              Official vector logo designed to capture high-tech VR cyber culture. Download transparency layouts or copy the inline vector SVG code directly.
            </p>
          </div>

          <div className="h-32 w-full rounded-none bg-slate-900 flex items-center justify-center relative overflow-hidden border border-slate-800">
            {/* Real SVG rendering */}
            <div className="h-16 w-16 rounded-none bg-sky-500 flex items-center justify-center shadow-xl">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="w-10 h-10 select-none">
                <path d="M30 40 L50 62 L70 40" fill="none" stroke="#000000" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M30 40 L50 62 L70 40" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="absolute bottom-2 right-2 text-[8px] font-mono text-sky-450 uppercase font-bold tracking-widest">
              VECTOR STENCIL
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleCopySVG}
              className="py-3 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 rounded-none text-xs font-mono font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copiedLogo ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">COPIED!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-sky-500" />
                  <span>COPY SVG CODE</span>
                </>
              )}
            </button>
            <a
              href="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23020617'/><path d='M30 40 L50 62 L70 40' fill='none' stroke='%2338bdf8' stroke-width='8' stroke-linecap='round' stroke-linejoin='round'/></svg>"
              download="vr_pasig_logo.svg"
              className="py-3 bg-sky-500 hover:bg-sky-400 text-black rounded-none text-xs font-mono font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center"
            >
              <Download className="w-3.5 h-3.5" />
              <span>DOWNLOAD SVG</span>
            </a>
          </div>
        </div>

        {/* Dynamic Wallpaper Customizer Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-none p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-1 border-l-2 border-sky-500 pl-4">
            <h3 className="text-xs font-mono font-bold tracking-wider text-sky-400 uppercase flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-sky-400" />
              <span>Synthwave Wallpaper Generator</span>
            </h3>
            <p className="text-xs text-slate-450 leading-normal">
              Type custom titles to dynamically render and download high-resolution atmospheric desktop backdrops instantly.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1 font-bold">MAIN TEXT</label>
              <input
                type="text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                maxLength={24}
                className="w-full bg-slate-900 border border-slate-800 rounded-none text-xs p-2 text-white focus:outline-none focus:border-sky-500"
              />
            </div>
            <div>
              <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1 font-bold">SUB TEXT</label>
              <input
                type="text"
                value={subText}
                onChange={(e) => setSubText(e.target.value)}
                maxLength={30}
                className="w-full bg-slate-900 border border-slate-800 rounded-none text-xs p-2 text-white focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">GLOW THEME</span>
            <div className="flex gap-1.5">
              {[
                { hex: '#38bdf8', label: 'Sky' },
                { hex: '#0ea5e9', label: 'Cyan' },
                { hex: '#0284c7', label: 'Ocean' },
                { hex: '#0369a1', label: 'Deep' },
              ].map((theme) => (
                <button
                  key={theme.hex}
                  onClick={() => setNeonColor(theme.hex)}
                  style={{ backgroundColor: theme.hex }}
                  className={`w-4.5 h-4.5 rounded-none border cursor-pointer transition-all ${neonColor === theme.hex ? 'border-white scale-110 shadow' : 'border-transparent hover:scale-105'}`}
                  title={theme.label}
                />
              ))}
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="text-[9px] font-mono text-slate-500 uppercase font-bold">AMBIENT</span>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.05"
                value={ambientIntensity}
                onChange={(e) => setAmbientIntensity(parseFloat(e.target.value))}
                className="w-16 accent-sky-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Canvas container with scaling */}
          <div className="aspect-video w-full rounded-none overflow-hidden bg-slate-950 border border-slate-800 relative group">
            {/* Live Canvas (renders high resolution, but scaled down visually) */}
            <canvas
              ref={canvasRef}
              width={640}
              height={360}
              className="w-full h-full object-cover select-none pointer-events-none"
            />
            <div className="absolute bottom-1.5 right-2 text-[8px] font-mono text-sky-400 bg-slate-950 px-1.5 py-0.5 border border-slate-850 uppercase font-bold">
              640 x 360 PX ACTIVE RENDER
            </div>
          </div>

          <button
            onClick={handleDownloadWallpaper}
            className="w-full py-3.5 bg-sky-500 hover:bg-sky-400 text-black rounded-none text-xs font-display font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
          >
            {copiedWallpaper ? (
              <>
                <Check className="w-4 h-4 text-emerald-950" />
                <span className="font-bold">DOWNLOAD SUCCESSFUL!</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>COMPILE & DOWNLOAD HIGH-RES JPG</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
