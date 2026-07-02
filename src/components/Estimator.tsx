import React, { useState, useEffect } from 'react';
import { Calculator, Coins, Calendar, Wrench, Shield, CheckCircle2 } from 'lucide-react';

export default function Estimator() {
  const [projectType, setProjectType] = useState('commercial');
  const [area, setArea] = useState(25000);
  const [finishLevel, setFinishLevel] = useState('premium');
  const [includeLEED, setIncludeLEED] = useState(true);
  const [includeSeismic, setIncludeSeismic] = useState(false);
  const [includeFastTrack, setIncludeFastTrack] = useState(false);

  // Output States
  const [baseCost, setBaseCost] = useState(0);
  const [addOnCost, setAddOnCost] = useState(0);
  const [managementFee, setManagementFee] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);
  const [estWeeks, setEstWeeks] = useState(0);
  const [estSteelTons, setEstSteelTons] = useState(0);
  const [estConcreteYds, setEstConcreteYds] = useState(0);

  const calculateEstimate = () => {
    // Base Rates per Sq Ft
    let baseRate = 220; // default residential
    if (projectType === 'commercial') baseRate = 310;
    if (projectType === 'industrial') baseRate = 180;
    if (projectType === 'civil') baseRate = 450;

    // Finish Multipliers
    let finishMultiplier = 1.0; // standard
    if (finishLevel === 'premium') finishMultiplier = 1.25;
    if (finishLevel === 'architectural') finishMultiplier = 1.5;

    // Base Cost calculations
    const calculatedBase = area * baseRate * finishMultiplier;

    // Add-on Percentages
    let addOnPercent = 0;
    if (includeLEED) addOnPercent += 0.08;
    if (includeSeismic) addOnPercent += 0.12;
    if (includeFastTrack) addOnPercent += 0.15;

    const calculatedAddOns = calculatedBase * addOnPercent;
    const calculatedMgmt = (calculatedBase + calculatedAddOns) * 0.05; // 5% mgmt fee
    const total = calculatedBase + calculatedAddOns + calculatedMgmt;

    // Estimate project duration (weeks)
    let baseWeeks = Math.ceil(Math.sqrt(area) * 0.25);
    if (projectType === 'civil') baseWeeks *= 1.4;
    if (projectType === 'industrial') baseWeeks *= 0.9;
    if (includeFastTrack) baseWeeks *= 0.8; // faster timeline
    const finalWeeks = Math.max(Math.ceil(baseWeeks), 8);

    // Material formulas
    const steel = Math.ceil(area * 0.015 * (finishLevel === 'architectural' ? 1.2 : 1.0));
    const concrete = Math.ceil(area * 0.05 * (projectType === 'civil' ? 1.4 : 1.0));

    setBaseCost(calculatedBase);
    setAddOnCost(calculatedAddOns);
    setManagementFee(calculatedMgmt);
    setGrandTotal(total);
    setEstWeeks(finalWeeks);
    setEstSteelTons(steel);
    setEstConcreteYds(concrete);
  };

  useEffect(() => {
    calculateEstimate();
  }, [projectType, area, finishLevel, includeLEED, includeSeismic, includeFastTrack]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <section id="estimator" className="py-24 bg-white relative border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <span className="font-mono text-xs font-bold text-brand-yellow uppercase tracking-widest px-3 py-1 bg-slate-100 rounded-full mb-3">
            Budget Planner
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-slate tracking-tight leading-tight">
            CONSTRUCTION COST ESTIMATOR
          </h2>
          <div className="h-1 w-20 bg-brand-yellow mt-4 mb-4" />
          <p className="font-sans text-sm sm:text-base text-gray-500">
            Select your scope specifications to generate an instant technical materials bill and budgetary range. Backed by real market commodity rates.
          </p>
        </div>

        {/* Estimator Interface */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Input Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-6 text-left">
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="w-5 h-5 text-brand-yellow" />
              <h3 className="font-display font-bold text-lg text-brand-slate">
                Scope Parameters
              </h3>
            </div>

            {/* 1. Project Type Selector */}
            <div className="space-y-2">
              <label className="block font-mono text-xs text-gray-500 uppercase tracking-wider font-bold">
                Project Classification
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'residential', label: 'Residential', desc: '$220 /sq.ft' },
                  { id: 'commercial', label: 'Commercial', desc: '$310 /sq.ft' },
                  { id: 'industrial', label: 'Industrial', desc: '$180 /sq.ft' },
                  { id: 'civil', label: 'Heavy Civil', desc: '$450 /sq.ft' }
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setProjectType(t.id)}
                    className={`p-3 rounded-xl border text-center transition-all duration-200 flex flex-col items-center justify-center gap-1 ${
                      projectType === t.id
                        ? 'bg-brand-slate text-white border-brand-yellow shadow-md'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="font-display font-bold text-xs">{t.label}</span>
                    <span className="font-mono text-[9px] text-gray-400 block">{t.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Area Range Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <label className="block font-mono text-xs text-gray-500 uppercase tracking-wider font-bold">
                  Total Planned Footprint
                </label>
                <span className="font-mono text-sm text-brand-slate font-extrabold bg-white px-2.5 py-1 rounded border border-gray-200">
                  {area.toLocaleString()} SQ FT
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="500000"
                step="5000"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full accent-brand-yellow cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-gray-400">
                <span>1,000 SQ FT</span>
                <span>250,000 SQ FT</span>
                <span>500,000 SQ FT</span>
              </div>
            </div>

            {/* 3. Finish Level */}
            <div className="space-y-2">
              <label className="block font-mono text-xs text-gray-500 uppercase tracking-wider font-bold">
                Finish Quality & Tolerance Level
              </label>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { id: 'standard', label: 'Standard Industrial', desc: 'Standard IBC compliance' },
                  { id: 'premium', label: 'Premium Class-A', desc: 'Corporate grade materials (1.25x)' },
                  { id: 'architectural', label: 'Architectural Masterpiece', desc: 'Custom structural steel (1.50x)' }
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFinishLevel(f.id)}
                    className={`p-4 rounded-xl border text-left transition-all duration-200 flex flex-col gap-1 ${
                      finishLevel === f.id
                        ? 'bg-brand-slate text-white border-brand-yellow shadow-md'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="font-display font-bold text-xs">{f.label}</span>
                    <span className="font-sans text-[9px] text-gray-400 leading-normal">{f.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Technical Safeguards (Checkboxes) */}
            <div className="space-y-3 pt-2">
              <label className="block font-mono text-xs text-gray-500 uppercase tracking-wider font-bold">
                Technical Features & Certifications
              </label>
              <div className="grid sm:grid-cols-3 gap-4">
                
                {/* LEED Checkbox */}
                <label className="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-xl cursor-pointer hover:border-brand-yellow/30 select-none">
                  <input
                    type="checkbox"
                    checked={includeLEED}
                    onChange={(e) => setIncludeLEED(e.target.checked)}
                    className="mt-1 accent-brand-yellow"
                  />
                  <div>
                    <span className="font-display font-bold text-xs text-brand-slate block">
                      LEED Gold Green
                    </span>
                    <span className="font-mono text-[9px] text-gray-400 block mt-0.5">
                      +8% (Eco audits)
                    </span>
                  </div>
                </label>

                {/* Seismic Checkbox */}
                <label className="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-xl cursor-pointer hover:border-brand-yellow/30 select-none">
                  <input
                    type="checkbox"
                    checked={includeSeismic}
                    onChange={(e) => setIncludeSeismic(e.target.checked)}
                    className="mt-1 accent-brand-yellow"
                  />
                  <div>
                    <span className="font-display font-bold text-xs text-brand-slate block">
                      Seismic Grade 4
                    </span>
                    <span className="font-mono text-[9px] text-gray-400 block mt-0.5">
                      +12% (Steel frames)
                    </span>
                  </div>
                </label>

                {/* Fast Track Checkbox */}
                <label className="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-xl cursor-pointer hover:border-brand-yellow/30 select-none">
                  <input
                    type="checkbox"
                    checked={includeFastTrack}
                    onChange={(e) => setIncludeFastTrack(e.target.checked)}
                    className="mt-1 accent-brand-yellow"
                  />
                  <div>
                    <span className="font-display font-bold text-xs text-brand-slate block">
                      Fast-Track Speed
                    </span>
                    <span className="font-mono text-[9px] text-gray-400 block mt-0.5">
                      +15% (Double shifts)
                    </span>
                  </div>
                </label>

              </div>
            </div>

          </div>

          {/* Right Side: Price Dashboard / Output Receipt */}
          <div className="lg:col-span-5 bg-brand-slate text-white border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 text-left relative overflow-hidden">
            {/* Ambient wireframe styling overlay */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow/5 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
              <Coins className="w-5 h-5 text-brand-yellow" />
              <h3 className="font-display font-bold text-lg text-white">
                BIM Cost Projection
              </h3>
            </div>

            {/* Calculations Panel */}
            <div className="space-y-4">
              <div className="flex justify-between text-xs font-sans text-gray-400">
                <span>Base Construction Scale:</span>
                <span className="font-mono text-white">{formatCurrency(baseCost)}</span>
              </div>
              
              <div className="flex justify-between text-xs font-sans text-gray-400">
                <span>Engineering & Certifications:</span>
                <span className="font-mono text-white">
                  {addOnCost > 0 ? `+ ${formatCurrency(addOnCost)}` : '$0'}
                </span>
              </div>

              <div className="flex justify-between text-xs font-sans text-gray-400">
                <span>Owner Representation & PM Fee (5%):</span>
                <span className="font-mono text-white">{formatCurrency(managementFee)}</span>
              </div>

              <div className="border-t border-slate-800 my-2 pt-4 flex justify-between items-baseline">
                <span className="font-display font-extrabold text-sm text-brand-yellow">
                  Grand Budget projection:
                </span>
                <span className="font-display font-black text-2xl sm:text-3xl text-white">
                  {formatCurrency(grandTotal)}
                </span>
              </div>
            </div>

            {/* Expected Timelines */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-slate-900 border border-slate-800 rounded-xl my-4">
              <div className="flex flex-col">
                <span className="flex items-center gap-1 font-mono text-[8px] text-gray-400 uppercase tracking-widest font-bold">
                  <Calendar className="w-3 h-3 text-brand-yellow" /> Weeks Est.
                </span>
                <span className="font-sans font-bold text-xs sm:text-sm text-white mt-1">
                  {estWeeks} Weeks
                </span>
              </div>
              <div className="flex flex-col border-l border-slate-800 pl-4">
                <span className="flex items-center gap-1 font-mono text-[8px] text-gray-400 uppercase tracking-widest font-bold">
                  <Wrench className="w-3 h-3 text-brand-yellow" /> Structural Steel
                </span>
                <span className="font-sans font-bold text-xs sm:text-sm text-white mt-1">
                  ~{estSteelTons.toLocaleString()} Tons
                </span>
              </div>
              <div className="flex flex-col border-l border-slate-800 pl-4">
                <span className="flex items-center gap-1 font-mono text-[8px] text-gray-400 uppercase tracking-widest font-bold">
                  <Shield className="w-3 h-3 text-brand-yellow" /> Concrete
                </span>
                <span className="font-sans font-bold text-xs sm:text-sm text-white mt-1">
                  ~{estConcreteYds.toLocaleString()} Yd³
                </span>
              </div>
            </div>

            {/* Note about real accuracy */}
            <div className="text-[10px] font-sans text-gray-400 space-y-2 leading-relaxed bg-slate-900/50 p-4 rounded-xl border border-slate-800">
              <div className="flex items-center gap-1.5 font-bold text-white text-[11px] mb-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-yellow" /> Fully Itemized Bidding Ready
              </div>
              <span>This estimator simulates actual construction pricing margins conforming to the localized US national commodity price index (June 2026). Inquire for official soil sample bidding.</span>
            </div>

            {/* Instant Contact Quote Trigger */}
            <a
              href="#contact"
              className="w-full inline-flex items-center justify-center gap-2 bg-brand-yellow hover:bg-amber-500 text-brand-slate font-sans font-bold uppercase tracking-wider py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-brand-yellow/20 text-xs"
            >
              Request Official Architectural Audit &rarr;
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}
