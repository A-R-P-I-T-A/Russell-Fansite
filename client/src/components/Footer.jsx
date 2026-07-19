import React from 'react';

export const Footer = () => {
  return (
    <footer className="w-full bg-brand-dark border-t border-white/5 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-display font-black text-xl tracking-tighter text-white">
            GEORGE RUSSELL <span className="text-[#00A19B]">FAN CLUB</span>
          </span>
          <p className="text-xs text-slate-400 text-center md:text-left">
            This is an unofficial fan tribute website. All names, logos, and images are properties of their respective owners.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} GR63 Paddock. Designed and Built for Performance.</p>
          <div className="flex gap-4">
            <span className="hover:text-[#00A19B] transition-colors cursor-pointer">Terms</span>
            <span className="hover:text-[#00A19B] transition-colors cursor-pointer">Privacy</span>
            <span className="hover:text-[#00A19B] transition-colors cursor-pointer">Contact</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
