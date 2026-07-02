import React, { useState } from 'react';
import { Home, Building2, Factory, Hammer, Milestone, ClipboardCheck, X, Clock, Coins, ShieldAlert, Check } from 'lucide-react';

interface ServiceDetail {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: React.ReactNode;
  duration: string;
  averageCost: string;
  safetyLevel: string;
  milestones: string[];
  features: string[];
}

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);

  const services: ServiceDetail[] = [
    {
      id: 'residential',
      title: 'Residential Construction',
      shortDesc: 'Premium custom estates, multi-family housing, and high-rise luxury apartments built with eco-friendly certifications.',
      fullDesc: 'BuildMaster provides end-to-end residential development services, spanning deep foundation digging, framing, premium insulation, sustainable electrical grids, and interior architecture. We collaborate with master-builders to craft durable residential habitats that hold high valuation over decades.',
      icon: <Home className="w-6 h-6" />,
      duration: '12 - 24 Months',
      averageCost: '$2.5M - $15M+',
      safetyLevel: 'Zero Harm Objective',
      milestones: ['Architectural alignment & site excavation', 'Superstructure framing & structural load-testing', 'Advanced HVAC, electrical & plumbing grids', 'High-end interior finishings & final certification'],
      features: ['Net-Zero Energy options', 'Smart Home integrated grids', 'Seismic reinforcement', 'Acoustic soundproofing barriers']
    },
    {
      id: 'commercial',
      title: 'Commercial Buildings',
      shortDesc: 'Acre-spanning corporate headquarters, medical office complexes, retail centers, and mixed-use architectural masterpieces.',
      fullDesc: 'Our commercial building division is equipped to execute complex multi-story structures. We utilize structural steel frames, prefabricated curtain walls, high-efficiency geothermal HVAC, and customized workspace divisions that maximize tenant productivity and spatial ergonomics.',
      icon: <Building2 className="w-6 h-6" />,
      duration: '18 - 36 Months',
      averageCost: '$8.0M - $50M+',
      safetyLevel: 'OSHA VPP Star Level',
      milestones: ['Subgrade structural concrete piling', 'Steel beam column erection & core masonry', 'Curtain wall glazing & facade waterproofing', 'Tenant customization & structural sign-off'],
      features: ['LEED Gold/Platinum credentials', 'Automated building management systems', 'Multi-level basement parking grids', 'Fiber-optic high-speed networking paths']
    },
    {
      id: 'industrial',
      title: 'Industrial Projects',
      shortDesc: 'Specialized manufacturing plants, high-throughput logistics hubs, cleanrooms, and chemical processing facilities.',
      fullDesc: 'Industrial facilities require high-performance tolerances, heavy crane runways, vibrations-controlled flooring, and high-voltage power substations. BuildMaster delivers precise industrial design-build services conforming to strict fire suppression and hazardous materials layouts.',
      icon: <Factory className="w-6 h-6" />,
      duration: '14 - 30 Months',
      averageCost: '$12.0M - $120M+',
      safetyLevel: 'Hazardous Operations Certified',
      milestones: ['Heavy machinery reinforced slab pouring', 'Heavy structural steel & overhead crane placement', 'Pneumatic, steam, and high-voltage power grids', 'Equipment commissioning & pre-operation audits'],
      features: ['Ultra-flat concrete floor slabs (FM1 standard)', 'Blast-proof walls and containment vaults', 'High-efficiency industrial dust filtration', 'Heavy-duty cargo docking stations']
    },
    {
      id: 'renovations',
      title: 'Renovations & Remodeling',
      shortDesc: 'Modern seismic retrofitting, commercial remodeling, spatial restructuring, and premium historical restoration.',
      fullDesc: 'We breathe new commercial life into legacy spaces. Our team handles tenant improvements, complete building facade upgrades, ADA compliance updates, structural steel additions, and energy efficiency retrofits without disrupting active tenant operations.',
      icon: <Hammer className="w-6 h-6" />,
      duration: '3 - 9 Months',
      averageCost: '$500K - $5.0M+',
      safetyLevel: 'Restricted Air Quality Control',
      milestones: ['Non-destructive structural scans', 'Asbestos, lead, & particulate containment', 'Structural updates & new architectural divisions', 'Aesthetic and technical finishes alignment'],
      features: ['Dustless negative-pressure partition walls', 'Historical design preservation matching', 'Seismic structural reinforcements', 'High-efficiency energy-saving retrofits']
    },
    {
      id: 'civil',
      title: 'Civil Engineering',
      shortDesc: 'Multi-lane highway bridges, urban highway configurations, clean water supply networks, and heavy land reclamation.',
      fullDesc: 'BuildMaster Civil operates at the backbone of community development. We construct cast-in-place concrete box girder bridges, retaining walls, large wastewater treatment tanks, and highway flyovers designed for extreme traffic densities and structural lifespans over 75 years.',
      icon: <Milestone className="w-6 h-6" />,
      duration: '24 - 48 Months',
      averageCost: '$15.0M - $200M+',
      safetyLevel: 'Highway Safety Zone Standard',
      milestones: ['Geotechnical survey & deep ground stabilizing', 'Pier, abutment, & pile cap pouring', 'Superstructure girder launching', 'Asphalt paving, drainage & digital utility paths'],
      features: ['Post-tensioned concrete elements', 'Dynamic storm drainage controls', 'High-impact seismic dampeners', 'Corrosion-resistant galvanized rebar grids']
    },
    {
      id: 'management',
      title: 'Project Management',
      shortDesc: 'Comprehensive pre-construction feasibility modeling, BIM, supply chain coordination, and strict safety audits.',
      fullDesc: 'We manage multi-million dollar capital projects from initial blueprint sketches to final handovers. Utilizing Building Information Modeling (BIM) Level 3 and advanced Primavera tracking systems, we keep contractors aligned on strict timelines, budgets, and safety metrics.',
      icon: <ClipboardCheck className="w-6 h-6" />,
      duration: 'Continuous',
      averageCost: 'Retainer / Fee-Based',
      safetyLevel: 'Zero-harm Auditor Standard',
      milestones: ['Feasibility studies & schematic pricing', '3D BIM Clash-detection & subcontractor bidding', 'On-site execution tracking & quality assurance', 'As-built verification & facility management training'],
      features: ['BIM Clash-detection simulations', 'Primavera P6 micro-timeline tracking', 'Real-time project cost accounting dashboard', 'Comprehensive daily safety audit protocol']
    }
  ];

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-16 max-w-3xl">
          <span className="font-mono text-xs font-black text-brand-yellow uppercase tracking-[0.2em] bg-slate-900 px-3 py-1 inline-block mb-4">
            WHAT WE DO • DIVISION CORE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">
            ENGINEERING & <br />CONSTRUCTION SOLUTIONS
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-500 mt-4 max-w-2xl leading-relaxed">
            From pre-construction modeling to complex civil engineering handovers, our divisions operate with extreme precision, modern heavy machinery, and unmatched safety standards.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 bg-slate-100 gap-0">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between p-8 bg-white border-r border-b border-slate-200 rounded-none hover:bg-slate-50 transition-colors duration-200 group"
            >
              <div>
                <div className="w-10 h-10 border border-slate-900 text-slate-900 bg-brand-yellow flex items-center justify-center rounded-none mb-6 font-bold">
                  {service.icon}
                </div>
                <h3 className="font-display font-black text-sm uppercase tracking-wider text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="font-sans text-xs text-slate-500 leading-relaxed mb-6">
                  {service.shortDesc}
                </p>
              </div>

              <button
                onClick={() => setSelectedService(service)}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-black uppercase tracking-wider text-slate-900 hover:text-brand-yellow transition-colors"
              >
                <span>LEARN MORE SPECIFICATIONS</span>
                <span className="text-brand-yellow font-bold">&rarr;</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Learn More Overlay Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs">
          <div className="bg-white rounded-none shadow-2xl border-4 border-slate-900 max-w-3xl w-full max-h-[90vh] overflow-y-auto relative p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-1.5 border border-slate-300 rounded-none text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Close details modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 border-b-2 border-slate-200 pb-5 mb-6">
              <div className="w-12 h-12 bg-slate-900 border border-slate-900 text-brand-yellow flex items-center justify-center rounded-none shadow-md">
                {selectedService.icon}
              </div>
              <div>
                <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest block font-black">
                  BUILDMASTER TECHNICAL SPECIFICATIONS
                </span>
                <h3 className="font-display font-black text-xl uppercase text-slate-900">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            {/* Quick Metrics Dashboard */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 p-4 bg-slate-50 border border-slate-200 rounded-none">
              <div className="flex flex-col">
                <span className="flex items-center gap-1 font-mono text-[9px] text-slate-400 uppercase tracking-wider font-black">
                  <Clock className="w-3.5 h-3.5 text-brand-yellow" /> EST. DURATION
                </span>
                <span className="font-sans font-extrabold text-xs text-slate-900 mt-1 uppercase">
                  {selectedService.duration}
                </span>
              </div>
              <div className="flex flex-col sm:border-l border-slate-200 sm:pl-4">
                <span className="flex items-center gap-1 font-mono text-[9px] text-slate-400 uppercase tracking-wider font-black">
                  <Coins className="w-3.5 h-3.5 text-brand-yellow" /> CAPITAL SCALE
                </span>
                <span className="font-sans font-extrabold text-xs text-slate-900 mt-1 uppercase">
                  {selectedService.averageCost}
                </span>
              </div>
              <div className="flex flex-col sm:border-l border-slate-200 sm:pl-4">
                <span className="flex items-center gap-1 font-mono text-[9px] text-slate-400 uppercase tracking-wider font-black">
                  <ShieldAlert className="w-3.5 h-3.5 text-brand-yellow" /> SAFETY BENCHMARK
                </span>
                <span className="font-sans font-extrabold text-xs text-slate-900 mt-1 uppercase">
                  {selectedService.safetyLevel}
                </span>
              </div>
            </div>

            {/* Body Description */}
            <div className="space-y-4 mb-6">
              <p className="font-sans text-xs sm:text-sm leading-relaxed text-slate-600">
                {selectedService.fullDesc}
              </p>
            </div>

            {/* Features & Milestones Grid */}
            <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
              
              {/* Technical Features */}
              <div>
                <h4 className="font-mono font-black text-[10px] text-slate-900 uppercase tracking-widest mb-3">
                  // CRITICAL CAPABILITIES
                </h4>
                <ul className="space-y-2">
                  {selectedService.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <div className="w-4 h-4 border border-brand-yellow bg-brand-yellow/10 text-slate-900 flex items-center justify-center font-mono font-black text-[9px] mt-0.5">
                        ✓
                      </div>
                      <span className="font-medium text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* standard Phases */}
              <div>
                <h4 className="font-mono font-black text-[10px] text-slate-900 uppercase tracking-widest mb-3">
                  // PROJECT HANDOVER PHASES
                </h4>
                <div className="space-y-3 relative border-l-2 border-slate-900 pl-4">
                  {selectedService.milestones.map((milestone, idx) => (
                    <div key={idx} className="relative text-xs text-slate-600">
                      <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 bg-brand-yellow border border-slate-900" />
                      <span className="block font-black text-[9px] text-slate-400 uppercase font-mono leading-none mb-1">
                        PHASE 0{idx + 1}
                      </span>
                      <span className="font-medium text-slate-700">{milestone}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal CTA */}
            <div className="mt-8 pt-4 border-t border-slate-200 flex flex-col sm:flex-row justify-end gap-3">
              <button
                onClick={() => setSelectedService(null)}
                className="px-5 py-2.5 border border-slate-300 text-xs font-mono font-black uppercase tracking-wider text-slate-500 hover:text-slate-950 hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setSelectedService(null)}
                className="px-5 py-2.5 bg-brand-yellow text-slate-900 border border-slate-900 text-xs font-mono font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-colors inline-flex items-center justify-center gap-1.5"
              >
                DISCUSS THIS DIVISION PROJECT &rarr;
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
