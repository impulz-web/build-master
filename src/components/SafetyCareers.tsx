import React, { useState } from 'react';
import { OpenPosition } from '../types';
import { ShieldCheck, HardHat, Leaf, GraduationCap, Award, CheckCircle2, MapPin, Briefcase, X, Sparkles } from 'lucide-react';

export default function SafetyCareers() {
  const [selectedJob, setSelectedJob] = useState<OpenPosition | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const openJobs: OpenPosition[] = [
    {
      title: 'Senior Estimator - Commercial Division',
      department: 'Pre-construction & Estimating',
      location: 'Seattle, WA / Hybrid',
      type: 'Full-Time (Salaried)',
      experience: '8+ Years'
    },
    {
      title: 'Structural BIM Modeler (Level 3)',
      department: 'Engineering & Design',
      location: 'Chicago, IL / Office',
      type: 'Full-Time',
      experience: '5+ Years'
    },
    {
      title: 'Senior Site Superintendent',
      department: 'Field Operations',
      location: 'Austin, TX / On-Site',
      type: 'Full-Time',
      experience: '10+ Years'
    }
  ];

  const benefits = [
    'Comprehensive health, dental, and structural hazard insurance plans.',
    '401(k) matching up to 6% with immediate vesting privileges.',
    'Continuous OSHA safety certifications & fully funded university courses.',
    'Modern fleet vehicle stipend and computational high-performance laptops.'
  ];

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setSelectedJob(null);
    }, 2500);
  };

  return (
    <section id="careers" className="py-24 bg-white relative border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20 text-left">
          <div>
            <span className="font-mono text-xs font-bold text-brand-yellow uppercase tracking-widest px-3 py-1 bg-slate-100 rounded-full mb-3 inline-block">
              Safety First
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-slate tracking-tight leading-tight">
              SAFETY COMMITMENT & ENVIRONMENTAL CULTURE
            </h2>
            <div className="h-1 w-20 bg-brand-yellow mt-4 mb-4" />
          </div>
          <p className="font-sans text-sm sm:text-base text-gray-500">
            BuildMaster operates on a strict zero-incident goal. We run daily on-site safety toolbox sessions, mandate continuous OSHA certifications, and prioritize sustainable low-waste construction workflows. We actively work toward preserving local ecosystems while delivering robust high-rises.
          </p>
        </div>

        {/* Safety Commitments Display */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-24">
          
          <div className="p-6 bg-slate-50 border border-gray-200 rounded-xl space-y-3 text-left">
            <div className="p-3 bg-brand-slate text-brand-yellow rounded-lg w-fit">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold text-sm text-brand-slate">
              Zero-Harm Culture
            </h4>
            <p className="font-sans text-xs text-gray-500 leading-relaxed">
              Every worker, engineer, and field manager holds full executive stop-work authorization to immediately halt operations if safety metrics drift.
            </p>
          </div>

          <div className="p-6 bg-slate-50 border border-gray-200 rounded-xl space-y-3 text-left">
            <div className="p-3 bg-brand-slate text-brand-yellow rounded-lg w-fit">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold text-sm text-brand-slate">
              Rigorous Worker Training
            </h4>
            <p className="font-sans text-xs text-gray-500 leading-relaxed">
              Continuous mandatory training on structural welding safety, deep rigging loads, high-climb lines, and hazardous materials containment audits.
            </p>
          </div>

          <div className="p-6 bg-slate-50 border border-gray-200 rounded-xl space-y-3 text-left">
            <div className="p-3 bg-brand-slate text-brand-yellow rounded-lg w-fit">
              <Leaf className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold text-sm text-brand-slate">
              Eco-Responsibility
            </h4>
            <p className="font-sans text-xs text-gray-500 leading-relaxed">
              We sort and recycle 85% of active concrete and wood debris on site. We align material transportation logs to minimize carbon output.
            </p>
          </div>

          <div className="p-6 bg-slate-50 border border-gray-200 rounded-xl space-y-3 text-left">
            <div className="p-3 bg-brand-slate text-brand-yellow rounded-lg w-fit">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold text-sm text-brand-slate">
              Quality Assurance
            </h4>
            <p className="font-sans text-xs text-gray-500 leading-relaxed">
              All physical steel beams, post-tension concrete cables, and core foundations undergo third-party structural stress diagnostics before load-bearing.
            </p>
          </div>

        </div>

        {/* Careers Block */}
        <div className="bg-brand-slate rounded-2xl border border-slate-800 p-8 sm:p-12 text-white">
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Left Column: Recruitment pitch & benefits */}
            <div className="lg:col-span-5 text-left space-y-6">
              <span className="font-mono text-[10px] font-bold text-brand-yellow uppercase tracking-widest block">
                Build With Us
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                JOIN A TEAM OF ELITE CRAFTSMEN
              </h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed">
                We are always seeking licensed professional engineers, estimators, and master crane operators. If you hold a standard of excellence, work with safety at the forefront, and want to participate in monumental multi-million dollar sites, explore our roles.
              </p>

              <div className="space-y-3 pt-2">
                <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest block font-bold">
                  EMPLOYEE PRIVILEGES
                </span>
                {benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-gray-300 leading-tight">
                    <CheckCircle2 className="w-4 h-4 text-brand-yellow flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Open Positions */}
            <div className="lg:col-span-7 space-y-4">
              <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block text-left font-bold mb-2">
                ACTIVE RECRUITMENTS
              </span>
              {openJobs.map((job, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-xl text-left flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:border-brand-yellow/40 transition-colors duration-200"
                >
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-base text-white">
                      {job.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-3 text-gray-400 text-xs font-mono">
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-brand-yellow" /> {job.department}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-brand-yellow" /> {job.location}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedJob(job)}
                    className="w-full sm:w-auto bg-brand-yellow text-brand-slate font-sans font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg hover:bg-amber-500 transition-colors whitespace-nowrap text-center"
                  >
                    Apply Now
                  </button>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

      {/* Careers Application Modal Overlay */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-200 max-w-md w-full relative p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200 text-left">
            
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-brand-slate hover:bg-slate-100 transition-colors"
              aria-label="Close career modal"
            >
              <X className="w-5 h-5" />
            </button>

            {formSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="inline-flex p-3 bg-emerald-100 text-emerald-600 rounded-full mb-2">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-display font-extrabold text-lg text-brand-slate">
                  APPLICATION FILED
                </h3>
                <p className="font-sans text-xs text-gray-500">
                  Thank you for submitting! Our recruitment and credentials division will review your files and contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest block font-bold mb-1">
                    APPLYING FOR
                  </span>
                  <h3 className="font-display font-bold text-lg text-brand-slate">
                    {selectedJob.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-mono text-gray-400 mt-1">
                    <span>{selectedJob.location}</span>
                    <span>•</span>
                    <span>Requires {selectedJob.experience} exp.</span>
                  </div>
                </div>

                <div className="h-px bg-gray-100 my-2" />

                {/* Form fields */}
                <div className="space-y-3">
                  <div>
                    <label className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">
                      Full Legal Name
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-xs sm:text-sm font-sans focus:outline-none focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-xs sm:text-sm font-sans focus:outline-none focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow"
                      placeholder="jane@company.com"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">
                      PE / SE Registration # (Optional)
                    </label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-xs sm:text-sm font-sans focus:outline-none focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow"
                      placeholder="e.g. #9821-PE"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">
                      Cover Summary & Professional Experience
                    </label>
                    <textarea
                      required
                      rows={3}
                      className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-xs sm:text-sm font-sans focus:outline-none focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow"
                      placeholder="Describe your previous commercial structures worked on..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-slate hover:bg-slate-800 text-white font-sans font-bold text-xs uppercase tracking-wider py-4 rounded-lg transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4 text-brand-yellow" />
                  Submit Qualifications Resume
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </section>
  );
}
