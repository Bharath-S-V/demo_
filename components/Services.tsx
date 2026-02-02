
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              <span className="text-xs font-bold text-blue-700 uppercase tracking-widest">Solutions Engineering</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">Software Solutions <br /><span className="text-blue-600">That Scale</span></h2>
            <p className="text-gray-600 text-lg">Technology works best when software and hardware are perfectly aligned. We build tailored digital experiences.</p>
          </div>
          <div className="mt-8 md:mt-0">
             <button className="px-6 py-3 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors text-gray-900 font-medium">View Portfolio</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center text-3xl mb-8">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Visual Gallery */}
              {service.images && service.images.length > 0 && (
                <div className="grid grid-cols-2 gap-2 mb-8">
                  {service.images.map((img, idx) => (
                    <div key={idx} className="aspect-video rounded-xl overflow-hidden bg-gray-200 group/img border border-gray-200 shadow-sm">
                      <img 
                        src={img} 
                        alt={`${service.title} visualization ${idx + 1}`} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
                      />
                    </div>
                  ))}
                </div>
              )}

              <ul className="space-y-3 mt-auto">
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                    <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
