import React, { useState, useEffect } from 'react';
import { Calendar, Briefcase, Users, ThumbsUp } from 'lucide-react';

interface StatItemProps {
  icon: React.ReactNode;
  targetNumber: number;
  suffix: string;
  label: string;
  subLabel: string;
}

function StatItem({ icon, targetNumber, suffix, label, subLabel }: StatItemProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = targetNumber;
    if (start === end) return;

    // determine duration and step
    const totalDuration = 2000; // 2 seconds
    const incrementTime = Math.max(Math.floor(totalDuration / end), 20);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalDuration / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [targetNumber]);

  return (
    <div className={`flex flex-col justify-center p-6 bg-slate-50 border-r border-b sm:border-b-0 border-slate-200 transition-all duration-300 ${targetNumber === 99 ? 'bg-brand-yellow text-slate-900 border-none' : 'text-slate-900'}`}>
      <div className={`font-mono text-xs font-bold uppercase tracking-widest mb-1 ${targetNumber === 99 ? 'text-slate-900/60' : 'text-slate-400'}`}>
        {label}
      </div>
      <div className={`font-display font-black text-3xl sm:text-4xl ${targetNumber === 99 ? 'text-slate-900' : 'text-slate-900'}`}>
        {count}
        {suffix}
      </div>
      <div className={`font-sans text-xs mt-1 leading-snug ${targetNumber === 99 ? 'text-slate-800 font-medium' : 'text-slate-500'}`}>
        {subLabel}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="bg-white border-y-2 border-slate-900 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-slate-200">
          <StatItem
            icon={<Calendar className="w-6 h-6" />}
            targetNumber={25}
            suffix="+"
            label="Years Exp."
            subLabel="Pioneering building methods since 2001."
          />
          <StatItem
            icon={<Briefcase className="w-6 h-6" />}
            targetNumber={850}
            suffix="+"
            label="Projects Done"
            subLabel="Heavy industrial, civil, & commercial landmarks."
          />
          <StatItem
            icon={<Users className="w-6 h-6" />}
            targetNumber={300}
            suffix="+"
            label="Engineers"
            subLabel="Registered professional engineers & builders."
          />
          <StatItem
            icon={<ThumbsUp className="w-6 h-6" />}
            targetNumber={99}
            suffix="%"
            label="Success Rate"
            subLabel="Consistently rated highest in safety & handover."
          />
        </div>
      </div>
    </section>
  );
}
