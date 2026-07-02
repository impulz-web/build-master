import React from 'react';
import { Leader } from '../types';
import { Award, Briefcase, Calendar } from 'lucide-react';

export default function Leadership() {
  const leaders: Leader[] = [
    {
      name: 'Arthur Pendelton',
      position: 'Chief Executive Officer',
      experience: 30,
      expertise: 'Capital Infrastructure & Global Logistics',
      imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=500&q=80'
    },
    {
      name: 'Elena Rostova, PE, SE',
      position: 'Chief Engineering Officer',
      experience: 22,
      expertise: 'Seismic Dampening & Structural Load Modeling',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=500&q=80'
    },
    {
      name: 'Marcus Vance, CSP',
      position: 'VP of Site Operations & Safety',
      experience: 25,
      expertise: 'Hazardous Operations Audits & Incident Prevention',
      imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=500&q=80'
    },
    {
      name: 'David Kim, AIA, LEED AP',
      position: 'Lead Architectural Designer',
      experience: 18,
      expertise: 'LEED-Platinum Building Envelopes & BIM modeling',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=500&q=80'
    }
  ];

  return (
    <section className="py-24 bg-white relative border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="font-mono text-xs font-bold text-brand-yellow uppercase tracking-widest px-3 py-1 bg-slate-100 rounded-full mb-3">
            Our Minds
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-slate tracking-tight leading-tight">
            MEET OUR STRUCTURAL DIRECTORS
          </h2>
          <div className="h-1 w-20 bg-brand-yellow mt-4 mb-4" />
          <p className="font-sans text-sm sm:text-base text-gray-500">
            Backed by decades of field operations, our leadership team directs multi-million dollar budgets with high compliance, modern scheduling tech, and flawless engineering precision.
          </p>
        </div>

        {/* Leadership Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader, index) => (
            <div
              key={index}
              className="bg-slate-50 border border-gray-200 rounded-xl overflow-hidden hover:border-brand-yellow/50 hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Leader Photo */}
              <div className="relative aspect-[4/5] overflow-hidden bg-slate-800">
                <img
                  src={leader.imageUrl}
                  alt={leader.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-3 left-3 bg-brand-slate/90 backdrop-blur-sm px-3 py-1 text-brand-yellow font-mono text-[9px] uppercase font-bold tracking-widest rounded">
                  {leader.experience} Years Experience
                </div>
              </div>

              {/* Leader Details */}
              <div className="p-5 flex-grow flex flex-col justify-between text-left space-y-3">
                <div>
                  <h3 className="font-display font-bold text-base text-brand-slate leading-tight">
                    {leader.name}
                  </h3>
                  <span className="font-sans text-xs font-semibold text-gray-400 block mt-1">
                    {leader.position}
                  </span>
                </div>
                
                <div className="border-t border-gray-200 pt-3 space-y-1 text-left">
                  <span className="font-mono text-[8px] text-gray-400 uppercase tracking-wider font-bold block">
                    Focus Area
                  </span>
                  <p className="font-sans text-xs text-gray-500 leading-tight">
                    {leader.expertise}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
