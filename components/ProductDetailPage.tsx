
import React, { useEffect } from 'react';
import { CatalogItem } from './InteractiveShowcase';

interface ProductDetailPageProps {
  product: CatalogItem;
  onBack: () => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToInquiry = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const getFeatures = (category: string) => {
    switch(category) {
      case 'iPhone':
        return ['Titanium Enclosure', 'Advanced AI Neural Engine', 'Pro Camera System', 'Promotion Display', 'USB-C Charging'];
      case 'MacBook':
        return ['Apple Silicon Performance', 'Liquid Retina XDR', 'MagSafe Charging', 'All-day Battery Life', 'macOS Optimization'];
      case 'Software':
        return ['Optimized for Metal', 'Professional Workflow', 'Universal Binary', 'Cloud Integration', 'Regular Feature Updates'];
      default:
        return ['Premium Quality', 'Genine Product', 'Expert Support'];
    }
  };

  return (
    <div className="bg-white min-h-screen animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors mb-12"
        >
          ← Back to Catalog
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Visual Side */}
          <div className="space-y-8">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden bg-slate-100 border border-slate-100">
              <img 
                src={product.image} 
                alt={product.title} 
                className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-32 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                 <span className="text-3xl grayscale opacity-50">🍎</span>
              </div>
              <div className="h-32 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                 <span className="text-3xl grayscale opacity-50">⚡</span>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full border border-blue-100 w-fit">
              <span className="text-[10px] font-black uppercase tracking-widest">{product.tag}</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 uppercase tracking-tighter mb-6 leading-tight">
              {product.title}
            </h1>
            
            <p className="text-xl text-slate-500 font-medium leading-relaxed mb-10">
              {product.subtitle}
            </p>

            <div className="bg-slate-50 rounded-[2.5rem] p-10 mb-12 border border-slate-100">
               <div className="flex items-center justify-between mb-8">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">Exclusive Offer</span>
                    <span className="text-4xl font-black text-blue-600 tracking-tighter">{product.price}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">Availability</span>
                    <span className="text-xs font-black text-green-600 uppercase tracking-widest">In Stock</span>
                  </div>
               </div>
               
               <button 
                onClick={scrollToInquiry}
                className="w-full py-6 primary-gradient text-white font-black text-xs uppercase tracking-[0.3em] rounded-2xl hover:scale-[1.02] transition-transform shadow-xl shadow-blue-500/20"
               >
                 Inquire to Purchase
               </button>
            </div>

            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 border-b border-slate-100 pb-2">Key Highlights</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {getFeatures(product.category).map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs font-bold text-slate-600 uppercase tracking-widest">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Detailed Specs Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl font-black uppercase tracking-tight text-slate-900 mb-12">Engineered for Excellence</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <h4 className="text-sm font-black uppercase tracking-widest text-blue-600">Product Line</h4>
                <p className="text-slate-500 font-medium">Genuine {product.category} devices and software curated for high-performance needs.</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-black uppercase tracking-widest text-blue-600">Technical Support</h4>
                <p className="text-slate-500 font-medium">24/7 Priority support and maintenance provided by Tech Serve engineers.</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-black uppercase tracking-widest text-blue-600">Eco Integration</h4>
                <p className="text-slate-500 font-medium">Seamless setup into your existing Apple infrastructure with secure data migration.</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetailPage;
