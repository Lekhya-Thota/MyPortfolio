import React from 'react';

export default function Footer() {
  return (
    <footer className="relative mt-40 mx-6 mb-10 overflow-hidden bg-slate-950 rounded-[4rem] p-16 md:p-24 text-white shadow-2xl">
      {/* THE MULTI-COLOR RADAR GLOW */}
      <div className="absolute top-0 right-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[150px] bg-gradient-to-br from-violet-600 via-pink-500 to-amber-500 animate-pulse"></div>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-20">
        <div>
          <h2 className="text-8xl md:text-9xl font-black italic tracking-tighter leading-[0.8] uppercase">
            Lekhya <br /> Thota<span className="text-pink-500">.</span>
          </h2>
          <p className="text-sm font-bold opacity-30 mt-12 uppercase tracking-[0.6em]">
            Deep Learning // AI Research // Content Creator
          </p>
        </div>

        <div className="flex flex-col items-end gap-12 w-full md:w-auto">
          {/* BRIGHT SOCIAL LINKS */}
          <div className="flex gap-12 text-3xl font-black italic border-b-4 pb-8 border-white/10 w-full justify-end">
            <a href="https://github.com/Lekhya-Thota" className="hover:text-violet-400 transition-all">GH</a>
            <a href="https://linkedin.com/in/lekhya-thota" className="hover:text-pink-500 transition-all">LI</a>
            <a href="mailto:lekhya.thota123@gmail.com" className="hover:text-amber-400 transition-all">MAIL</a>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black opacity-20 uppercase tracking-[1em]">BUILD_2026 // INDIA</p>
          </div>
        </div>
      </div>
    </footer>
  );
}