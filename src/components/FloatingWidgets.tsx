import React, { useState, useEffect } from 'react';
import { HardHat, X, ChevronRight, Calendar, MessageSquare, PhoneCall, ShieldCheck } from 'lucide-react';

export default function FloatingWidgets() {
  const [isWidgetOpen, setIsWidgetOpen] = useState(false);
  const [activeMessage, setActiveMessage] = useState<string>(
    'Hello! Welcome to the BuildMaster Portal. Select a division path to explore our current heavy project backlogs or schedule a consult.'
  );
  const [showStickyMobile, setShowStickyMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky mobile quote button only after scrolling 400px
      if (window.scrollY > 400) {
        setShowStickyMobile(true);
      } else {
        setShowStickyMobile(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const selectWidgetOption = (option: string) => {
    if (option === 'backlogs') {
      setActiveMessage(
        'CURRENT BACKLOG STATUS: High-rise commercial divisions have active slots commencing Sept 2026. Industrial warehouses can break ground within 30 days.'
      );
    } else if (option === 'emergency') {
      setActiveMessage(
        'EMERGENCY LINE ACTIVE: Call 1-800-555-0100 for immediate site structural remediation dispatch. Our on-duty PE is on stand-by.'
      );
    } else if (option === 'estimation') {
      setActiveMessage(
        'ESTIMATION ALIGNMENT: To secure standard AIA open-book billing templates, complete the Cost Estimator module or scroll to the Quote proposal form below.'
      );
    } else {
      setActiveMessage('Let us know how we can coordinate your structural steel or heavy concrete scope.');
    }
  };

  return (
    <>
      {/* 1. Floating Consultation Widget (Bottom-Right on Desktop/Tablet) */}
      <div className="fixed bottom-6 right-6 z-50 hidden sm:block">
        {isWidgetOpen ? (
          /* Expanded Consultation HUD */
          <div className="w-80 bg-white rounded-xl border border-gray-200 shadow-2xl p-5 text-left animate-in fade-in slide-in-from-bottom-5 duration-200">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-gray-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-brand-slate text-brand-yellow rounded-md">
                  <HardHat className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs text-brand-slate uppercase leading-none">
                    Engineering Desk
                  </h4>
                  <span className="font-mono text-[8px] text-emerald-500 font-bold uppercase tracking-wider block mt-1">
                    ● ACTIVE STREAM
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsWidgetOpen(false)}
                className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-brand-slate transition-colors"
                aria-label="Close desk assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Conversation text area */}
            <p className="font-sans text-[11px] text-gray-600 bg-slate-50 p-3 rounded-lg border border-gray-100 leading-relaxed mb-4">
              {activeMessage}
            </p>

            {/* Conversational selections */}
            <div className="space-y-2">
              <span className="font-mono text-[8px] text-gray-400 uppercase tracking-widest font-bold block">
                INQUIRE DIRECTLY
              </span>
              
              <button
                onClick={() => selectWidgetOption('backlogs')}
                className="w-full text-left p-2.5 bg-slate-100 hover:bg-brand-slate hover:text-white rounded-lg text-[10px] font-sans font-semibold text-brand-slate transition-all flex items-center justify-between"
              >
                <span>Check site backlog times</span>
                <ChevronRight className="w-3.5 h-3.5 text-brand-yellow" />
              </button>

              <button
                onClick={() => selectWidgetOption('estimation')}
                className="w-full text-left p-2.5 bg-slate-100 hover:bg-brand-slate hover:text-white rounded-lg text-[10px] font-sans font-semibold text-brand-slate transition-all flex items-center justify-between"
              >
                <span>Inquire on Estimating limits</span>
                <ChevronRight className="w-3.5 h-3.5 text-brand-yellow" />
              </button>

              <button
                onClick={() => selectWidgetOption('emergency')}
                className="w-full text-left p-2.5 bg-amber-50 hover:bg-amber-100 rounded-lg text-[10px] font-sans font-bold text-amber-700 transition-all flex items-center justify-between border border-amber-200"
              >
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Site emergency dispatch
                </span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Direct Dial CTA */}
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <a
                href="tel:+18005550199"
                className="flex items-center gap-1 text-[11px] font-mono font-bold text-brand-slate hover:text-brand-yellow transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-brand-yellow" /> Call 1-800-555-0199
              </a>
              <span className="font-mono text-[8px] text-gray-400">Response: 3m</span>
            </div>

          </div>
        ) : (
          /* Minimised speech button */
          <button
            onClick={() => setIsWidgetOpen(true)}
            className="flex items-center gap-2 bg-brand-slate hover:bg-slate-800 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 group border border-slate-800"
            aria-label="Open engineering desk"
          >
            <div className="relative">
              <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-emerald-400" />
              <MessageSquare className="w-5 h-5 text-brand-yellow" />
            </div>
            <span className="font-display font-bold text-xs uppercase tracking-wider pr-1">
              Engineer Consult
            </span>
          </button>
        )}
      </div>

      {/* 2. Sticky Mobile Quote Button (Only on Mobile screens, slides in at bottom) */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 sm:hidden transform transition-transform duration-300 border-t border-slate-800/80 bg-brand-slate p-3.5 flex justify-between items-center ${
          showStickyMobile ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex flex-col text-left">
          <span className="font-display font-extrabold text-[11px] text-white tracking-tight uppercase leading-none">
            BUILDMASTER ACTIVE
          </span>
          <span className="font-mono text-[9px] text-brand-yellow mt-0.5 leading-none">
            EMR: 0.08 • OSHA Star
          </span>
        </div>
        <a
          href="#contact"
          className="bg-brand-yellow text-brand-slate text-xs uppercase font-extrabold px-5 py-2.5 rounded-lg active:bg-amber-500 transition-colors shadow-lg"
        >
          Request Quote
        </a>
      </div>
    </>
  );
}
