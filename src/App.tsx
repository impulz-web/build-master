import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Projects from './components/Projects';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Estimator from './components/Estimator';
import Dashboard from './components/Dashboard';
import Leadership from './components/Leadership';
import TestimonialsPartners from './components/TestimonialsPartners';
import SafetyCareers from './components/SafetyCareers';
import FAQContact from './components/FAQContact';
import Footer from './components/Footer';
import FloatingWidgets from './components/FloatingWidgets';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden selection:bg-brand-yellow selection:text-brand-slate">
      {/* 1. Sticky Navigation */}
      <Navbar />

      {/* Main Landing Sections */}
      <main>
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Company Statistics */}
        <Stats />

        {/* 4. Our Services */}
        <Services />

        {/* 5. Featured Projects & Before/After Slider */}
        <Projects />

        {/* 6. Why Choose BuildMaster */}
        <WhyChooseUs />

        {/* 7. Construction Process Interactive Timeline */}
        <Process />

        {/* Extra Premium Features: Construction Cost Estimator */}
        <Estimator />

        {/* Extra Premium Features: Live Project Progress & Safety Metrics Dashboard */}
        <Dashboard />

        {/* 8. Meet Our Leadership */}
        <Leadership />

        {/* 9. Testimonials & 10. Certifications & Partners */}
        <TestimonialsPartners />

        {/* 11. Safety Commitment & 12. Careers Recruitment */}
        <SafetyCareers />

        {/* 13. FAQ & 14. Contact Quote Proposal */}
        <FAQContact />
      </main>

      {/* 15. Final CTA & 16. Footer */}
      <Footer />

      {/* Extra Premium Features: Floating Widgets */}
      <FloatingWidgets />
    </div>
  );
}
