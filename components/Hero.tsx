import React from 'react';

const Hero: React.FC = () => {
  const scrollToInquiry = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden bg-slate-950">
      {/* Background Image */}
      <img 
        src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1920" 
        alt="Premium Apple MacBook Pro - Sales and Expert Service at Tech Serve" 
        className="absolute inset-0 h-full w-full object-cover object-center opacity-40 mix-blend-luminosity"
      />
      
      {/* Dynamic Color Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 via-transparent to-indigo-900/40"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950/80"></div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white">
        <div className="animate-fade-in-up w-full max-w-7xl mx-auto">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-1.5 backdrop-blur-md border border-blue-500/20">
            <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-200">
              MacBook Repair & Sales Expert
            </span>
          </div>
          
          <h1 className="mb-8 text-5xl font-black tracking-tighter sm:text-7xl md:text-[110px] lg:text-[140px] xl:text-[160px] leading-none uppercase whitespace-nowrap">
            Tech <span className="text-blue-500">Serve</span>
          </h1>
          
          <p className="mx-auto mb-10 max-w-2xl text-lg font-medium leading-relaxed text-slate-300 sm:text-xl md:text-2xl">
            Your destination for <span className="text-white">MacBook sales, repairs, and software support</span>. 
            Get genuine iPhones at the best prices with expert technical care.
          </p>
          
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
            <button 
              onClick={scrollToInquiry}
              className="rounded-full primary-gradient px-10 py-4 text-xs font-black uppercase tracking-widest text-white transition-all hover:scale-105 shadow-xl shadow-blue-500/30"
            >
              Get a Quote
            </button>
            <a 
              href="#products" 
              className="group flex items-center gap-2 text-sm font-black uppercase tracking-widest text-white hover:text-blue-400 transition-colors"
            >
              View MacBook Inventory
              <svg 
                className="h-4 w-4 transition-transform group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          
          <p className="mt-16 text-sm font-black uppercase tracking-[0.2em] text-blue-400/60">Genuine Apple Products & Professional Repair</p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Explore Our Services</span>
        <div className="h-10 w-[2px] bg-gradient-to-b from-blue-500/40 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;