import React, { useState } from 'react';
import Logo from './Logo';

interface NavbarProps {
  onNavigate: (page: 'home' | 'about' | 'products' | 'software') => void;
  currentPage: 'home' | 'about' | 'products' | 'software' | 'product-detail';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNav = (page: 'home' | 'about' | 'products' | 'software') => {
    onNavigate(page);
    setIsOpen(false);
  };

  const scrollToInquiry = () => {
    const element = document.getElementById('contact-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass-effect border-b border-slate-200 h-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between h-full items-center">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => handleNav('home')}>
            <Logo className="h-[45px] p-1.5" color="#000000" />
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-10">
              <button 
                onClick={() => handleNav('home')} 
                className={`text-[11px] font-black uppercase tracking-widest transition-colors ${currentPage === 'home' ? 'text-black' : 'text-slate-400 hover:text-slate-900'}`}
              >
                Home
              </button>
              <button 
                onClick={() => handleNav('products')} 
                className={`text-[11px] font-black uppercase tracking-widest transition-colors ${currentPage === 'products' ? 'text-black' : 'text-slate-400 hover:text-slate-900'}`}
              >
                Products
              </button>
              <button 
                onClick={() => handleNav('software')} 
                className={`text-[11px] font-black uppercase tracking-widest transition-colors ${currentPage === 'software' ? 'text-black' : 'text-slate-400 hover:text-slate-900'}`}
              >
                Software
              </button>
              <button 
                onClick={() => handleNav('about')} 
                className={`text-[11px] font-black uppercase tracking-widest transition-colors ${currentPage === 'about' ? 'text-black' : 'text-slate-400 hover:text-slate-900'}`}
              >
                About Us
              </button>
              <button 
                onClick={scrollToInquiry}
                className="primary-gradient text-white px-8 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-lg shadow-blue-500/20"
              >
                Inquire
              </button>
            </div>
          </div>
          
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-900 p-2">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 p-6 space-y-6 animate-fade-in-up">
          <button onClick={() => handleNav('home')} className="block w-full text-left font-black uppercase tracking-widest text-sm text-slate-900">Home</button>
          <button onClick={() => handleNav('products')} className="block w-full text-left font-black uppercase tracking-widest text-sm text-slate-400">Products</button>
          <button onClick={() => handleNav('software')} className="block w-full text-left font-black uppercase tracking-widest text-sm text-slate-400">Software</button>
          <button onClick={() => handleNav('about')} className="block w-full text-left font-black uppercase tracking-widest text-sm text-slate-400">About Us</button>
          <button 
            onClick={scrollToInquiry}
            className="w-full primary-gradient text-white py-4 font-black uppercase tracking-widest text-xs rounded-xl"
          >
            Inquire Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;