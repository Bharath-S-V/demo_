import React from 'react';

const ServiceExpertise: React.FC = () => {
  const devices = [
    {
      name: 'MacBook Service',
      models: 'M1 / M2 / M3 & Intel',
      details: ['Performance Optimization', 'Display & Logic Board Repair', 'Battery & Keyboard Replacement'],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      name: 'iPhone Service',
      models: 'All Models Supported',
      details: ['Genuine Screen Replacement', 'High-Health Battery Swaps', 'Software & Network Fixes'],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      name: 'AirPods Service',
      models: 'Pro, Max & Standard',
      details: ['Audio Distortion Fixes', 'Connectivity Restoration', 'Battery & Case Servicing'],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v2a2 2 0 002 2h4a2 2 0 002-2v-2M7 8H3.5a1.5 1.5 0 010-3H7m10 3h3.5a1.5 1.5 0 000-3H17M8 8a4 4 0 118 0v6H8V8z" />
        </svg>
      )
    },
    {
      name: 'iPad Service',
      models: 'Pro, Air & Mini',
      details: ['Digitizer & Display Repair', 'Charging Port Restoration', 'Performance Tuning'],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      name: 'Apple Watch',
      models: 'Series & Ultra',
      details: ['Precision Screen Repair', 'Syncing & OS Debugging', 'Battery Life Restoration'],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      name: 'iMac Service',
      models: 'Desktop Excellence',
      details: ['Extreme Storage Upgrades', 'Cooling System Overhaul', 'Logic Board Component Repair'],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  const USPs = [
    { 
      title: 'Original Parts', 
      desc: '100% Genuine Apple original parts for safety and performance.', 
      accent: 'border-blue-200 bg-blue-50/50',
      iconColor: 'text-blue-600'
    },
    { 
      title: '1 Year Warranty', 
      desc: 'Extended peace of mind with up to 12 months coverage on parts.', 
      accent: 'border-indigo-200 bg-indigo-50/50',
      iconColor: 'text-indigo-600'
    },
    { 
      title: 'Express Repair', 
      desc: '30-minute turnaround for eligible display and battery issues.', 
      accent: 'border-emerald-200 bg-emerald-50/50',
      iconColor: 'text-emerald-600'
    }
  ];

  const scrollToInquiry = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-24 flex flex-col lg:flex-row lg:items-end justify-between gap-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
              <span className="text-[10px] font-black uppercase tracking-widest">Hardware Expertise</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 uppercase tracking-tighter leading-[0.85] mb-8">
              Expertise In <br /><span className="text-blue-600">Apple Service.</span>
            </h2>
            <p className="text-xl text-slate-500 font-medium leading-relaxed">
              Our engineers specialize in the complete Apple device lifecycle. We don't just fix hardware; we restore the seamless experience you expect from Apple.
            </p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={scrollToInquiry}
              className="px-10 py-5 bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-blue-600 transition-all shadow-xl"
            >
              Book Service
            </button>
            <button 
              onClick={scrollToInquiry}
              className="px-10 py-5 border-2 border-slate-900 text-slate-900 font-black text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-slate-900 hover:text-white transition-all"
            >
              Talk to Tech
            </button>
          </div>
        </div>

        {/* Device Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {devices.map((device, idx) => (
            <div 
              key={idx}
              className="group p-10 bg-slate-50 border border-slate-100 rounded-[3rem] hover:bg-white hover:border-blue-500/30 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-blue-600 group-hover:scale-110 group-hover:shadow-lg transition-all duration-500 mb-8 border border-slate-100">
                {device.icon}
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {device.name}
              </h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-8">
                {device.models}
              </p>
              <ul className="space-y-4 mb-10 flex-grow">
                {device.details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-medium text-slate-500 group-hover:text-slate-700">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0"></span>
                    {detail}
                  </li>
                ))}
              </ul>
              <div className="pt-8 border-t border-slate-100 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">Expert Care</span>
                <span className="text-slate-300">→</span>
              </div>
            </div>
          ))}
        </div>

        {/* USP Banners */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {USPs.map((usp, i) => (
            <div key={i} className={`p-10 rounded-[2.5rem] border ${usp.accent} relative overflow-hidden group`}>
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/40 blur-2xl rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
              <h4 className={`text-xl font-black uppercase tracking-widest mb-4 ${usp.iconColor}`}>
                {usp.title}
              </h4>
              <p className="text-sm font-bold text-slate-600 leading-relaxed">
                {usp.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Summary */}
        <div className="mt-24 pt-16 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-md">
            <h4 className="text-2xl font-black uppercase tracking-tight text-slate-900 mb-4">Why Tech Serve?</h4>
            <p className="text-sm font-medium text-slate-500 leading-relaxed">
              Certified technicians, genuine parts, and a relentless focus on fast turnaround times. We are Chennai's premier destination for high-end Apple care.
            </p>
          </div>
          <div className="flex gap-12 items-center">
            <div className="text-center">
              <p className="text-4xl font-black text-slate-900 tracking-tighter">5K<span className="text-blue-600">+</span></p>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Repairs</p>
            </div>
            <div className="w-px h-12 bg-slate-200 hidden md:block"></div>
            <div className="text-center">
              <p className="text-4xl font-black text-slate-900 tracking-tighter">100<span className="text-emerald-500">%</span></p>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Genuine Parts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceExpertise;