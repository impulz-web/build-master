import React, { useState } from 'react';
import { Project } from '../types';
import { Building2, MapPin, Calendar, Layers, Eye, ArrowLeftRight, ChevronRight, Check } from 'lucide-react';

export default function Projects() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 'corp-hq',
      name: 'Vanguard Corporate Headquarters',
      category: 'Commercial',
      location: 'Seattle, WA',
      year: 2024,
      description: 'A 45-story steel and glass skyscraper featuring high-efficiency double-glazed low-E facades, integrated rainwater harvesting, and Level 3 seismic dampers.',
      imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=85',
      metrics: [
        { label: 'Square Footage', value: '1.2M SQ FT' },
        { label: 'Concrete Volume', value: '45,000 YD³' },
        { label: 'Steel Weight', value: '12,500 TONS' },
        { label: 'LEED Rating', value: 'Platinum' }
      ]
    },
    {
      id: 'luxury-apts',
      name: 'Aethera Luxury Residence Tower',
      category: 'Residential',
      location: 'Miami, FL',
      year: 2023,
      description: 'Ultra-luxury oceanside condominium consisting of 180 residences, post-tensioned floor slabs, high-impact wind-resistant framing, and geothermal infinity pool decks.',
      imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=85',
      metrics: [
        { label: 'Structure Height', value: '380 FT' },
        { label: 'Units Completed', value: '180 Suites' },
        { label: 'Wind Tolerance', value: 'Cat-5 rated' },
        { label: 'Pool Volume', value: '120,000 GAL' }
      ]
    },
    {
      id: 'shop-mall',
      name: 'Austin Galleria Retail Complex',
      category: 'Commercial',
      location: 'Austin, TX',
      year: 2022,
      description: 'A 3-level glass-domed retail experience featuring a single-span geometric spaceframe dome, polished concrete flooring, and dynamic lighting automation.',
      imageUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=85',
      metrics: [
        { label: 'Footprint Area', value: '850K SQ FT' },
        { label: 'Dome Span', value: '310 FT Free-Span' },
        { label: 'Retail Outlets', value: '145 Stores' },
        { label: 'Solar Capacity', value: '1.5 MW' }
      ]
    },
    {
      id: 'hosp-complex',
      name: 'Providence Bio-Medical Hospital',
      category: 'Commercial',
      location: 'Denver, CO',
      year: 2023,
      description: 'High-tech medical complex built with medical-grade sterile HVAC zones, heavy shielding vaults for MRI systems, and redundant disaster-resilient power infrastructure.',
      imageUrl: 'https://images.unsplash.com/photo-1586773860418-d3b3de97e663?auto=format&fit=crop&w=800&q=85',
      metrics: [
        { label: 'Bed Capacity', value: '450 Beds' },
        { label: 'Backup Power', value: '3x 2MW Gen' },
        { label: 'Air Exchange', value: '32 cycles/hr' },
        { label: 'Concrete Thickness', value: '4 FT Vaults' }
      ]
    },
    {
      id: 'hwy-bridge',
      name: 'Monongahela River Bridge',
      category: 'Civil',
      location: 'Pittsburgh, PA',
      year: 2021,
      description: 'A post-tensioned concrete segmental bridge launching across a navigable river. Completed on-time with zero marine traffic blockages.',
      imageUrl: 'https://images.unsplash.com/photo-1508847154043-be12a3b4d6c1?auto=format&fit=crop&w=800&q=85',
      metrics: [
        { label: 'Bridge Length', value: '2,450 FT' },
        { label: 'Load Rating', value: 'HS20-44' },
        { label: 'Deep Piles', value: '32 River Shafts' },
        { label: 'Post-Tension', value: '2,800 Tendons' }
      ]
    },
    {
      id: 'mfg-plant',
      name: 'Apex Automotive Giga-Factory',
      category: 'Industrial',
      location: 'Chicago, IL',
      year: 2024,
      description: 'Heavy industrial assembly plant with high-tolerance flat flooring (FM1 standards), integrated overhead heavy gantry tracks, and an on-site electric substation.',
      imageUrl: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=85',
      metrics: [
        { label: 'Slab Flatness', value: 'FF 80 / FL 60' },
        { label: 'Power Draw', value: '45 MW Substation' },
        { label: 'Gantry Capacity', value: '50 TON Cranes' },
        { label: 'Bay Spacing', value: '80 x 80 FT Grid' }
      ]
    }
  ];

  const categories = ['All', 'Commercial', 'Residential', 'Industrial', 'Civil'];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section id="projects" className="py-24 bg-white relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-16 max-w-3xl">
          <span className="font-mono text-xs font-black text-slate-900 bg-brand-yellow px-3 py-1 inline-block mb-4 uppercase tracking-[0.2em]">
            PORTFOLIO • FEATURED BLUE CHIP PROJECTS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">
            COMPLETED CONTRACTS
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-500 mt-4 max-w-2xl leading-relaxed">
            Explore our architectural achievements. We transform concrete, structural steel, and design blueprints into highly functional, multi-million dollar assets that endure.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-none font-mono text-[10px] uppercase tracking-widest font-black transition-colors ${
                activeCategory === cat
                  ? 'bg-slate-900 text-brand-yellow border border-slate-900'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white border border-slate-200 rounded-none overflow-hidden transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-video overflow-hidden bg-slate-950 border-b border-slate-200">
                  <img
                    src={project.imageUrl}
                    alt={project.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 px-2 py-0.5 bg-slate-900 text-brand-yellow font-mono text-[8px] uppercase tracking-widest font-black border border-slate-800">
                    {project.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[9px] uppercase mb-2 font-bold tracking-wider">
                    <MapPin className="w-3.5 h-3.5 text-brand-yellow" />
                    <span>{project.location}</span>
                    <span>•</span>
                    <Calendar className="w-3.5 h-3.5 text-brand-yellow" />
                    <span>{project.year}</span>
                  </div>
                  <h3 className="font-display font-black text-sm uppercase tracking-wider text-slate-900 mb-2.5">
                    {project.name}
                  </h3>
                  <p className="font-sans text-xs text-slate-500 leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-50 hover:bg-brand-yellow text-slate-900 border border-slate-200 hover:border-slate-900 font-mono font-black text-[10px] uppercase tracking-wider py-3 rounded-none transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-brand-yellow" />
                  VIEW COMPLETED SPECIFICATIONS
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Before & After comparison slider container */}
        <div className="bg-slate-950 rounded-none border-2 border-slate-900 p-8 sm:p-12 text-white relative overflow-hidden">
          {/* Back grid overlay for high density HUD feel */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <pattern id="slider-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#slider-grid)" />
            </svg>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left side text */}
            <div className="lg:col-span-5 space-y-5 text-left">
              <span className="font-mono text-[10px] font-black text-brand-yellow uppercase tracking-[0.2em] block">
                SITE METAMORPHOSIS COMPARISON
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tighter uppercase leading-[0.9]">
                RECONSTRUCTING <br />THE FUTURE
              </h3>
              <p className="font-sans text-xs text-slate-400 leading-relaxed">
                Experience our revitalization capabilities. Drag the slider to compare a dilapidated 1970s chemical plant shell with our fully engineered, state-of-the-art modern manufacturing facility featuring Level 4 seismic reinforcement and positive-pressure clean rooms.
              </p>
              
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <div className="w-4 h-4 border border-brand-yellow bg-brand-yellow/15 text-brand-yellow flex items-center justify-center font-mono font-bold text-[9px] mt-0.5">
                    ✓
                  </div>
                  <span className="text-slate-300 font-medium">Old brownfield site completely remediated and stabilized.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <div className="w-4 h-4 border border-brand-yellow bg-brand-yellow/15 text-brand-yellow flex items-center justify-center font-mono font-bold text-[9px] mt-0.5">
                    ✓
                  </div>
                  <span className="text-slate-300 font-medium">Replaced with 10,000 psi reinforced post-tension slabs.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <div className="w-4 h-4 border border-brand-yellow bg-brand-yellow/15 text-brand-yellow flex items-center justify-center font-mono font-bold text-[9px] mt-0.5">
                    ✓
                  </div>
                  <span className="text-slate-300 font-medium">High-efficiency solar array added to generate 1.2MW power.</span>
                </div>
              </div>
            </div>

            {/* Right side interactive slider */}
            <div className="lg:col-span-7">
              <div className="relative w-full aspect-[16/10] bg-slate-900 rounded-none overflow-hidden border border-slate-800 shadow-2xl select-none">
                
                {/* AFTER IMAGE (Base Image) */}
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85"
                  alt="After construction"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute bottom-4 right-4 bg-emerald-500 border border-emerald-600 text-white font-mono text-[8px] uppercase font-black tracking-widest px-2.5 py-1.5 rounded-none shadow-lg z-20">
                  AFTER: Modern Facility
                </div>

                {/* BEFORE IMAGE (Cropped overlay) */}
                <div
                  className="absolute inset-y-0 left-0 overflow-hidden z-10 pointer-events-none"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1200&q=85"
                    alt="Before construction"
                    referrerPolicy="no-referrer"
                    className="absolute inset-y-0 left-0 h-full object-cover max-w-none"
                    style={{ width: '100%', height: '100%' }}
                  />
                </div>
                <div
                  className="absolute bottom-4 left-4 bg-amber-500 border border-amber-600 text-slate-900 font-mono text-[8px] uppercase font-black tracking-widest px-2.5 py-1.5 rounded-none shadow-lg z-20"
                  style={{ opacity: sliderPosition > 15 ? 1 : 0, transition: 'opacity 0.2s' }}
                >
                  BEFORE: Legacy Shell
                </div>

                {/* SLIDER CONTROLLER HANDLE */}
                <div
                  className="absolute top-0 bottom-0 z-30 w-1 bg-brand-yellow cursor-ew-resize pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 bg-brand-yellow text-slate-900 rounded-none w-10 h-10 shadow-xl border-2 border-slate-950 flex items-center justify-center font-mono font-black text-xs">
                    ⇔
                  </div>
                </div>

                {/* Invisible HTML range input for touch & mouse controls */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={handleSliderChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
                  aria-label="Before and after comparison slider"
                />

              </div>
              <div className="flex items-center justify-center gap-1.5 font-mono text-[9px] text-slate-400 mt-4 uppercase font-bold tracking-wider">
                <span>Use your mouse or touch to slide the bar left and right</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Project details overlay modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs">
          <div className="bg-white rounded-none shadow-2xl border-4 border-slate-900 max-w-3xl w-full max-h-[90vh] overflow-y-auto relative p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200 text-left">
            
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-1.5 border border-slate-300 rounded-none text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Close project details"
            >
              <XIcon className="w-4 h-4" />
            </button>

            {/* Title Block */}
            <div className="mb-6 border-b-2 border-slate-200 pb-4">
              <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest block font-black mb-1">
                COMPLETED BLUEPRINT SPECIFICATION PORTFOLIO
              </span>
              <h3 className="font-display font-black text-xl uppercase text-slate-900">
                {selectedProject.name}
              </h3>
              <div className="flex flex-wrap items-center gap-2 text-slate-500 font-mono text-[10px] mt-2 uppercase font-bold">
                <span>{selectedProject.category}</span>
                <span>•</span>
                <span>{selectedProject.location}</span>
                <span>•</span>
                <span>Handover {selectedProject.year}</span>
              </div>
            </div>

            {/* Featured Image inside modal */}
            <div className="aspect-video w-full rounded-none overflow-hidden mb-6 bg-slate-950 border border-slate-900">
              <img
                src={selectedProject.imageUrl}
                alt={selectedProject.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Description */}
            <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
              {selectedProject.description} Our builders collaborated with leading acoustic, environmental, and structural engineering groups to achieve the tightest tolerances possible while meeting complex zoning constraints.
            </p>

            {/* Structural metrics grid */}
            <h4 className="font-mono font-black text-[10px] text-slate-900 uppercase tracking-widest mb-3">
              // TECHNICAL & MATERIAL METRICS DELIVERED
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-none mb-6">
              {selectedProject.metrics.map((metric, index) => (
                <div key={index} className="flex flex-col">
                  <span className="font-mono text-[9px] text-slate-400 uppercase tracking-wider font-black">
                    {metric.label}
                  </span>
                  <span className="font-display font-black text-xs sm:text-sm text-slate-900 mt-1 uppercase">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Close / Action CTAs */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 border border-slate-300 text-xs font-mono font-black uppercase tracking-wider text-slate-500 hover:text-slate-950 hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 bg-brand-yellow text-slate-900 border border-slate-900 text-xs font-mono font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-colors inline-flex items-center justify-center gap-1.5"
              >
                CONSULT ON SIMILAR SCOPE &rarr;
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}

// Simple custom inline helper SVG X icon
function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={props.className}
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}
