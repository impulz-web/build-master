import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin, Mail, Clock, Phone, ShieldAlert, Send, CheckCircle2 } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQContact() {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'commercial',
    area: '',
    timeline: 'normal',
    notes: ''
  });

  const toggleFAQ = (index: number) => {
    setOpenFAQIndex(openFAQIndex === index ? null : index);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: 'commercial',
        area: '',
        timeline: 'normal',
        notes: ''
      });
    }, 3000);
  };

  const faqs: FAQItem[] = [
    {
      question: 'How do I request a construction quote?',
      answer: 'You can request a quote by completing our online estimator or contact form above. Our pre-construction planning team will review your project parameters, zoning regulations, and soil surveys to deliver an itemized structural budget outline within 3-5 business days.'
    },
    {
      question: 'What are your average project timelines?',
      answer: 'Timelines vary based on scale and zoning. A typical custom residential build takes 12 to 24 months, whereas class-A commercial towers or advanced industrial plants span 18 to 36 months. We utilize Primavera P6 tracking to guarantee strict on-time handover.'
    },
    {
      question: 'Is BuildMaster Construction licensed and insured?',
      answer: 'Yes. BuildMaster maintains full national general contracting licenses, SE/PE engineering accreditations, and is backed by a $50 million comprehensive commercial general liability insurance policy, along with statutory workers compensation bounds.'
    },
    {
      question: 'Do you offer a structural warranty?',
      answer: 'Absolutely. Every commercial and residential structure we deliver is backed by our signature 10-Year Post-Occupancy Structural Integrity Warranty, alongside statutory mechanical, electrical, and plumbing guarantees conforming to state code.'
    },
    {
      question: 'What structural materials do you use?',
      answer: 'We source high-grade American structural steel, 6000+ PSI reinforced post-tension concrete, and low-E insulated double-glazed glass facades. All material batches undergo tensile testing to ensure compliance with seismic loading boundaries.'
    },
    {
      question: 'How do you incorporate sustainable building practices?',
      answer: 'As an active USGBC member, we integrate LEED-certified building envelopes, geothermal thermal grids, smart lighting automation, and recycle over 85% of physical site debris during demolition and execution phases.'
    },
    {
      question: 'What payment schedules do you support?',
      answer: 'We operate under open-book AIA (American Institute of Architects) billing methods. Payments are structured as monthly progress billings tied directly to verified milestones (e.g., foundation sign-off, framing handover, interior lock-up).'
    },
    {
      question: 'Can you handle fast-tracked projects?',
      answer: 'Yes. For high-importance commercial or logistics hubs, we can coordinate double-shift field logistics and pre-fabricated curtain-wall assemblies to compress timelines by up to 25%, while preserving zero-incident safety ratings.'
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white relative border-t-2 border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* FAQ Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24 items-start">
          
          {/* FAQ Left Title Column */}
          <div className="text-left space-y-4 lg:sticky lg:top-24">
            <span className="font-mono text-xs font-black text-slate-900 bg-brand-yellow px-3 py-1 inline-block uppercase tracking-[0.2em]">
              SUPPORT CORE • INFORMATION DIRECTORY
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">
              FREQUENTLY ASKED <br />QUESTIONS
            </h2>
            <p className="font-sans text-xs sm:text-sm text-slate-500 max-w-md leading-relaxed mt-4">
              Review standard inquiries regarding our structural warranties, payment milestones, material specifications, and regulatory licensing bounds.
            </p>
            
            <div className="p-6 bg-slate-950 text-white rounded-none border-2 border-slate-900 space-y-3 mt-6 max-w-md">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-brand-yellow" />
                <h4 className="font-display font-black text-xs uppercase tracking-wider text-white">
                  24/7 OPERATIONS EMERGENCY LINE
                </h4>
              </div>
              <p className="font-sans text-[11px] text-slate-400 leading-relaxed">
                Are you a current municipal representative or field inspector experiencing site emergency conditions? Contact our technical response team directly:
              </p>
              <a
                href="tel:+18005550100"
                className="block font-mono text-xs text-brand-yellow font-black uppercase tracking-widest hover:text-white"
              >
                FIELD HOTLINE: 1-800-555-0100
              </a>
            </div>
          </div>

          {/* FAQ Accordion Side */}
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFAQIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-none overflow-hidden transition-colors hover:border-slate-400"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full text-left p-5 flex justify-between items-center gap-4 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display font-black text-xs uppercase tracking-wider text-slate-950">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-brand-yellow flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-brand-yellow flex-shrink-0" />
                    )}
                  </button>

                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-[500px] border-t border-slate-200 p-5 bg-slate-50' : 'max-h-0'
                    } overflow-hidden`}
                  >
                    <p className="font-sans text-xs text-slate-600 leading-relaxed text-left">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Contact and Quote Request Section */}
        <div id="contact" className="grid lg:grid-cols-12 gap-12 pt-12 border-t border-slate-200 items-start">
          
          {/* Left Column: Office Contacts & Blueprint Styled Map */}
          <div className="lg:col-span-5 text-left space-y-8">
            <div className="space-y-3">
              <span className="font-mono text-xs font-black text-brand-yellow bg-slate-900 px-3 py-1 inline-block uppercase tracking-[0.2em]">
                OFFICE COORDINATES
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">
                VISIT THE BUILDMASTER HQ
              </h3>
              <p className="font-sans text-xs text-slate-500 leading-relaxed mt-2">
                Our central planning directors coordinate international logistics, site audits, and bid submittals directly from our downtown Seattle offices.
              </p>
            </div>

            {/* Fictional office metadata */}
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 border border-slate-900 bg-slate-950 text-brand-yellow flex items-center justify-center rounded-none flex-shrink-0 font-bold">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-black text-xs uppercase tracking-wider text-slate-900">
                    HEADQUARTERS ADDRESS
                  </h4>
                  <p className="font-sans text-xs text-slate-500 mt-1">
                    500 Fourth Avenue, Suite 1200, Seattle, WA 98104
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 border border-slate-900 bg-slate-950 text-brand-yellow flex items-center justify-center rounded-none flex-shrink-0 font-bold">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-black text-xs uppercase tracking-wider text-slate-900">
                    STANDARD BUSINESS HOURS
                  </h4>
                  <p className="font-sans text-xs text-slate-500 mt-1 leading-relaxed">
                    Monday - Friday: 07:00 AM - 05:00 PM (PST) <br />
                    Saturday: Site Audits Only | Sunday: Closed
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 border border-slate-900 bg-slate-950 text-brand-yellow flex items-center justify-center rounded-none flex-shrink-0 font-bold">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-black text-xs uppercase tracking-wider text-slate-900">
                    ELECTRONIC INQUIRIES
                  </h4>
                  <p className="font-sans text-xs text-slate-500 mt-1 leading-relaxed">
                    Bidding: <span className="font-mono text-xs text-slate-900 font-bold">bids@buildmastercon.com</span> <br />
                    Employment: <span className="font-mono text-xs text-slate-900 font-bold">careers@buildmastercon.com</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Blueprint Styled Map Placeholder */}
            <div className="space-y-2 pt-2">
              <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest block font-bold">
                HQ LOCATION VECTOR SCHEMATIC
              </span>
              <div className="relative aspect-video rounded-none bg-slate-950 border-2 border-slate-900 flex flex-col justify-center items-center overflow-hidden p-6 text-center">
                {/* Visual mesh blueprint background lines */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="grid-map" width="30" height="30" patternUnits="userSpaceOnUse">
                        <circle cx="15" cy="15" r="1" fill="currentColor" stroke="none" />
                        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid-map)" />
                  </svg>
                </div>

                <div className="relative z-10 flex flex-col items-center gap-3">
                  <div className="relative">
                    <span className="absolute -inset-1 rounded-none bg-brand-yellow animate-ping opacity-60" />
                    <div className="relative w-10 h-10 bg-brand-yellow text-slate-900 border border-slate-900 rounded-none flex items-center justify-center font-bold">
                      <MapPin className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <h5 className="font-display font-black text-[10px] uppercase tracking-wider text-white">
                      BUILDMASTER TOWER
                    </h5>
                    <p className="font-mono text-[8px] text-slate-400 mt-1 uppercase font-bold tracking-wider">
                      SEATTLE CIVIC CENTRE COORD <br />
                      LAT: 47.6062° N / LON: 122.3321° W
                    </p>
                  </div>
                </div>

                {/* Simulated streets overlay */}
                <div className="absolute bottom-2 left-2 right-2 flex justify-between font-mono text-[8px] text-slate-600 font-bold uppercase">
                  <span>MARION ST.</span>
                  <span>4TH AVENUE GRID</span>
                  <span>COLUMBIA ST.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: High-End Quote Application Form */}
          <div className="lg:col-span-7 bg-white border-2 border-slate-900 rounded-none p-6 sm:p-8 shadow-xl text-left relative">
            
            {formSubmitted ? (
              <div className="text-center py-16 space-y-4">
                <div className="inline-flex w-14 h-14 bg-emerald-100 border border-emerald-500 text-emerald-600 rounded-none items-center justify-center font-bold">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-black text-lg text-slate-900 uppercase tracking-tight">
                  QUOTE PROPOSAL RECEIVED
                </h3>
                <p className="font-sans text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                  Thank you! Our heavy estimating division is processing your parameters. We will perform a preliminary zoning and soil feasibility scan and follow up within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <h3 className="font-display font-black text-lg text-slate-900 uppercase tracking-tight leading-none">
                    INITIATE ARCHITECTURAL PROPOSAL
                  </h3>
                  <p className="font-sans text-[11px] text-slate-400 mt-2">
                    Input your targeted square footage and build classification to mobilize our engineering estimation teams.
                  </p>
                </div>

                <div className="h-px bg-slate-200" />

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest font-black mb-1">
                      Contact Name
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-none border border-slate-300 text-xs font-sans focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest font-black mb-1">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-none border border-slate-300 text-xs font-sans focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                      placeholder="jane@organization.com"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest font-black mb-1">
                      Phone Number
                    </label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-none border border-slate-300 text-xs font-sans focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                      placeholder="+1 (555) 0199"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest font-black mb-1">
                      Project Classification
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-none border border-slate-300 text-xs font-sans bg-white focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                    >
                      <option value="residential">Residential Development</option>
                      <option value="commercial">Commercial Buildings</option>
                      <option value="industrial">Industrial Facilities</option>
                      <option value="civil">Heavy Civil Infrastructure</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest font-black mb-1">
                      Est. Footprint (SQ FT)
                    </label>
                    <input
                      required
                      type="number"
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-none border border-slate-300 text-xs font-sans focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                      placeholder="e.g. 25000"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest font-black mb-1">
                      Targeted Logistics Delivery
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-none border border-slate-300 text-xs font-sans bg-white focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                    >
                      <option value="normal">Standard Delivery (Milestone bound)</option>
                      <option value="fast">Fast-Track Speed (+15% Logistics)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest font-black mb-1">
                    Structural Scope Notes & Soil Survey Info
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-none border border-slate-300 text-xs font-sans focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                    placeholder="Describe building layout, targeted height, seismic loading thresholds..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-yellow hover:bg-slate-900 text-slate-900 hover:text-white border-2 border-slate-900 font-mono font-black text-xs uppercase tracking-widest py-4 rounded-none transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Request Materials Cost Outline
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
