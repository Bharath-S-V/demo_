import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Services from './components/Services';
import About from './components/About';
import AboutPage from './components/AboutPage';
import ProductsPage from './components/ProductsPage';
import SoftwarePage from './components/SoftwarePage';
import CoreOfferings from './components/CoreOfferings';
import Testimonials from './components/Testimonials';
import AIAssistant from './components/AIAssistant';
import WhatsAppButton from './components/WhatsAppButton';
import LeadForm from './components/LeadForm';
import InteractiveShowcase from './components/InteractiveShowcase';
import ProductDetailPage from './components/ProductDetailPage';
import ServiceExpertise from './components/ServiceExpertise';
import Logo from './components/Logo';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'products' | 'product-detail' | 'software'>('home');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
  };

  const renderHome = () => (
    <>
      <Hero />
      
      {/* Service Expertise immediately after Hero to build trust */}
      <ServiceExpertise />

      {/* Trust Marquee - Color Accents */}
      <div className="py-12 border-y border-slate-200 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-around flex-wrap gap-12">
          <span className="font-black text-xl tracking-[0.3em] text-slate-200 hover:text-blue-500/20 transition-colors uppercase cursor-default">Enterprise</span>
          <span className="font-black text-xl tracking-[0.3em] text-slate-200 hover:text-blue-500/20 transition-colors uppercase cursor-default">Startups</span>
          <span className="font-black text-xl tracking-[0.3em] text-slate-200 hover:text-blue-500/20 transition-colors uppercase cursor-default">Creatives</span>
          <span className="font-black text-xl tracking-[0.3em] text-slate-200 hover:text-blue-500/20 transition-colors uppercase cursor-default">Engineering</span>
        </div>
      </div>

      <Products onSeeAll={() => setCurrentPage('products')} />

      <InteractiveShowcase onProductSelect={handleProductClick} />

      <About onReadMore={() => setCurrentPage('about')} />

      <CoreOfferings />
      <Testimonials />

      {/* Feature Section - Deep Slate with Blue Grid */}
      <section className="py-32 bg-slate-900 text-white overflow-hidden relative border-y border-slate-800">
        <div className="absolute inset-0 opacity-[0.03] grid-pattern"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 blur-[120px] rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-8 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full">
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">Innovation First</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black mb-12 leading-[0.85] tracking-tighter uppercase">
                EXPERIENCE <br />
                <span className="text-blue-500/50">THROUGH UTILITY.</span>
              </h2>
              <div className="space-y-12">
                <div className="flex gap-8 group">
                  <div className="w-1.5 h-auto bg-blue-600/20 group-hover:bg-blue-600 transition-colors"></div>
                  <div>
                    <h4 className="font-black text-xl uppercase tracking-widest mb-3 text-white">Premium Products</h4>
                    <p className="text-slate-400 font-medium text-base max-w-md">Professional output driven by Apple Silicon. Procurement for elite teams.</p>
                  </div>
                </div>
                <div className="flex gap-8 group">
                  <div className="w-1.5 h-auto bg-blue-600/20 group-hover:bg-blue-600 transition-colors"></div>
                  <div>
                    <h4 className="font-black text-xl uppercase tracking-widest mb-3 text-white">Engineered Software</h4>
                    <p className="text-slate-400 font-medium text-base max-w-md">Custom code designed for business logic and high-performance workflows.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-blue-600/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative border border-slate-700 bg-slate-800 p-3 rounded-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800&h=1000" 
                  alt="Tech office" 
                  className="grayscale hover:grayscale-0 transition-all duration-700 rounded-lg object-cover w-full h-[600px] brightness-90 group-hover:brightness-110"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Services />

      {/* Call to Action - Vibrant Gradient */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[3rem] bg-slate-900 px-10 py-24 md:p-32 text-center text-white border border-slate-800">
             <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
             <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 blur-[100px] rounded-full"></div>
             <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-600/20 blur-[100px] rounded-full"></div>
             
             <div className="relative z-10">
               <h2 className="text-5xl md:text-8xl font-black mb-10 tracking-tighter uppercase leading-[0.85]">Join the <br /><span className="text-blue-500">Future.</span></h2>
               <p className="text-xl text-slate-400 mb-16 max-w-2xl mx-auto font-medium">Schedule a consultation for hardware procurement or custom software engineering.</p>
               <button onClick={() => setCurrentPage('products')} className="px-16 py-6 primary-gradient text-white font-black hover:scale-105 transition-all text-xs uppercase tracking-[0.3em] rounded-full shadow-2xl shadow-blue-500/40">
                 Start Engagement
               </button>
             </div>
          </div>
        </div>
      </section>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-600 selection:text-white">
      <Navbar onNavigate={(page) => setCurrentPage(page)} currentPage={currentPage} />
      
      <main className="pt-16">
        {currentPage === 'home' ? renderHome() : 
         currentPage === 'about' ? <AboutPage /> : 
         currentPage === 'products' ? <ProductsPage /> :
         currentPage === 'software' ? <SoftwarePage /> :
         currentPage === 'product-detail' ? <ProductDetailPage product={selectedProduct} onBack={() => setCurrentPage('home')} /> :
         renderHome()}
      </main>

      <LeadForm />

      <footer className="bg-white border-t border-slate-200 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-10 cursor-pointer" onClick={() => setCurrentPage('home')}>
                <Logo className="h-20" color="#000000" />
              </div>
              <p className="text-slate-500 max-w-sm mb-8 font-medium leading-relaxed">
                Hardware meets software. Cohesion in technology systems engineered for the digital elite.
              </p>
              
              <div className="flex items-start gap-3 text-slate-500 text-sm font-medium">
                <svg className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <address className="not-italic">
                  Kodambakkam <br />
                  Chennai, India
                </address>
              </div>
            </div>
            <div>
              <h4 className="font-black mb-8 text-slate-900 uppercase tracking-widest text-sm">Explore</h4>
              <ul className="space-y-6 text-slate-500 text-xs font-bold uppercase tracking-widest">
                <li><button onClick={() => setCurrentPage('home')} className="hover:text-blue-600 transition-colors uppercase text-left">Home</button></li>
                <li><button onClick={() => setCurrentPage('products')} className="hover:text-blue-600 transition-colors uppercase text-left">Products</button></li>
                <li><button onClick={() => setCurrentPage('software')} className="hover:text-blue-600 transition-colors uppercase text-left">Software</button></li>
                <li><button onClick={() => setCurrentPage('about')} className="hover:text-blue-600 transition-colors uppercase text-left">About Us</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black mb-8 text-slate-900 uppercase tracking-widest text-sm">Connect</h4>
              <ul className="space-y-6 text-slate-500 text-xs font-bold uppercase tracking-widest">
                <li><a href="#" className="hover:text-blue-600 transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Instagram</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-24 pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
            <p>© 2024 TECH SERVE. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-blue-600">Privacy Policy</a>
              <a href="#" className="hover:text-blue-600">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <AIAssistant />
      <WhatsAppButton />
    </div>
  );
};

export default App;