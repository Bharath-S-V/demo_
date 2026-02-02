
import React from 'react';

const CoreOfferings: React.FC = () => {
  const offerings = [
    {
      title: "Apple Device Sales",
      description: "We provide genuine MacBooks and iPhones tailored to your personal or business needs.",
      items: [
        "MacBook Air & MacBook Pro",
        "Latest iPhone models",
        "Expert product consultation",
        "Individual & bulk purchases",
        "Setup and data migration support"
      ],
      slogan: "Powerful devices. Zero confusion.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Software Solutions",
      description: "We design and deliver modern software solutions that improve productivity, efficiency, and scalability.",
      items: [
        "Custom web applications",
        "Mobile app development",
        "Business automation tools",
        "Secure and scalable systems"
      ],
      slogan: "Software that works the way your business does.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      title: "Business Technology Enablement",
      description: "We help startups and enterprises build a strong technology foundation.",
      items: [
        "Device planning for teams",
        "Software + hardware integration",
        "Workflow optimization",
        "Digital transformation support"
      ],
      slogan: "One partner for all your tech needs.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
      title: "Apple Ecosystem Integration",
      description: "We make sure your Apple devices work perfectly together.",
      items: [
        "macOS & iOS configuration",
        "Cloud & productivity setup",
        "Secure data synchronization",
        "Performance optimization"
      ],
      slogan: "Everything connected. Everything smooth.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      )
    },
    {
      title: "Ongoing Support & Consulting",
      description: "Our relationship doesn’t end after delivery.",
      items: [
        "Technical support & guidance",
        "System upgrades & optimization",
        "Long-term consulting",
        "Growth-ready technology planning"
      ],
      slogan: "We grow with you.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Core Offerings</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">End-to-end technology solutions designed for growth and reliability.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offerings.map((offering, index) => (
            <div 
              key={index} 
              className={`bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col ${
                index === offerings.length - 1 && offerings.length % 3 !== 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-600 mb-6">
                {offering.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{offering.title}</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">{offering.description}</p>
              
              <ul className="space-y-3 mb-8 flex-grow">
                {offering.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-gray-50 mt-auto">
                <p className="text-sm font-bold text-blue-600 italic">
                  &ldquo;{offering.slogan}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreOfferings;
