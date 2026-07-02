import React, { useState } from 'react';
import { HardHat, Linkedin, Facebook, Twitter, Youtube, ArrowRight, Send } from 'lucide-react';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsSubmitted, setNewsSubmitted] = useState(false);

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsSubmitted(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setNewsSubmitted(false);
    }, 2500);
  };

  return (
    <footer className="bg-slate-950 text-white relative">
      
      {/* 15. Final CTA Banner (Integration Section) */}
      <div className="relative border-t-2 border-slate-900 bg-slate-950 overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        {/* Background diagonal slashes to look like construction architectural schematics */}
        <div className="absolute inset-y-0 right-0 w-1/3 opacity-10 pointer-events-none hidden lg:block">
          <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 100 -50 L -200 450 M 200 -50 L -100 450 M 300 -50 L 0 450" stroke="currentColor" strokeWidth="20" />
          </svg>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          <span className="font-mono text-xs font-black text-slate-950 bg-brand-yellow px-3 py-1.5 inline-block uppercase tracking-[0.2em]">
            PARTNER WITH BUILDMASTER
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase leading-[0.9] max-w-3xl mx-auto">
            READY TO LAY THE GROUNDWORK <br />FOR YOUR NEXT LANDMARK?
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Whether you are expanding a corporate headquarters complex or initiating heavy-civil water works, our licensed engineers are ready to draft the itemized cost estimates.
          </p>
          <div className="pt-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-brand-yellow hover:bg-white text-slate-950 hover:text-slate-950 border border-slate-900 font-mono font-black uppercase tracking-wider px-8 py-4 rounded-none transition-colors text-xs"
            >
              REQUEST FREE STRUCTURAL QUOTE
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </a>
          </div>
        </div>
      </div>

      {/* 16. Footer Columns & Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 border-t border-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12 items-start">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <a href="#home" className="flex items-center gap-2 group text-white">
              <div className="p-2 bg-brand-yellow text-slate-950 rounded-none transition-transform duration-200">
                <HardHat className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-lg tracking-tight leading-none text-white">
                  BUILD<span className="text-brand-yellow">MASTER</span>
                </span>
                <span className="font-mono text-[8px] text-slate-400 tracking-widest uppercase leading-none mt-1">
                  CONSTRUCTION
                </span>
              </div>
            </a>
            
            <p className="font-sans text-xs text-slate-400 leading-relaxed max-w-sm">
              BuildMaster Construction is a national leader in commercial, heavy civil, and advanced industrial design-build execution. Providing durability, seismic certification, and zero-injury standards since 2001.
            </p>

            {/* Social Icons */}
            <div className="flex gap-2">
              {[
                { icon: <Linkedin className="w-4 h-4" />, href: 'https://linkedin.com' },
                { icon: <Facebook className="w-4 h-4" />, href: 'https://facebook.com' },
                { icon: <Twitter className="w-4 h-4" />, href: 'https://twitter.com' },
                { icon: <Youtube className="w-4 h-4" />, href: 'https://youtube.com' }
              ].map((soc, i) => (
                <a
                  key={i}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-slate-900 border border-slate-800 hover:border-brand-yellow hover:bg-brand-yellow hover:text-slate-950 text-slate-400 rounded-none transition-colors duration-200"
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Col 1 (Services) */}
          <div className="lg:col-span-2 text-left space-y-4">
            <h4 className="font-mono font-black text-xs uppercase tracking-widest text-white">
              DIVISIONS
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#services" className="hover:text-brand-yellow transition-colors font-medium">Residential Build</a></li>
              <li><a href="#services" className="hover:text-brand-yellow transition-colors font-medium">Commercial Towers</a></li>
              <li><a href="#services" className="hover:text-brand-yellow transition-colors font-medium">Industrial Plants</a></li>
              <li><a href="#services" className="hover:text-brand-yellow transition-colors font-medium">Civil Infrastructure</a></li>
              <li><a href="#services" className="hover:text-brand-yellow transition-colors font-medium">Seismic Retrofitting</a></li>
            </ul>
          </div>

          {/* Links Col 2 (Projects) */}
          <div className="lg:col-span-2 text-left space-y-4">
            <h4 className="font-mono font-black text-xs uppercase tracking-widest text-white">
              LANDMARKS
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#projects" className="hover:text-brand-yellow transition-colors font-medium">Vanguard Tower</a></li>
              <li><a href="#projects" className="hover:text-brand-yellow transition-colors font-medium">Aethera Luxury Condos</a></li>
              <li><a href="#projects" className="hover:text-brand-yellow transition-colors font-medium">Austin Retail Galleria</a></li>
              <li><a href="#projects" className="hover:text-brand-yellow transition-colors font-medium">Bio-Medical Hospital</a></li>
              <li><a href="#projects" className="hover:text-brand-yellow transition-colors font-medium">Monongahela Bridge</a></li>
            </ul>
          </div>

          {/* News Col */}
          <div className="lg:col-span-4 text-left space-y-4">
            <h4 className="font-mono font-black text-xs uppercase tracking-widest text-white">
              BLUEPRINTS DISPATCH
            </h4>
            <p className="font-sans text-xs text-slate-400 leading-normal">
              Sign up to receive monthly insights regarding global construction supply chain trends, steel commodity rates, and structural safety guidelines.
            </p>

            {newsSubmitted ? (
              <span className="block font-mono text-[10px] text-emerald-400 font-bold bg-emerald-400/10 border border-emerald-500/30 p-3 rounded-none">
                ✓ DISPATCH CONTEXT BOUND SECURELY
              </span>
            ) : (
              <form onSubmit={handleNewsSubmit} className="flex gap-2">
                <input
                  required
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-xs px-3.5 py-2.5 rounded-none flex-grow text-white placeholder-slate-500 focus:outline-none focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow"
                  placeholder="name@organization.com"
                />
                <button
                  type="submit"
                  className="bg-brand-yellow text-slate-950 px-4 py-2.5 border border-slate-950 rounded-none hover:bg-white hover:text-slate-950 transition-colors flex items-center justify-center"
                  aria-label="Submit newsletter"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Legal & Accreditations */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <span>© {new Date().getFullYear()} BuildMaster Construction Inc. All Rights Reserved.</span>
            <span className="text-slate-800">|</span>
            <a href="#faq" className="hover:text-brand-yellow transition-colors">Terms of Use</a>
            <span className="text-slate-800">|</span>
            <a href="#faq" className="hover:text-brand-yellow transition-colors">Privacy Policy</a>
            <span className="text-slate-800">|</span>
            <a href="#faq" className="hover:text-brand-yellow transition-colors">LEED Disclosure</a>
          </div>
          
          <div className="font-mono text-[9px] text-slate-500">
            Registered Professional Corporation: #C-29001-WA
          </div>
        </div>

      </div>

    </footer>
  );
}
