import React from 'react';
import { ShieldCheck, Truck, Leaf, Clock, Coins, UserCheck } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <UserCheck className="w-6 h-6 text-brand-yellow" />,
      title: 'Licensed Engineers',
      desc: 'Our staff consists exclusively of SE, PE, and LEED certified engineers with a combined 150+ years of structural experience across complex municipal, commercial, and heavy-industrial zoning regulations.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-yellow" />,
      title: 'Certified Safety Standards',
      desc: 'We operate under a strict, self-imposed Zero-Harm Culture. Our safety frameworks exceed OSHA guidelines, resulting in our industry-low 0.08 EMR rating and hundreds of consecutive safe days.'
    },
    {
      icon: <Truck className="w-6 h-6 text-brand-yellow" />,
      title: 'Modern Equipment Fleet',
      desc: 'We own and maintain a fleet of tier-4 computerized heavy machinery, including high-capacity tower cranes, grade-guiding excavators, and automated concrete boom pumps to ensure technical speed.'
    },
    {
      icon: <Leaf className="w-6 h-6 text-brand-yellow" />,
      title: 'Sustainable Construction',
      desc: 'Pioneers in eco-conscious building. We specialize in circular building materials, smart thermal envelopes, net-zero waste management on-site, and helping clients secure prestigious LEED Gold & Platinum certification.'
    },
    {
      icon: <Clock className="w-6 h-6 text-brand-yellow" />,
      title: 'On-Time Delivery Guarantee',
      desc: 'With rigorous Primavera P6 micro-scheduling and 3D BIM clash-detection, we identify and resolve logistical conflicts long before ground breaking, leading to our 99.8% on-schedule project handover track record.'
    },
    {
      icon: <Coins className="w-6 h-6 text-brand-yellow" />,
      title: 'Transparent Pricing',
      desc: 'No hidden premiums or unexpected change-orders. Our detailed pre-construction material calculations provide fully itemized bidding costs, backed by locked open-book contractor accounting standards.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="font-mono text-xs font-bold text-brand-yellow uppercase tracking-widest px-3 py-1 bg-slate-100 rounded-full mb-3">
            Our Advantage
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-slate tracking-tight leading-tight">
            WHY BLUE-CHIP CLIENTS CHOOSE US
          </h2>
          <div className="h-1 w-20 bg-brand-yellow mt-4 mb-4" />
          <p className="font-sans text-sm sm:text-base text-gray-500">
            We do not compromise. We deliver structural security, meticulous budget adherence, and bulletproof safety standards for projects that hold massive municipal and commercial importance.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="p-8 bg-slate-50 hover:bg-white border border-gray-100 hover:border-brand-yellow/50 rounded-xl hover:shadow-xl transition-all duration-300 flex flex-col gap-4 text-left group"
            >
              <div className="p-3 bg-brand-slate text-brand-yellow rounded-lg w-fit transition-transform duration-300 group-hover:scale-110">
                {feat.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-brand-slate mb-2">
                  {feat.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Short safety summary banner inside Why Choose Us */}
        <div className="mt-16 p-6 sm:p-8 bg-brand-slate rounded-xl border border-slate-800 text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h4 className="font-display font-bold text-lg text-white">
              Need to coordinate a complex structural scope?
            </h4>
            <p className="font-sans text-xs text-gray-400 max-w-2xl">
              Our engineering team is ready to analyze your site soil logs, environmental impact constraints, and seismic loading targets to draft an itemized structural proposal.
            </p>
          </div>
          <a
            href="#contact"
            className="w-full md:w-auto text-center bg-brand-yellow hover:bg-amber-500 text-brand-slate font-sans font-bold uppercase tracking-wider px-6 py-3.5 rounded-lg transition-colors text-xs whitespace-nowrap"
          >
            Connect With Our Engineers &rarr;
          </a>
        </div>

      </div>
    </section>
  );
}
