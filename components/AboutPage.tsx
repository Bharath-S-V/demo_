import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-slate-50 animate-fade-in-up">
      {/* Hero Section */}
      <section className="py-32 border-b border-slate-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-500/5 blur-[120px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-7xl md:text-[160px] font-black tracking-tighter uppercase leading-[0.8] mb-12">
            About <br /><span className="text-blue-600/10">Tech Serve.</span>
          </h1>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-8 leading-tight">
              A modern technology solutions company built to simplify the digital world.
            </h2>
            <p className="text-xl text-slate-500 font-medium leading-relaxed">
              In an era where technology evolves faster than ever, Tech Serve stands as a reliable partner—helping customers choose the right tools and implement the right systems.
            </p>
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-32 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="bg-blue-600 p-3 rounded-[2.5rem] rotate-1 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
                  alt="Our Journey" 
                  className="w-full aspect-square object-cover rounded-[2rem] brightness-90 contrast-110"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-slate-900 text-white rounded-[2rem] flex flex-col items-center justify-center p-8 text-center rotate-[-5deg] shadow-2xl">
                 <p className="text-3xl font-black text-blue-500 mb-1">27</p>
                 <p className="text-[10px] font-black uppercase tracking-[0.2em] leading-tight text-slate-400">Years of <br />Excellence</p>
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 mb-10 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
                <span className="text-[10px] font-black uppercase tracking-widest">Established 1997</span>
              </div>
              <h2 className="text-5xl font-black uppercase tracking-tighter mb-10 text-slate-900">Our <span className="text-blue-600">Journey</span></h2>
              <p className="text-2xl font-bold mb-8 leading-tight text-slate-800">
                Founded on the idea that buying technology and building software should not be fragmented.
              </p>
              <div className="space-y-8 text-lg text-slate-500 font-medium leading-relaxed">
                <p>
                  Too often, customers are forced to deal with multiple vendors—one for hardware, another for software, and yet another for support. We saw the gap and decided to bridge it.
                </p>
                <p>
                  From day one, our focus has been on creating a single, trusted destination where customers can find premium devices and expert guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Believe In */}
      <section className="py-32 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 grid-pattern"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-24 text-center">Core <span className="text-blue-500">Beliefs</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Simplicity', color: 'bg-blue-600', desc: 'Technology should simplify life—not complicate it. We focus on clear communication.' },
              { title: 'Quality', color: 'bg-indigo-600', desc: 'From the products we sell to the software we build, quality is non-negotiable.' },
              { title: 'Trust', color: 'bg-cyan-600', desc: 'We believe long-term success is built on trust. Our recommendations are honest.' },
              { title: 'Innovation', color: 'bg-purple-600', desc: 'We stay curious and adaptive. Innovation is about better solutions.' },
            ].map((value, i) => (
              <div key={i} className="group p-10 bg-slate-800/50 border border-slate-700 rounded-[2.5rem] hover:bg-slate-800 hover:border-blue-500/30 transition-all duration-500">
                <div className={`w-12 h-12 ${value.color} rounded-2xl mb-8 flex items-center justify-center font-black text-xl`}>
                  {i + 1}
                </div>
                <h3 className="text-2xl font-black uppercase tracking-widest mb-6 group-hover:text-blue-400 transition-colors">{value.title}</h3>
                <p className="text-base text-slate-400 font-medium leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-32 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl md:text-9xl font-black uppercase tracking-tighter mb-24 leading-none">The <br /><span className="text-blue-600">Approach.</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Listen', desc: 'We begin by listening. Understanding your specific challenges leads to the right results.' },
              { step: '02', title: 'Plan', desc: 'Every solution is carefully planned—whether it’s a fleet deployment or custom code.' },
              { step: '03', title: 'Build', desc: 'Our team ensures smooth implementation with minimal disruption to your operations.' },
              { step: '04', title: 'Grow', desc: 'Ongoing support to help you adapt and scale as your business reaches new heights.' },
            ].map((approach, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 p-12 rounded-[2rem] hover:bg-blue-600 hover:text-white transition-all duration-500 group shadow-sm hover:shadow-2xl hover:shadow-blue-500/20">
                <span className="text-6xl font-black text-slate-200 block mb-8 group-hover:text-white/20 transition-colors">{approach.step}</span>
                <h4 className="text-2xl font-black uppercase tracking-widest mb-6">{approach.title}</h4>
                <p className="text-sm font-medium leading-relaxed text-slate-500 group-hover:text-white/80">{approach.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;