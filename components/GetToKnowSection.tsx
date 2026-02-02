
import React from 'react';

const GetToKnowSection: React.FC = () => {
  const cards = [
    {
      label: 'Performance and Battery Life',
      title: 'Go fast. Go far.',
      bg: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?auto=format&fit=crop&q=80&w=800',
      textColor: 'text-white'
    },
    {
      label: 'Built for AI',
      title: 'Smart. Secure.\nOn device.',
      bg: 'https://images.unsplash.com/photo-1620712943543-bcc4628c9759?auto=format&fit=crop&q=80&w=800',
      textColor: 'text-white'
    },
    {
      label: 'macOS and Apple Intelligence',
      title: 'Easy to use. Easy to love.',
      bg: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800',
      textColor: 'text-gray-900'
    },
    {
      label: 'Mac + iPhone',
      title: 'Together they\nwork wonders.',
      bg: 'https://images.unsplash.com/photo-1635817290977-96a84c987677?auto=format&fit=crop&q=80&w=800',
      textColor: 'text-white'
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f]">Get to know Mac.</h2>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 cursor-not-allowed">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
        
        <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory">
          {cards.map((card, idx) => (
            <div key={idx} className="min-w-[340px] md:min-w-[400px] h-[580px] rounded-[1.75rem] relative overflow-hidden group cursor-pointer shrink-0 snap-start">
              <img 
                src={card.bg} 
                alt={card.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" 
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/20"></div>
              
              <div className={`relative p-10 h-full flex flex-col ${card.textColor}`}>
                <p className="text-xs font-semibold mb-3 uppercase tracking-wider opacity-90">{card.label}</p>
                <h3 className="text-[1.75rem] font-bold leading-tight whitespace-pre-line">{card.title}</h3>
                
                <div className="mt-auto flex justify-end">
                  <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 hover:bg-white/40 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GetToKnowSection;
