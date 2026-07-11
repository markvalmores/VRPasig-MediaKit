import React, { useState } from 'react';
import { Mail, CheckCircle2, Send, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SponsorshipForm() {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [outline, setOutline] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !outline) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setEmail('');
    setCompany('');
    setOutline('');
    setSubmitted(false);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-none p-6 space-y-5">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-sm font-display font-black tracking-wider uppercase text-slate-300 flex items-center gap-2">
          <Mail className="w-4.5 h-4.5 text-sky-500" />
          <span>Inquiries & Sponsorships</span>
        </h2>
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">PR Connection</span>
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-sky-500/10 border border-sky-500/35 p-5 rounded-none text-center space-y-4"
          >
            <CheckCircle2 className="w-10 h-10 text-sky-450 mx-auto" />
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-white uppercase">Proposal Transmitted</h3>
              <p className="text-xs text-slate-300 leading-relaxed max-w-md mx-auto">
                Thank you for reaching out! Our marketing representative will review your partnership brief and follow up at <span className="text-sky-400 font-mono">{email}</span> within 24 hours.
              </p>
            </div>

            <div className="bg-slate-950 p-3 rounded-none border border-slate-800 text-left text-[10px] font-mono text-slate-400 space-y-1">
              <p><span className="text-sky-500 font-bold">PARTNER:</span> {company || 'Independent Creator'}</p>
              <p><span className="text-sky-500 font-bold">PROPOSAL OUTLINE:</span> {outline.slice(0, 100)}...</p>
              <p><span className="text-sky-500 font-bold">SECURITY:</span> verified G-Suite Transport Routing</p>
            </div>

            <button
              onClick={handleReset}
              className="text-xs text-sky-450 hover:underline cursor-pointer font-mono uppercase font-bold"
            >
              Send Another Proposal Brief
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs text-slate-400 leading-relaxed">
              Interested in tournament sponsorship, hardware integration, or social streams branding at VR Pasig? Submit your corporate deck brief below.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1 font-bold">Brand / Email Contact</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="partner@yourbrand.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-none text-xs p-3 text-white focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1 font-bold">Company / Agency Name</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Cyber Gearing Inc."
                  className="w-full bg-slate-950 border border-slate-800 rounded-none text-xs p-3 text-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div>
              <label className="text-[9px] font-mono text-slate-500 uppercase block mb-1 font-bold">Brief collaboration outline</label>
              <textarea
                value={outline}
                onChange={(e) => setOutline(e.target.value)}
                required
                placeholder="Describe your target audience reach ideas, tournament sponsorship plans, or media coverage details..."
                rows={4}
                className="w-full bg-slate-950 border border-slate-800 rounded-none text-xs p-3 text-white focus:outline-none focus:border-sky-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-sky-500 hover:bg-sky-400 text-black font-black font-display text-xs rounded-none cursor-pointer transition-all flex items-center justify-center gap-1.5 uppercase tracking-wider"
            >
              <Send className="w-4 h-4" />
              <span>Send Proposal Brief</span>
            </button>
          </form>
        )}
      </AnimatePresence>
    </div>
  );
}
