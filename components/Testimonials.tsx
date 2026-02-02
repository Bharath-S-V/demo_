
import React from 'react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "Being a student, I needed a reliable ecosystem for my academic journey. Tech Serve delivered a premium MacBook and iPhone, plus a custom software tool that has significantly boosted my productivity. Their guidance made all the difference.",
      name: "Santhosh",
      title: "Student"
    },
    {
      quote: "As an IT specialist, I require high-performance hardware and intelligent software. The MacBook and iPhone I sourced from Tech Serve are exceptional, but their custom automation solution truly optimized my daily workflow. A brilliant experience overall.",
      name: "Prakash",
      title: "IT Professional"
    },
    {
      quote: "Tech Serve provided me with the perfect professional setup. From the powerful MacBook and iPhone to the bespoke software solution they developed for my specific IT tasks, every product has exceeded my expectations. Highly recommended for quality service.",
      name: "Sanjay",
      title: "IT Professional"
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-24 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-full mb-8">
            <span className="text-[10px] font-black uppercase tracking-widest">Testimonials</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 uppercase tracking-tighter">Client <span className="text-blue-600">Voices</span></h2>
          <p className="mt-8 text-slate-500 max-w-2xl mx-auto font-medium text-lg italic leading-relaxed">Hear from the people who have transformed their digital experience with our hardware and software solutions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((t, index) => (
            <div 
              key={index} 
              className="group bg-slate-50 rounded-[2.5rem] p-12 hover:bg-white hover:shadow-[0_30px_60px_-12px_rgba(59,130,246,0.12)] border border-transparent hover:border-blue-100 transition-all duration-500 flex flex-col relative"
            >
              <div className="absolute top-10 right-12 text-6xl font-black text-blue-600/5 select-none pointer-events-none group-hover:text-blue-600/10 transition-colors">
                &ldquo;
              </div>
              
              <p className="text-xl font-bold text-slate-800 italic leading-relaxed mb-12 flex-grow relative z-10">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="pt-8 border-t border-slate-200">
                <h4 className="font-black text-slate-900 uppercase tracking-widest text-sm group-hover:text-blue-600 transition-colors">{t.name}</h4>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1.5">{t.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
