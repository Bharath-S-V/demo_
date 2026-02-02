import React from 'react';
import { PRODUCTS } from '../constants';

interface ProductsProps {
  onSeeAll?: () => void;
}

const Products: React.FC<ProductsProps> = ({ onSeeAll }) => {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full">
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">Hardware & Sales</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-slate-900 uppercase tracking-tighter">Premium Apple <span className="text-blue-600">Sales</span></h2>
            <p className="text-slate-500 font-medium text-lg leading-relaxed">Shop the latest MacBooks and iPhones at reasonable prices. We provide genuine devices with full software support and setup assistance.</p>
          </div>
          <button 
            onClick={onSeeAll}
            className="px-10 py-4 border-2 border-slate-900 text-slate-900 text-[11px] font-black uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all rounded-full"
          >
            Full Product List
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PRODUCTS.slice(0, 3).map((product) => (
            <article key={product.id} className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-blue-500/50 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.15)] transition-all duration-500 flex flex-col">
              <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
                <img 
                  src={product.image} 
                  alt={`${product.name} - Available for purchase at Tech Serve`} 
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-blue-600 px-3 py-1 text-[10px] font-black uppercase tracking-widest border border-blue-100 rounded-lg">
                  {product.category}
                </div>
              </div>
              <div className="p-10 flex flex-col flex-1">
                <h3 className="text-2xl font-black mb-3 text-slate-900 uppercase tracking-tight group-hover:text-blue-600 transition-colors">{product.name}</h3>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium">{product.description}</p>
                <div className="flex flex-wrap gap-2 mb-10 mt-auto">
                  {product.features.map((f, i) => (
                    <span key={i} className="text-[9px] uppercase tracking-widest bg-slate-50 border border-slate-100 px-2.5 py-1 font-black text-slate-400 group-hover:text-blue-600 group-hover:border-blue-100 transition-colors rounded-md">
                      {f}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-8 border-t border-slate-100">
                  <span className="font-black text-xl text-slate-900">{product.price}</span>
                  <button onClick={onSeeAll} className="text-[11px] font-black text-blue-600 uppercase tracking-widest flex items-center gap-2 group/btn">
                    Check Availability 
                    <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;