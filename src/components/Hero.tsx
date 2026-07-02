import React, { useState, useEffect } from 'react';
import { HardHat, Award, ShieldCheck, CheckCircle2, Users, Building2, ChevronRight, Play, Calendar } from 'lucide-react';

export default function Hero() {
  const [activeSiteLevel, setActiveSiteLevel] = useState(42);
  const [activeSiteProgress, setActiveSiteProgress] = useState(84);
  const [safeDays, setSafeDays] = useState(435);

  // Simulate subtle real-time updates for active dashboard to make it feel super premium
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSiteProgress((prev) => {
        if (prev >= 100) {
          setActiveSiteLevel((lvl) => (lvl >= 50 ? 1 : lvl + 1));
          return 0;
        }
        return prev + 1;
      });
    }, 4000);

    const safeDaysTimer = setInterval(() => {
      setSafeDays((prev) => prev + 1);
    }, 120000); // simulate incrementing safe days

    return () => {
      clearInterval(timer);
      clearInterval(safeDaysTimer);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen bg-brand-slate text-white pt-24 pb-16 flex items-center overflow-hidden"
    >
      {/* Structural background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#1e293b,transparent_60%)] pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        {/* Abstract gird/blueprint lines */}
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 w-fit">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-none bg-brand-yellow opacity-75" />
                <span className="relative inline-flex rounded-none h-2.5 w-2.5 bg-brand-yellow" />
              </span>
              <span className="font-mono text-[10px] tracking-widest text-brand-yellow uppercase font-black">
                ESTABLISHED 2001 • ENGINEERING EXCELLENCE
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-white leading-[0.9] uppercase">
              ENGINEERING <br />
              <span className="text-brand-yellow">TOMORROW'S</span> <br />
              FOUNDATIONS.
            </h1>

            <p className="font-sans text-sm sm:text-base text-gray-400 max-w-xl leading-relaxed">
              BuildMaster Construction specializes in heavy civil, commercial, and industrial design-build execution. We deliver precision-engineered structural solutions for high-stakes projects globally under zero-incident safety records.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-brand-yellow hover:bg-white text-slate-900 font-sans font-black uppercase tracking-wider px-8 py-4 rounded-none border border-slate-900 transition-all duration-200 text-xs"
              >
                Request Free Quote
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-slate-800 text-white border border-slate-700 hover:border-white font-sans font-black uppercase tracking-wider px-8 py-4 rounded-none transition-all duration-200 text-xs"
              >
                View Projects
              </a>
            </div>

            {/* Client Badges / Social proof in the margin */}
            <div className="mt-6 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div>
                <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest block mb-2 font-bold">
                  CERTIFICATIONS & ACCREDITATIONS
                </span>
                <div className="flex flex-wrap gap-4 items-center opacity-90">
                  <div className="flex items-center gap-1.5 font-sans font-bold text-[10px] text-white uppercase tracking-wider">
                    <div className="w-5 h-5 border border-slate-700 flex items-center justify-center text-[8px] text-brand-yellow font-bold">ISO</div>
                    <span>ISO 9001</span>
                  </div>
                  <div className="h-4 w-px bg-slate-800" />
                  <div className="flex items-center gap-1.5 font-sans font-bold text-[10px] text-white uppercase tracking-wider">
                    <div className="w-5 h-5 border border-slate-700 flex items-center justify-center text-[8px] text-brand-yellow font-bold">LEED</div>
                    <span>USGBC Member</span>
                  </div>
                  <div className="h-4 w-px bg-slate-800" />
                  <div className="flex items-center gap-1.5 font-sans font-bold text-[10px] text-white uppercase tracking-wider">
                    <div className="w-5 h-5 border border-slate-700 flex items-center justify-center text-[8px] text-brand-yellow font-bold">OSHA</div>
                    <span>OSHA Certified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Layered Showcase Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-square max-w-[480px] mx-auto lg:max-w-none bg-slate-950 text-white rounded-none border-2 border-slate-800 p-6 flex flex-col justify-between overflow-hidden shadow-2xl">
              {/* Back ambient grid illustration */}
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <pattern id="hud-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#hud-grid)" />
                </svg>
              </div>

              {/* Header inside the display mockup */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 relative z-10">
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-none bg-brand-yellow animate-pulse" />
                  <span className="font-mono text-[9px] uppercase text-gray-300 tracking-widest font-bold">
                    ACTIVE PROJECT TRACKER HUD
                  </span>
                </div>
                <div className="px-2 py-0.5 border border-brand-yellow bg-brand-yellow/10 text-brand-yellow font-mono text-[8px] uppercase font-bold">
                  LIVE TELEMETRY
                </div>
              </div>

              {/* Outer Wireframe Blueprint style placeholder graphic */}
              <div className="my-4 flex-grow flex flex-col justify-center relative z-10 gap-4">
                
                {/* 1. Building progress card */}
                <div className="bg-slate-900 border-l-2 border-brand-yellow rounded-none p-4 hover:border-slate-700 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1 rounded-none border border-slate-800 text-brand-yellow bg-slate-950">
                        <Building2 className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h4 className="font-display font-black text-xs text-white uppercase tracking-tight">
                          Horizon Trade Center
                        </h4>
                        <p className="font-mono text-[9px] text-gray-400 uppercase tracking-tighter">
                          Commercial Tower • New York
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-brand-yellow font-bold">
                      {activeSiteProgress}%
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="w-full bg-slate-850 rounded-none h-1.5 overflow-hidden border border-slate-800">
                      <div
                        className="bg-brand-yellow h-full transition-all duration-1000 ease-out"
                        style={{ width: `${activeSiteProgress}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Safety Metric Card */}
                <div className="bg-slate-900 border border-slate-800 rounded-none p-4 hover:border-slate-700 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 border border-brand-yellow flex items-center justify-center text-brand-yellow text-xs font-black">
                        OSHA
                      </div>
                      <div>
                        <span className="font-mono text-[8px] text-gray-400 uppercase tracking-widest block font-bold">
                          SAFETY COMPLIANCE RECORD
                        </span>
                        <h4 className="font-display font-black text-xs text-white uppercase tracking-tighter mt-0.5">
                          GOLD STAR: {safeDays} DAYS SAFE
                        </h4>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs font-bold text-emerald-400 block">
                        99.98%
                      </span>
                      <span className="font-mono text-[8px] text-gray-500 font-bold uppercase">
                        RATING
                      </span>
                    </div>
                  </div>
                </div>

                {/* Grid for small metrics (Completion Stats & Employee Counts) */}
                <div className="grid grid-cols-2 gap-4">
                  {/* 3. Project completion statistic */}
                  <div className="bg-slate-900 border border-slate-800 rounded-none p-4 hover:border-slate-700 transition-colors">
                    <span className="font-mono text-[8px] text-gray-400 uppercase tracking-wider block font-bold">
                      DELIVERED LANDMARKS
                    </span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="font-display font-black text-xl text-white">850+</span>
                      <span className="font-mono text-[9px] text-brand-yellow uppercase font-bold">Projects</span>
                    </div>
                    <p className="font-sans text-[9px] text-gray-400 mt-1">
                      Delivering premium heavy engineering since 2001.
                    </p>
                  </div>

                  {/* 4. Team performance metrics */}
                  <div className="bg-slate-900 border border-slate-800 rounded-none p-4 hover:border-slate-700 transition-colors">
                    <span className="font-mono text-[8px] text-gray-400 uppercase tracking-wider block font-bold">
                      ACTIVE WORKFORCE
                    </span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="font-display font-black text-xl text-white">300+</span>
                      <span className="font-mono text-[9px] text-brand-yellow uppercase font-bold">Engineers</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1 text-gray-400 text-[9px]">
                      <Users className="w-3 h-3 text-brand-yellow" />
                      <span className="uppercase font-mono text-[8px] font-bold">SE/PE Accredited</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Visual structural frame indicator at the bottom */}
              <div className="border-t border-slate-800 pt-3 flex items-center justify-between text-[8px] font-mono text-gray-500 relative z-10 font-bold uppercase">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>Update: Continuous real-time stream</span>
                </div>
                <span>LAT: 47.6062° N / LON: 122.3321° W</span>
              </div>

              {/* Diagonal accent wireframe slash lines */}
              <div className="absolute bottom-0 right-0 w-24 h-24 pointer-events-none opacity-20 overflow-hidden">
                <div className="w-40 h-2 bg-brand-yellow rotate-45 transform translate-y-12 translate-x-4" />
                <div className="w-40 h-2 bg-brand-yellow rotate-45 transform translate-y-16 translate-x-8" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
