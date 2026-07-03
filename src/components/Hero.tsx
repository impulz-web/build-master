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

          {/* Right Layered Showcase Column: Premium Buildings Collage with Telemetry HUD overlays */}
          <div className="lg:col-span-5 relative">
            <div className="relative grid grid-cols-12 gap-3 max-w-[480px] mx-auto lg:max-w-none">
              
              {/* 1. Main Skyscraper Block (Commercial Division) */}
              <div className="col-span-8 relative aspect-[4/5] bg-slate-900 border-2 border-slate-800 overflow-hidden group shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
                  alt="Vanguard Corporate Headquarters Commercial Tower"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50 pointer-events-none" />
                
                {/* Tech Stamps */}
                <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-slate-950/90 border border-slate-800 text-[8px] font-mono font-bold text-brand-yellow uppercase tracking-widest">
                  COMM-HQ-09 // WA
                </div>
                
                {/* Hover title */}
                <div className="absolute bottom-2 left-2 text-left">
                  <p className="font-mono text-[7px] text-slate-400 uppercase font-bold tracking-wider leading-none">COMMERCIAL DIVISION</p>
                  <p className="font-display font-black text-xs text-white uppercase tracking-tight mt-0.5">VANGUARD TOWER</p>
                </div>
              </div>

              {/* 2. Top-Right Block (Industrial Division) */}
              <div className="col-span-4 relative aspect-square bg-slate-900 border-2 border-slate-800 overflow-hidden group shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=400&q=80"
                  alt="Apex Automotive Giga-Factory Heavy Industrial"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none" />
                
                {/* Tech Stamp */}
                <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-slate-950/90 border border-slate-800 text-[8px] font-mono font-bold text-brand-yellow uppercase tracking-widest">
                  IND-PLANT-04 // IL
                </div>

                <div className="absolute bottom-2 left-2 text-left">
                  <p className="font-mono text-[7px] text-slate-400 uppercase font-bold tracking-wider leading-none">HEAVY CIVIL</p>
                  <p className="font-display font-black text-[9px] text-white uppercase tracking-tight mt-0.5">GIGA-FACTORY</p>
                </div>
              </div>

              {/* 3. Mid-Right Block (Civil Infrastructure Division) */}
              <div className="col-span-4 relative aspect-[4/5] bg-slate-900 border-2 border-slate-800 overflow-hidden group shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1508847154043-be12a3b4d6c1?auto=format&fit=crop&w=400&q=80"
                  alt="Monongahela River Bridge Civil Segment"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none" />
                
                {/* Tech Stamp */}
                <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-slate-950/90 border border-slate-800 text-[8px] font-mono font-bold text-brand-yellow uppercase tracking-widest">
                  CIV-BRID-08 // PA
                </div>

                <div className="absolute bottom-2 left-2 text-left">
                  <p className="font-mono text-[7px] text-slate-400 uppercase font-bold tracking-wider leading-none">INFRASTRUCTURE</p>
                  <p className="font-display font-black text-[9px] text-white uppercase tracking-tight mt-0.5">RIVER BRIDGE</p>
                </div>
              </div>

              {/* 4. Bottom Row Block (Residential Development) */}
              <div className="col-span-8 relative aspect-[16/9] bg-slate-900 border-2 border-slate-800 overflow-hidden group shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80"
                  alt="Aethera Luxury Residence Tower Residential"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none" />
                
                {/* Tech Stamp */}
                <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-slate-950/90 border border-slate-800 text-[8px] font-mono font-bold text-brand-yellow uppercase tracking-widest">
                  RES-TOW-22 // FL
                </div>

                <div className="absolute bottom-2 left-2 text-left">
                  <p className="font-mono text-[7px] text-slate-400 uppercase font-bold tracking-wider leading-none">RESIDENTIAL</p>
                  <p className="font-display font-black text-xs text-white uppercase tracking-tight mt-0.5">AETHERA CONDO</p>
                </div>
              </div>

              {/* Floating Real-Time HUD Overlay (Overlapping the grid to maintain live interaction) */}
              <div className="absolute -top-4 -right-4 bg-slate-950/95 border-2 border-brand-yellow p-4 shadow-2xl z-20 w-[240px]">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="flex h-1.5 w-1.5 rounded-none bg-brand-yellow animate-pulse" />
                    <span className="font-mono text-[8px] uppercase text-white tracking-widest font-black">
                      HUD LIVE METADATA
                    </span>
                  </div>
                  <span className="text-[7px] font-mono bg-brand-yellow text-slate-950 px-1 font-bold">TELEMETRY</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-left flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-brand-yellow flex-shrink-0" />
                    <div>
                      <p className="font-mono text-[7px] text-slate-400 leading-none">ACTIVE CONTRACT</p>
                      <p className="font-display font-black text-[10px] text-white mt-1">HORIZON TOWER</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-[10px] text-brand-yellow font-black">
                      {activeSiteProgress}%
                    </span>
                  </div>
                </div>

                <div className="w-full bg-slate-800 rounded-none h-1.5 mt-2.5 overflow-hidden">
                  <div
                    className="bg-brand-yellow h-full transition-all duration-1000"
                    style={{ width: `${activeSiteProgress}%` }}
                  />
                </div>
              </div>

              {/* Floating Safety Compliance Record Badge */}
              <div className="absolute -bottom-4 -left-4 bg-slate-950/95 border-2 border-slate-850 p-3 shadow-2xl z-20 flex items-center gap-2.5">
                <div className="w-7 h-7 border border-brand-yellow flex items-center justify-center text-brand-yellow text-[8px] font-black font-mono">
                  OSHA
                </div>
                <div className="text-left flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-brand-yellow flex-shrink-0" />
                  <div>
                    <p className="font-mono text-[7px] text-slate-400 leading-none font-bold">COMPLIANCE RECORD</p>
                    <p className="font-display font-black text-[10px] text-white leading-none mt-1">{safeDays} DAYS SAFE</p>
                  </div>
                </div>
              </div>

              {/* Info Ticker */}
              <div className="col-span-12 flex justify-between items-center text-[8px] font-mono text-slate-500 uppercase tracking-wider mt-2.5 px-1 font-bold">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-brand-yellow" /> REALTIME SYNC</span>
                <span>LAT: 47.6062° N / LON: 122.3321° W</span>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
