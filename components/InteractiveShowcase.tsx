import React, { useState } from 'react';

type Category = 'iPhone' | 'MacBook' | 'Software';

export interface CatalogItem {
  title: string;
  subtitle: string;
  image: string;
  tag: string;
  price: string;
  category: Category;
}

const DATA: Record<Category, CatalogItem[]> = {
  iPhone: [
    { 
      title: 'iPhone 15 Pro', 
      subtitle: 'Forged in titanium. A17 Pro chip. The ultimate professional mobile filmmaking tool.', 
      image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=800', 
      tag: 'Pro Choice',
      price: '₹1,09,900',
      category: 'iPhone'
    },
    { 
      title: 'iPhone 15', 
      subtitle: 'Dynamic Island. 48MP Main camera. Stunning new design with color-infused glass.', 
      image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800', 
      tag: 'New Standard',
      price: '₹69,900',
      category: 'iPhone'
    },
    { 
      title: 'iPhone 14', 
      subtitle: 'Advanced dual-camera system. All-day battery life for non-stop performance.', 
      image: 'https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?auto=format&fit=crop&q=80&w=800', 
      tag: 'Best Value',
      price: '₹56,900',
      category: 'iPhone'
    },
    { 
      title: 'iPhone 13', 
      subtitle: 'Brilliant Super Retina XDR display. Incredible power and battery efficiency.', 
      image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=800', 
      tag: 'Classic',
      price: '₹47,900',
      category: 'iPhone'
    },
    { 
      title: 'iPhone SE', 
      subtitle: 'Serious power. Seriously affordable. A15 Bionic in a compact, loved design.', 
      image: 'https://images.unsplash.com/photo-1591337676887-a217a6970c8a?auto=format&fit=crop&q=80&w=800', 
      tag: 'Compact',
      price: '₹42,900',
      category: 'iPhone'
    },
  ],
  MacBook: [
    { 
      title: 'MacBook Pro 16"', 
      subtitle: 'M3 Pro/Max. The peak of performance for massive studio projects.', 
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800', 
      tag: 'Ultimate Pro',
      price: '₹2,29,900',
      category: 'MacBook'
    },
    { 
      title: 'MacBook Pro 14"', 
      subtitle: 'The pro portable powerhouse. Liquid Retina XDR with ProMotion.', 
      image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=800', 
      tag: 'M3 Series',
      price: '₹1,54,900',
      category: 'MacBook'
    },
    { 
      title: 'MacBook Air 15"', 
      subtitle: 'Supercharged by M3. Large 15.3-inch display in a thin, light enclosure.', 
      image: 'https://images.unsplash.com/photo-1611186871348-b1ec696e5237?auto=format&fit=crop&q=80&w=800', 
      tag: 'M3 Chip',
      price: '₹1,04,900',
      category: 'MacBook'
    },
    { 
      title: 'MacBook Air 13"', 
      subtitle: 'The world\'s most popular laptop. Portability meets pure speed.', 
      image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=800', 
      tag: 'M2 Choice',
      price: '₹89,900',
      category: 'MacBook'
    },
    { 
      title: 'MacBook Air M1', 
      subtitle: 'The classic Apple Silicon. Remarkable efficiency and silent operation.', 
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800', 
      tag: 'Entry Level',
      price: '₹69,900',
      category: 'MacBook'
    },
  ],
  Software: [
    { 
      title: 'Final Cut Pro', 
      subtitle: 'Professional video editing at an unbeatable price. We handle the full setup and configuration.', 
      image: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&q=80&w=800', 
      tag: 'Video Pro',
      price: '₹19,900',
      category: 'Software'
    },
    { 
      title: 'Motion 5', 
      subtitle: 'Stunning titles, transitions, and effects for Final Cut Pro. Expert installation included.', 
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800', 
      tag: 'Visual FX',
      price: '₹4,499',
      category: 'Software'
    },
    { 
      title: 'MainStage 3', 
      subtitle: 'The ultimate live performance rig for your Mac. Perfect for musicians and stage performers.', 
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800', 
      tag: 'Stage Pro',
      price: '₹2,499',
      category: 'Software'
    },
    { 
      title: 'RAM Performance Upgrade', 
      subtitle: 'Boost your multitasking power with premium RAM upgrades. Fast turnaround and guaranteed performance.', 
      image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&q=80&w=800', 
      tag: 'Hardware Boost',
      price: 'From ₹4,500',
      category: 'Software'
    },
    { 
      title: 'SSD Storage Fix', 
      subtitle: 'Replace slow HDDs or upgrade storage with lightning-fast SSDs. Includes macOS data migration.', 
      image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', 
      tag: 'Storage Pro',
      price: 'From ₹5,900',
      category: 'Software'
    },
  ]
};

interface InteractiveShowcaseProps {
  onProductSelect: (product: CatalogItem) => void;
}

const InteractiveShowcase: React.FC<InteractiveShowcaseProps> = ({ onProductSelect }) => {
  const [activeTab, setActiveTab] = useState<Category>('iPhone');

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
            <span className="text-[10px] font-black uppercase tracking-widest">Interactive Catalog</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-12 text-slate-900">
            Current <span className="text-blue-600">Flash Deals</span>
          </h2>
          
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-20 p-2 bg-slate-50 rounded-[2.5rem] w-fit mx-auto border border-slate-200">
            {(['iPhone', 'MacBook', 'Software'] as Category[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-10 py-4 rounded-[2rem] text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-slate-900 text-white shadow-xl scale-105'
                    : 'text-slate-400 hover:text-slate-900'
                }`}
              >
                {tab === 'iPhone' ? 'iPhone Products' : tab === 'Software' ? 'Software & Upgrades' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {DATA[activeTab].map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => onProductSelect(item)}
              className="group bg-slate-50 rounded-[2.5rem] overflow-hidden border border-slate-100 hover:border-blue-500/30 hover:bg-white transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="aspect-[3/4] overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-700 bg-slate-200">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[8px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
                    {item.tag}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h4 className="text-lg font-black uppercase tracking-tight text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4 line-clamp-2">
                  {item.subtitle}
                </p>
                <div className="mb-6">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">Offer Price</span>
                  <span className="text-xl font-black text-blue-600 tracking-tighter">
                    {item.price}
                  </span>
                </div>
                <div 
                  className="mt-auto text-[9px] font-black uppercase tracking-[0.2em] text-slate-900 flex items-center gap-2 border-t border-slate-100 pt-4 group-hover:text-blue-600 transition-colors"
                >
                  View Details <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InteractiveShowcase;
