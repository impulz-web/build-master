import React from 'react';
import { Testimonial } from '../types';
import { Star, ShieldCheck, Award, HeartHandshake, CheckSquare, Settings } from 'lucide-react';

export default function TestimonialsPartners() {
  const testimonials: Testimonial[] = [
    {
      name: 'Sarah Jenkins',
      company: 'DevCorp Real Estate',
      project: 'Skyline Tower A Complex',
      rating: 5,
      review: 'BuildMaster executed our 45-story commercial tower under budget and two weeks ahead of schedule. Their integrated 3D BIM clash-detection was a game changer, revealing and solving spatial ducting clashes weeks before steel framing was delivered. Their safety record was impeccable.',
      avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&h=200&q=80'
    },
    {
      name: 'Raymond Chang',
      company: 'Apex Logistics Co.',
      project: 'Apex Automotive Giga-Factory',
      rating: 5,
      review: 'We required extremely tight floor flatness tolerances (FM1 standards) for our automated robotic forklifts. BuildMaster delivered flawless concrete slab flooring and coordinated high-voltage electrical grid installation with pristine precision. Highly recommended.',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&h=200&q=80'
    },
    {
      name: 'Dr. Aris Thorne',
      company: 'Providence Medical Group',
      project: 'Bio-Medical Hospital Complex',
      rating: 5,
      review: 'Hospital infrastructure requires specialized negative-pressure sterile zones and zero vibration tolerance in surgical wards. BuildMasters engineering division delivered a resilient structure equipped for long-term municipal service. Incredible communication from start to finish.',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80'
    }
  ];

  const partners = [
    { name: 'Apex Steel Fabrication', logo: 'AST' },
    { name: 'Vanguard Structural Concrete', logo: 'VSC' },
    { name: 'US Green Building Coalition', logo: 'USG' },
    { name: 'OSHA VPP Star Federation', logo: 'OSHA' },
    { name: 'Pacific Heavy Machinery', logo: 'PHM' },
    { name: 'LEED Certified Partner', logo: 'LEED' }
  ];

  return (
    <section className="py-24 bg-gray-50 relative border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Testimonials Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="font-mono text-xs font-bold text-brand-yellow uppercase tracking-widest px-3 py-1 bg-slate-200 text-brand-slate rounded-full mb-3">
            Client Reviews
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-slate tracking-tight leading-tight">
            TRUSTED BY CAPTAINS OF INDUSTRY
          </h2>
          <div className="h-1 w-20 bg-brand-yellow mt-4 mb-4" />
          <p className="font-sans text-sm sm:text-base text-gray-500">
            Read accounts directly from the multi-million dollar capital developers, real estate executives, and medical groups who rely on BuildMaster.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((test, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 p-8 rounded-xl hover:shadow-xl hover:border-brand-yellow/30 transition-all duration-300 flex flex-col justify-between text-left relative group"
            >
              <div className="space-y-4">
                {/* Star rating */}
                <div className="flex gap-1 text-brand-yellow">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-yellow" />
                  ))}
                </div>
                <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed italic">
                  "{test.review}"
                </p>
              </div>

              {/* Client Info */}
              <div className="flex items-center gap-4 mt-8 pt-4 border-t border-gray-100">
                <img
                  src={test.avatarUrl}
                  alt={test.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-display font-bold text-xs sm:text-sm text-brand-slate">
                    {test.name}
                  </h4>
                  <p className="font-sans text-[11px] text-gray-400">
                    {test.company} • <span className="text-brand-yellow font-semibold">{test.project}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications & Partners Logo showcase */}
        <div className="pt-12 border-t border-gray-200">
          <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest block text-center font-bold mb-8">
            ACCERIDITATIONS & INDUSTRY MEMBERSHIPS
          </span>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 items-center justify-items-center opacity-65 hover:opacity-100 transition-opacity duration-300">
            {partners.map((partner, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center p-4 bg-white border border-gray-200 rounded-lg w-full max-w-[140px] shadow-sm hover:border-brand-yellow/40 hover:shadow-md transition-all duration-300"
              >
                {/* Styled geometric monogram logo instead of text */}
                <div className="h-8 w-8 rounded-md bg-brand-slate text-brand-yellow flex items-center justify-center font-mono font-black text-xs mb-1">
                  {partner.logo}
                </div>
                <span className="font-mono text-[8px] font-semibold text-gray-400 uppercase text-center tracking-tight leading-tight block truncate w-full">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
