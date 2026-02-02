
import React from 'react';

const ProductsPage: React.FC = () => {
  const scrollToInquiry = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-50 animate-fade-in-up">
      {/* Hero Section */}
      <section className="py-32 bg-white relative overflow-hidden border-b border-slate-100">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-500/5 blur-[120px]"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-indigo-500/5 blur-[100px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
            <span className="text-[10px] font-black uppercase tracking-widest">Premium Inventory</span>
          </div>
          <h1 className="text-6xl md:text-[140px] font-black tracking-tighter uppercase leading-[0.75] mb-12">
            The <span className="text-blue-600">Standard</span> <br />Of Tech.
          </h1>
          <div className="max-w-3xl mx-auto">
            <p className="text-xl text-slate-500 font-medium leading-relaxed">
              Curated hardware and bespoke software. We don't just supply technology; we engineer the foundations of modern business success.
            </p>
          </div>
        </div>
      </section>

      {/* 1. MacBook Series */}
      <section id="macbooks" className="py-32 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20">
            <h2 className="text-5xl font-black uppercase tracking-tighter mb-4 text-slate-900">MacBook Series</h2>
            <div className="w-24 h-2 bg-blue-600 mb-6"></div>
            <p className="text-slate-500 font-medium text-xl max-w-2xl">Desktop-class performance in a portable masterpiece. Powered by the industry-leading M-series architecture.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Air */}
            <div className="group bg-white rounded-[4rem] overflow-hidden border border-slate-200 hover:border-blue-500/40 transition-all duration-500 hover:shadow-2xl">
              <div className="h-80 bg-slate-100 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1611186871348-b1ec696e5237?auto=format&fit=crop&q=80&w=1200" alt="MacBook Air" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-110 group-hover:opacity-100 transition-all duration-1000" />
                <div className="absolute top-8 left-8 bg-white/90 backdrop-blur px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-100">Ultra-Portable</div>
              </div>
              <div className="p-12">
                <h3 className="text-4xl font-black uppercase tracking-tight mb-6 text-slate-900">MacBook Air</h3>
                <p className="text-slate-500 font-medium mb-10 leading-relaxed text-lg italic">"Thin. Light. Mind-blowingly fast."</p>
                <div className="space-y-4 mb-12">
                  {['M3 Architecture', 'Liquid Retina Display', 'Fanless Thermal Control', 'All-day Battery'].map((item, i) => (
                    <div key={i} className="flex gap-4 items-center text-xs font-black uppercase tracking-widest text-slate-400">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div> {item}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-black text-slate-900">₹99,900</span>
                  <button 
                    onClick={scrollToInquiry}
                    className="px-8 py-4 primary-gradient text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-blue-500/20"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </div>

            {/* Pro */}
            <div className="group bg-slate-950 text-white rounded-[4rem] overflow-hidden border border-slate-800 hover:border-blue-500/40 transition-all duration-500">
              <div className="h-80 bg-slate-900 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1200" alt="MacBook Pro" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" />
                <div className="absolute top-8 left-8 bg-blue-600/90 backdrop-blur px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-blue-400/20">Power House</div>
              </div>
              <div className="p-12">
                <h3 className="text-4xl font-black uppercase tracking-tight mb-6">MacBook Pro</h3>
                <p className="text-slate-400 font-medium mb-10 leading-relaxed text-lg italic">"Advanced tech for advanced workflows."</p>
                <div className="space-y-4 mb-12">
                  {['M4 Pro & Max Chips', 'Extreme Dynamic Range', 'Pro Motion 120Hz', 'Pro Connection Ports'].map((item, i) => (
                    <div key={i} className="flex gap-4 items-center text-xs font-black uppercase tracking-widest text-slate-500">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div> {item}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-black text-white">₹1,69,900</span>
                  <button 
                    onClick={scrollToInquiry}
                    className="px-8 py-4 bg-white text-slate-950 text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-blue-500 hover:text-white transition-colors"
                  >
                    Configure
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Apple Ecosystem (Generic/Accessories) */}
      <section id="apple-products" className="py-32 bg-white relative overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 text-slate-900">Apple <span className="text-blue-600">Ecosystem.</span></h2>
            <p className="text-slate-500 font-medium text-xl max-w-2xl mx-auto">Seamless connectivity between your Mac, iPhone, and iPad. This isn't just hardware; it's a unified workspace.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'iPad Pro', label: 'WORKFLOW FLEXIBILITY', img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600' },
              { title: 'Apple Watch', label: 'INTELLIGENT HEALTH', img: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=600' },
              { title: 'Accessories', label: 'STUDIO ESSENTIALS', img: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&q=80&w=600' },
            ].map((item, i) => (
              <div key={i} className="group relative rounded-[3rem] h-[500px] overflow-hidden">
                <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-12 left-10">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-2 block">{item.label}</span>
                  <h4 className="text-3xl font-black text-white uppercase tracking-tight">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Mobile Products (iPhone) */}
      <section id="iphones" className="py-32 bg-slate-950 text-white overflow-hidden border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="absolute top-0 left-0 w-1/2 h-full bg-blue-600/10 blur-[150px] opacity-30"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 bg-blue-600/20 text-blue-400 rounded-full border border-blue-500/20">
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-300">Latest Release</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-12 leading-none">iPhone <br /><span className="text-blue-500">Series.</span></h2>
              <div className="space-y-12 mb-16">
                <div>
                  <h4 className="text-2xl font-black uppercase tracking-widest mb-4">Elite Capture</h4>
                  <p className="text-slate-400 text-lg font-medium leading-relaxed">The only phone that records in 4K Dolby Vision. Professional video production in your pocket.</p>
                </div>
                <div>
                  <h4 className="text-2xl font-black uppercase tracking-widest mb-4">Unmatched Security</h4>
                  <p className="text-slate-400 text-lg font-medium leading-relaxed">End-to-end encryption. FaceID excellence. Your data stays yours, guaranteed by the best hardware security on the planet.</p>
                </div>
              </div>
              <button 
                onClick={scrollToInquiry}
                className="px-12 py-5 bg-white text-slate-950 font-black uppercase tracking-widest text-xs rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-2xl"
              >
                Browse Models
              </button>
            </div>
            <div className="relative group">
              <div className="bg-slate-900 p-6 rounded-[5rem] rotate-3 border border-slate-800 shadow-2xl group-hover:rotate-0 transition-transform duration-700">
                <img src="https://images.unsplash.com/photo-1510557883980-ba4565398174?auto=format&fit=crop&q=80&w=1200" alt="iPhone" className="w-full h-[700px] object-cover rounded-[4rem] grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700" />
              </div>
              <div className="absolute -bottom-10 -left-10 primary-gradient p-12 rounded-[3rem] shadow-2xl z-20">
                 <p className="text-4xl font-black italic tracking-tighter uppercase leading-none">The <br />Future <br />is Mobile.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Software Engineering Section */}
      <section id="software" className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] grid-pattern"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-9xl font-black uppercase tracking-tighter mb-6 leading-none">Bespoke <br /><span className="text-blue-600">Software.</span></h2>
            <p className="text-slate-500 font-bold text-2xl max-w-3xl mx-auto italic">Code engineered for specific business logic and high-performance scalability.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Web Systems', desc: 'Complex enterprise web platforms built for speed and security.', icon: '🌐' },
              { title: 'Mobile Apps', desc: 'Native iOS and Android experiences designed with premium UX/UI.', icon: '📱' },
              { title: 'Automation', desc: 'Custom AI-driven workflows that eliminate manual bottlenecks.', icon: '🤖' },
              { title: 'Security', desc: 'Advanced encryption and data protection protocols for the elite.', icon: '🛡️' },
            ].map((sol, i) => (
              <div key={i} className="group p-12 bg-slate-50 border border-slate-200 rounded-[3rem] hover:bg-slate-900 transition-all duration-500 hover:shadow-2xl">
                <div className="text-5xl mb-10 group-hover:scale-125 transition-transform duration-500">{sol.icon}</div>
                <h4 className="text-2xl font-black uppercase tracking-widest mb-6 group-hover:text-white transition-colors">{sol.title}</h4>
                <p className="text-slate-500 font-medium leading-relaxed group-hover:text-slate-400 transition-colors">{sol.desc}</p>
                <div className="mt-12 w-10 h-1 bg-slate-200 group-hover:bg-blue-600 transition-colors"></div>
              </div>
            ))}
          </div>

          <div className="mt-24 p-16 rounded-[4rem] bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-12 border border-slate-800">
             <div>
               <h3 className="text-4xl font-black uppercase tracking-tighter mb-4">Build Your Legacy.</h3>
               <p className="text-slate-400 font-medium text-lg">Talk to our lead engineers about your custom project.</p>
             </div>
             <button 
                onClick={scrollToInquiry}
                className="px-16 py-6 primary-gradient text-white font-black text-xs uppercase tracking-[0.3em] rounded-full hover:scale-105 transition-transform shadow-2xl shadow-blue-500/30"
              >
               Initiate Build
             </button>
          </div>
        </div>
      </section>

      {/* Trust & Guarantee */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { val: '27Y', label: 'EXPERIENCE' },
              { val: '24/7', label: 'ENGINEERING CARE' },
              { val: '100%', label: 'GENUINE PRODUCTS' },
              { val: '0ms', label: 'ZERO DOWNTIME' }
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-5xl font-black text-slate-900 tracking-tighter mb-2">{stat.val}</p>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
