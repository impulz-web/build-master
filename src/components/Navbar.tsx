import React, { useState, useEffect } from 'react';
import { HardHat, Menu, X, ArrowRight, Phone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Process', href: '#process' },
    { name: 'Estimator', href: '#estimator' },
    { name: 'Dashboard', href: '#dashboard' },
    { name: 'About', href: '#about' },
    { name: 'Careers', href: '#careers' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md border-b border-slate-200 py-2'
          : 'bg-white/95 backdrop-blur-sm border-b border-slate-100 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group text-slate-900">
            <div className="w-8 h-8 bg-brand-yellow flex items-center justify-center font-black text-slate-900 transition-transform duration-300 group-hover:scale-110">
              BM
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-lg tracking-tighter leading-none text-slate-900 uppercase">
                BUILDMASTER<span className="text-brand-yellow italic font-black">.</span>
              </span>
              <span className="font-mono text-[8px] text-slate-400 tracking-widest uppercase leading-none mt-1">
                CONSTRUCTION
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans font-extrabold text-[11px] uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Contact & CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+18005550199"
              className="flex items-center gap-2 font-mono text-xs text-slate-500 hover:text-slate-900 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-yellow" />
              <span>1-800-555-0199</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-brand-yellow hover:bg-slate-900 hover:text-white text-slate-900 font-sans font-extrabold text-xs uppercase tracking-wider px-6 py-2.5 rounded-none border border-slate-900 transition-all duration-200"
            >
              Request Quote
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href="#contact"
              className="bg-brand-yellow text-brand-slate text-xs uppercase font-extrabold px-3 py-2 rounded-none border border-slate-900 transition-colors hover:bg-slate-900 hover:text-white"
            >
              Quote
            </a>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-none text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-white border-l border-slate-200 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '64px', height: 'calc(100vh - 64px)' }}
      >
        <div className="px-6 py-8 flex flex-col justify-between h-full overflow-y-auto">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-display font-black text-base text-slate-800 hover:text-brand-yellow uppercase tracking-wider border-b border-slate-100 pb-2"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="mt-8 border-t border-slate-200 pt-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                Direct Inquiry
              </span>
              <a
                href="tel:+18005550199"
                className="flex items-center gap-2 text-lg font-mono text-slate-900 hover:text-brand-yellow font-bold"
              >
                <Phone className="w-4 h-4 text-brand-yellow" />
                1-800-555-0199
              </a>
            </div>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="w-full text-center bg-brand-yellow text-slate-900 font-sans font-extrabold uppercase tracking-wider py-4 rounded-none border border-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
            >
              Request Free Quote
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
