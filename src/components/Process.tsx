import React, { useState } from 'react';
import { PhoneCall, DraftingCompass, HardHat, ClipboardCheck, Key, Check, Clock, Users, FileText } from 'lucide-react';

interface TimelineStep {
  number: string;
  title: string;
  icon: React.ReactNode;
  shortDesc: string;
  duration: string;
  personnel: string;
  deliverable: string;
  details: string;
}

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const steps: TimelineStep[] = [
    {
      number: '01',
      title: 'Consultation',
      icon: <PhoneCall className="w-5 h-5" />,
      shortDesc: 'Initial feasibility analysis, soil quality review, zoning compliance exploration, and outline bidding estimates.',
      duration: '1 - 2 Weeks',
      personnel: 'Senior Estimator & Geotechnical Specialist',
      deliverable: 'Preliminary Site Feasibility & Cost Framework',
      details: 'We begin by studying your site plans, municipal zoning restrictions, environmental constraints, and structural expectations. This step clarifies absolute physical constraints before any architecture is committed.'
    },
    {
      number: '02',
      title: 'Planning & Design',
      icon: <DraftingCompass className="w-5 h-5" />,
      shortDesc: 'Developing complete 3D BIM Level 3 modeling, architectural blueprint alignment, and itemized material schedules.',
      duration: '4 - 8 Weeks',
      personnel: 'Chief Architect, Structural Engineer, & BIM Analyst',
      deliverable: 'Complete 3D BIM Model & Structural Blueprints',
      details: 'Our licensed engineers draft advanced 3D BIM models to perform electronic stress loads, thermal efficiency simulations, and structural collision tests (clash-detection). This eliminates 98% of potential field design errors.'
    },
    {
      number: '03',
      title: 'Construction',
      icon: <HardHat className="w-5 h-5" />,
      shortDesc: 'On-site execution, foundation excavation, structural steel framing, and pouring high-performance concrete slabs.',
      duration: 'Depends on Scope',
      personnel: 'Site Superintendent, Crane Operators, & Tradesmen',
      deliverable: 'Erected Structure & Utility Grid Integration',
      details: 'The actual physical phase. We mobilize heavy machinery, maintain deep safety protocols, and build the physical asset following strict municipal tolerances. This phase is monitored in real-time on our digital telemetry boards.'
    },
    {
      number: '04',
      title: 'Inspection',
      icon: <ClipboardCheck className="w-5 h-5" />,
      shortDesc: 'Rigorous 3rd-party engineering audits, material tensile testing, electrical safety certification, and occupancy permits.',
      duration: '2 - 3 Weeks',
      personnel: 'Quality Control Auditor & City Inspectors',
      deliverable: 'Structural Integrity Certification & Occupancy Permit',
      details: 'Safety and quality assurance are validated. Every weld, concrete cylinder test, and air filtration flow is cross-verified against American Building Code standards to ensure absolute durability and compliance.'
    },
    {
      number: '05',
      title: 'Project Handover',
      icon: <Key className="w-5 h-5" />,
      shortDesc: 'Final client walk-through, transfer of digital as-built blueprints, operation manual delivery, and warranty activation.',
      duration: '1 Week',
      personnel: 'Project Manager & Client Operations Team',
      deliverable: 'Operational Keys, O&M Manuals, & Warranty Docs',
      details: 'We hand over the physical keys along with complete digital O&M manuals, maintenance schedules, and as-built architectural layouts. Our relationship continues with structural warranties and post-occupancy support.'
    }
  ];

  return (
    <section id="process" className="py-24 bg-gray-50 relative border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="font-mono text-xs font-bold text-brand-yellow uppercase tracking-widest px-3 py-1 bg-slate-200 text-brand-slate rounded-full mb-3">
            Workflow
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-slate tracking-tight leading-tight">
            OUR COMPREHENSIVE TIMELINE
          </h2>
          <div className="h-1 w-20 bg-brand-yellow mt-4 mb-4" />
          <p className="font-sans text-sm sm:text-base text-gray-500">
            We follow an institutional, multi-step construction checklist to ensure projects move flawlessly from conceptual blueprint drawings to certified structure handovers.
          </p>
        </div>

        {/* Interactive Timeline Tabs */}
        <div className="relative flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Left Side: Timeline Steps Menu */}
          <div className="w-full lg:w-5/12 space-y-4">
            {steps.map((step, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`w-full text-left p-6 rounded-xl border transition-all duration-300 flex items-start gap-4 ${
                  activeStep === idx
                    ? 'bg-brand-slate text-white border-brand-yellow shadow-xl translate-x-1 lg:translate-x-2'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:shadow-md'
                }`}
              >
                <div
                  className={`p-3 rounded-lg font-mono text-sm font-bold transition-colors ${
                    activeStep === idx
                      ? 'bg-brand-yellow text-brand-slate'
                      : 'bg-slate-100 text-brand-slate'
                  }`}
                >
                  {step.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-gray-400 font-bold uppercase">
                      PHASE {step.number}
                    </span>
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded uppercase font-bold ${
                        activeStep === idx ? 'bg-slate-800 text-brand-yellow' : 'bg-slate-100 text-gray-500'
                      }`}
                    >
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base mt-1">
                    {step.title}
                  </h3>
                  <p
                    className={`font-sans text-xs mt-2 leading-relaxed ${
                      activeStep === idx ? 'text-gray-300' : 'text-gray-500'
                    }`}
                  >
                    {step.shortDesc}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Right Side: Step Deep-Dive Panel */}
          <div className="w-full lg:w-7/12 bg-white rounded-2xl border border-gray-200 p-8 shadow-xl relative overflow-hidden text-left lg:sticky lg:top-24">
            {/* Background pattern decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-6">
              <span className="font-display font-black text-5xl text-slate-100 leading-none select-none">
                PHASE {steps[activeStep].number}
              </span>
              <div className="h-8 w-px bg-gray-200" />
              <h3 className="font-display font-extrabold text-2xl text-brand-slate">
                {steps[activeStep].title} Deep-Dive
              </h3>
            </div>

            <p className="font-sans text-sm sm:text-base text-gray-600 leading-relaxed mb-8 border-b border-gray-100 pb-6">
              {steps[activeStep].details}
            </p>

            {/* Micro details panel */}
            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              <div className="flex flex-col gap-1 bg-slate-50 p-4 rounded-xl border border-gray-100">
                <span className="flex items-center gap-1 font-mono text-[9px] text-gray-400 uppercase tracking-widest font-bold">
                  <Clock className="w-3.5 h-3.5 text-brand-yellow" /> TIMELINE
                </span>
                <span className="font-sans font-bold text-xs text-brand-slate mt-1">
                  {steps[activeStep].duration}
                </span>
              </div>
              
              <div className="flex flex-col gap-1 bg-slate-50 p-4 rounded-xl border border-gray-100">
                <span className="flex items-center gap-1 font-mono text-[9px] text-gray-400 uppercase tracking-widest font-bold">
                  <Users className="w-3.5 h-3.5 text-brand-yellow" /> PERSONNEL
                </span>
                <span className="font-sans font-bold text-xs text-brand-slate mt-1 leading-snug">
                  {steps[activeStep].personnel}
                </span>
              </div>

              <div className="flex flex-col gap-1 bg-slate-50 p-4 rounded-xl border border-gray-100">
                <span className="flex items-center gap-1 font-mono text-[9px] text-gray-400 uppercase tracking-widest font-bold">
                  <FileText className="w-3.5 h-3.5 text-brand-yellow" /> DELIVERABLE
                </span>
                <span className="font-sans font-bold text-xs text-brand-slate mt-1 leading-snug">
                  {steps[activeStep].deliverable}
                </span>
              </div>
            </div>

            {/* Structural standards checklist */}
            <div className="space-y-3">
              <h4 className="font-display font-bold text-xs text-brand-slate uppercase tracking-wider">
                Phase Quality Safeguards
              </h4>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <div className="p-0.5 rounded-full bg-amber-100 text-brand-yellow">
                    <Check className="w-3 h-3 font-bold" />
                  </div>
                  <span>100% compliant with IBC standards</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <div className="p-0.5 rounded-full bg-amber-100 text-brand-yellow">
                    <Check className="w-3 h-3 font-bold" />
                  </div>
                  <span>Subject to random safety audits</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <div className="p-0.5 rounded-full bg-amber-100 text-brand-yellow">
                    <Check className="w-3 h-3 font-bold" />
                  </div>
                  <span>Full digital records on BIM dashboard</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <div className="p-0.5 rounded-full bg-amber-100 text-brand-yellow">
                    <Check className="w-3 h-3 font-bold" />
                  </div>
                  <span>Environmentally conscious waste sorting</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
