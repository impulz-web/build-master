import React, { useState, useEffect } from 'react';
import { ActiveSite, SafetyMetric } from '../types';
import { ShieldAlert, Flame, CloudSun, Users, CheckCircle2, TrendingUp, Cpu, HeartPulse, RefreshCw } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'sites' | 'safety'>('sites');
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');
  const [sites, setSites] = useState<ActiveSite[]>([
    {
      id: 'site-1',
      name: 'Skyline Tower A Complex',
      location: 'Seattle, WA',
      progress: 84,
      status: 'Concrete Pour Phase',
      workforce: 142,
      temperature: '68°F (Optimal)',
      lastSafetyAudit: 'Pass (Clean Safety Record)'
    },
    {
      id: 'site-2',
      name: 'Apex Automotive Giga-Factory',
      location: 'Chicago, IL',
      progress: 48,
      status: 'Structural Steel Phase',
      workforce: 95,
      temperature: '74°F (Dry Condition)',
      lastSafetyAudit: 'Pass (OSHA On-Site)'
    },
    {
      id: 'site-3',
      name: 'Monongahela River Segmented Bridge',
      location: 'Pittsburgh, PA',
      progress: 95,
      status: 'Inspection Pending',
      workforce: 42,
      temperature: '62°F (High Humid)',
      lastSafetyAudit: 'Pass (Load-tested)'
    }
  ]);

  const safetyMetrics: SafetyMetric[] = [
    { label: 'Lost-Time Injury (LTI) Rate', value: '0.00', change: 'Perfect Score', isPositive: true },
    { label: 'EMR Modifier Rating', value: '0.08', change: '80% Below Industry Average', isPositive: true },
    { label: 'Total Audited Safe Hours', value: '1,420,000+', change: 'Over 25 years', isPositive: true },
    { label: 'Active Safety Stewards On-Site', value: '24', change: 'Continuous oversight', isPositive: true }
  ];

  // Simulate progress updates for the dashboard
  useEffect(() => {
    const interval = setInterval(() => {
      setSites((prevSites) =>
        prevSites.map((site) => {
          if (site.progress >= 100) {
            return { ...site, progress: 1 };
          }
          // slightly modify progress, temperatures, or workforce
          const newProgress = site.progress + (Math.random() > 0.6 ? 1 : 0);
          const newWorkforce = site.workforce + Math.floor(Math.random() * 5 - 2);
          return {
            ...site,
            progress: newProgress,
            workforce: Math.max(newWorkforce, 20)
          };
        })
      );
      setLastUpdated(new Date().toLocaleTimeString());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="dashboard" className="py-24 bg-brand-slate text-white relative border-t border-slate-800">
      {/* Background grids */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,#1e293b,transparent_65%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="font-mono text-xs font-bold text-brand-yellow uppercase tracking-widest px-3 py-1 bg-slate-800 rounded-full mb-3">
            HUD Telemetry
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            LIVE PROJECT & SAFETY CONSOLE
          </h2>
          <div className="h-1 w-20 bg-brand-yellow mt-4 mb-4" />
          <p className="font-sans text-sm sm:text-base text-gray-400">
            Monitor real-time micro-updates directly from our connected telemetry devices. Transparency and structural tracking on demand.
          </p>
        </div>

        {/* Dashboard Selector Tabs */}
        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => setActiveTab('sites')}
            className={`px-6 py-3 rounded-lg font-mono text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center gap-2 ${
              activeTab === 'sites'
                ? 'bg-brand-yellow text-brand-slate shadow-lg shadow-brand-yellow/10'
                : 'bg-slate-900 text-gray-400 hover:text-white border border-slate-800'
            }`}
          >
            <Cpu className="w-4 h-4" />
            Active Sites telemetry
          </button>
          <button
            onClick={() => setActiveTab('safety')}
            className={`px-6 py-3 rounded-lg font-mono text-xs uppercase tracking-widest font-bold transition-all duration-300 flex items-center gap-2 ${
              activeTab === 'safety'
                ? 'bg-brand-yellow text-brand-slate shadow-lg shadow-brand-yellow/10'
                : 'bg-slate-900 text-gray-400 hover:text-white border border-slate-800'
            }`}
          >
            <HeartPulse className="w-4 h-4" />
            Safety Metrics log
          </button>
        </div>

        {/* Main Console Box */}
        <div className="bg-slate-950/80 backdrop-blur-md rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-2xl">
          
          {/* Console Top Header status */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 mb-6 gap-4">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-xs tracking-wider text-gray-300 uppercase">
                Active Satellite Pipeline: FEED_OK
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[10px] text-gray-400">
              <RefreshCw className="w-3.5 h-3.5 text-brand-yellow animate-spin" />
              <span>Telemetry Auto-Synced (Last check: {lastUpdated})</span>
            </div>
          </div>

          {activeTab === 'sites' ? (
            /* Active Sites HUD display */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {sites.map((site) => (
                <div
                  key={site.id}
                  className="bg-slate-900 border border-slate-800 hover:border-slate-700 p-6 rounded-xl space-y-5 text-left transition-all duration-300"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-display font-extrabold text-base text-white">
                        {site.name}
                      </h4>
                      <span className="font-mono text-[9px] text-gray-400">
                        {site.location}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-brand-yellow/10 text-brand-yellow font-mono text-[9px] uppercase font-bold tracking-wider">
                      {site.status}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono text-[10px] text-gray-400">
                      <span>Total Structural Completion</span>
                      <span className="text-white font-bold">{site.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-brand-yellow h-1.5 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${site.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Telemetry data readouts */}
                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-800/80 font-mono text-[10px] text-gray-400">
                    <div className="space-y-1">
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3 text-brand-yellow" /> WORKFORCE
                      </span>
                      <span className="text-white font-bold block text-xs">{site.workforce} active</span>
                    </div>
                    
                    <div className="space-y-1">
                      <span className="flex items-center gap-1">
                        <CloudSun className="w-3 h-3 text-brand-yellow" /> ENVIRONMENT
                      </span>
                      <span className="text-white font-bold block text-xs">{site.temperature}</span>
                    </div>

                    <div className="col-span-2 space-y-1 pt-1">
                      <span className="flex items-center gap-1">
                        <ShieldAlert className="w-3 h-3 text-brand-yellow" /> CONTINUOUS SAFETY AUDIT
                      </span>
                      <span className="text-white font-bold block text-xs flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {site.lastSafetyAudit}
                      </span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            /* Safety Metrics Log */
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {safetyMetrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-900 border border-slate-800 p-5 rounded-xl text-left space-y-2 hover:border-slate-700 transition-colors"
                  >
                    <span className="font-sans text-xs text-gray-400 uppercase tracking-widest block font-bold">
                      {metric.label}
                    </span>
                    <div className="font-mono font-black text-2xl sm:text-3xl text-brand-yellow">
                      {metric.value}
                    </div>
                    <span className="font-mono text-[9px] text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded block w-fit font-bold uppercase tracking-wider">
                      {metric.change}
                    </span>
                  </div>
                ))}
              </div>

              {/* Zero-harm commitment paragraph */}
              <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-xl text-left flex flex-col md:flex-row items-center gap-6 justify-between">
                <div className="space-y-1">
                  <h4 className="font-display font-extrabold text-base text-white">
                    Our Zero-Harm Cultural Mandate
                  </h4>
                  <p className="font-sans text-xs text-gray-400 max-w-2xl leading-relaxed">
                    At BuildMaster, safety is not a regulatory box to be checked; it is our primary architectural mandate. All field employees, managers, and structural directors maintain continuous authority to stop execution at any site instantly if safety tolerances drift.
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="px-4 py-2 bg-slate-800 text-white rounded font-mono text-xs">
                    EMR Score: <span className="text-brand-yellow font-bold">0.08</span>
                  </div>
                  <div className="px-4 py-2 bg-slate-800 text-white rounded font-mono text-xs">
                    OSHA Level: <span className="text-brand-yellow font-bold">VPP Star</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Console disclaimer at the bottom */}
          <div className="mt-8 pt-4 border-t border-slate-800 flex items-center gap-1.5 font-mono text-[9px] text-gray-500 justify-start">
            <span>DISCLAIMER: Live progress data is subject to microwave signal relays in high-density urban zones. Verified schedules update weekly.</span>
          </div>

        </div>

      </div>
    </section>
  );
}
