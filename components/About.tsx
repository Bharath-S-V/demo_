import React from 'react';

interface AboutProps {
  onReadMore?: () => void;
}

const About: React.FC<AboutProps> = ({ onReadMore }) => {
  return (
    <section id="about" className="py-32 bg-slate-50 overflow-hidden border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-400/10 rounded-full blur-[100px] z-0"></div>
            <div className="absolute -bottom-20 -right-10 w-64 h-64 bg-indigo-400/10 rounded-full blur-[100px] z-0"></div>
            
            <div className="relative z-10 grid grid-cols-2 gap-6">
              <div className="space-y-6 pt-12">
                <div className="border border-slate-200 p-2 rounded-2xl bg-white shadow-lg rotate-[-3deg] hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=600" 
                    alt="Genuine Apple MacBook Service and Repair" 
                    className="w-full h-72 object-cover rounded-xl"
                  />
                </div>
                <div className="primary-gradient p-8 text-white rounded-2xl shadow-2xl shadow-blue-500/20">
                  <p className="text-4xl font-black mb-2 uppercase tracking-tighter">Genuine</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-blue-100 font-black">Apple Repair Specialists</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-slate-900 p-8 text-white rounded-2xl shadow-xl">
                  <p className="text-4xl font-black mb-2 uppercase tracking-tighter text-blue-500">Service</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-black">Expert Software Support</p>
                </div>
                <div className="border border-slate-200 p-2 rounded-2xl bg-white shadow-lg rotate-[3deg] hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600" 
                    alt="Custom Apple Software Solutions" 
                    className="w-full h-72 object-cover rounded-xl grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-600 text-white rounded-full mb-8 shadow-lg shadow-blue-600/20">
              <span className="text-[10px] font-black uppercase tracking-widest">Authorized Care</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-10 leading-[0.85] tracking-tighter uppercase">
              Sales, Service & <span className="text-blue-600">Expert MacBook Repair</span> in Chennai.
            </h2>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed font-medium">
              Tech Serve is your trusted partner for the entire Apple lifecycle. Whether you need to <strong>buy a new iPhone</strong> at a reasonable price or require <strong>urgent MacBook repair</strong>, our engineers are here to help.
            </p>
            <p className="text-lg text-slate-500 mb-12 leading-relaxed">
              We specialize in <strong>MacBook servicing, iPhone sales, and professional software support</strong>. From startups to individual professionals, we ensure your Apple devices run perfectly with genuine parts and expert software engineering.
            </p>

            <div className="flex gap-6">
              <button 
                onClick={onReadMore}
                className="px-12 py-5 bg-slate-900 text-white font-black text-xs uppercase tracking-[0.2em] hover:bg-blue-600 transition-all rounded-full shadow-2xl"
              >
                Learn About Our Repairs
              </button>
            </div>
            
            <div className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-16">
              <div>
                <p className="text-4xl font-black text-slate-900 tracking-tighter">27<span className="text-blue-600">Y</span></p>
                <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-black mt-1">Trust Excellence</p>
              </div>
              <div className="w-px h-12 bg-slate-200"></div>
              <div>
                <p className="text-4xl font-black text-slate-900 tracking-tighter">5k<span className="text-indigo-600">+</span></p>
                <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-black mt-1">Repairs Completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;