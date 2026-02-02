import React, { useEffect } from 'react';

const SoftwarePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen animate-fade-in-up">
      {/* Hero Header */}
      <header className="py-24 bg-slate-50 border-b border-slate-200 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-500/5 blur-[120px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
            <span className="text-[10px] font-black uppercase tracking-widest">Expert Services</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 text-slate-900 leading-[0.85]">
            Software & <br /><span className="text-blue-600">Upgrades.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl font-medium leading-relaxed">
            From affordable Apple software suites to extreme hardware performance boosts, we provide end-to-end technical solutions for your Apple ecosystem.
          </p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <article className="prose prose-slate prose-xl max-w-none">
          
          <section className="mb-24">
            <h2 className="text-4xl font-black uppercase tracking-tight text-slate-900 mb-8 border-l-4 border-blue-600 pl-6">
              Affordable Apple Software Solutions
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              At Tech Serve, we believe that high-end software shouldn't come with an unreachable price tag. We offer genuine Apple software licenses and professional installation services at highly competitive rates. Whether you're a student looking for the iWork suite or a professional creator needing the Final Cut Pro bundle, our software experts ensure you get the right tools configured perfectly for your machine.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Our software catalogue includes everything from operating system upgrades to specialized industry tools. We handle macOS installations, ensuring that your system is running the latest, most secure version of the operating system without losing your valuable data. We also specialize in cleaning up bloated systems, removing malware, and optimizing background processes to make your MacBook feel brand new again.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <h4 className="text-blue-600 font-black uppercase tracking-widest text-sm mb-4">Productivity Suite</h4>
                <p className="text-slate-500 text-sm">Deployment of Pages, Numbers, Keynote, and advanced iCloud configurations for seamless document management across all your devices.</p>
              </div>
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <h4 className="text-blue-600 font-black uppercase tracking-widest text-sm mb-4">Creative Bundle</h4>
                <p className="text-slate-500 text-sm">Professional setup of Final Cut Pro, Logic Pro, Motion, and Compressor. Optimized for Apple Silicon performance.</p>
              </div>
            </div>
          </section>

          <section className="mb-24 bg-slate-900 text-white p-12 rounded-[3rem] relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            <h2 className="text-4xl font-black uppercase tracking-tight mb-8 relative z-10">
              RAM & Storage Upgrades
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed mb-8 relative z-10">
              Is your MacBook slowing down? Don't replace it—upgrade it. We specialize in hardware performance boosts for older and legacy MacBook models. While newer M-series chips have integrated memory, many Intel-based MacBooks and iMacs can still benefit significantly from increased RAM and lightning-fast SSD storage.
            </p>
            <div className="space-y-8 relative z-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shrink-0 font-black">SSD</div>
                <div>
                  <h4 className="text-xl font-bold mb-2">SSD Transformation</h4>
                  <p className="text-slate-500 text-sm">Replace your mechanical hard drive with a high-speed Solid State Drive. Expect up to 10x faster boot times and near-instant application launches.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center shrink-0 font-black">RAM</div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Memory Expansion</h4>
                  <p className="text-slate-500 text-sm">Max out your system's multitasking capabilities. We use only premium-grade memory modules compatible with Apple's strict hardware requirements.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-24">
            <h2 className="text-4xl font-black uppercase tracking-tight text-slate-900 mb-8 border-l-4 border-blue-600 pl-6">
              Display & Hardware Fixes
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              A cracked screen or a malfunctioning display shouldn't be the end of your device. At Tech Serve, our hardware engineers handle complex display replacements with precision. We use genuine Apple displays or high-quality certified alternatives to restore your Retina display to its original glory. 
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-12">
              Beyond displays, we provide comprehensive hardware support. This includes keyboard replacements for butterfly or scissor-switch mechanisms, trackpad repairs, battery replacements, and logic board servicing. If your device has suffered liquid damage, our specialized ultrasonic cleaning and component-level repair processes offer the best chance of recovery.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Display', desc: 'Screen replacements and backlight repairs.' },
                { title: 'Battery', desc: 'OEM grade battery replacements for long life.' },
                { title: 'Keyboard', desc: 'Key fix and full top-case replacements.' }
              ].map((fix, i) => (
                <div key={i} className="p-8 border border-slate-200 rounded-3xl hover:shadow-xl transition-all">
                  <h4 className="font-black uppercase tracking-widest text-blue-600 mb-3">{fix.title}</h4>
                  <p className="text-slate-500 text-xs font-medium leading-relaxed">{fix.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-blue-600 p-12 rounded-[3rem] text-white text-center">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6">
              Ready for an Upgrade?
            </h2>
            <p className="text-xl mb-10 text-blue-100 font-medium max-w-2xl mx-auto">
              Contact our technical team today for a free diagnostic and quote for your software or hardware needs.
            </p>
            <button 
              onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-12 py-5 bg-white text-blue-600 font-black uppercase tracking-widest text-xs rounded-full shadow-2xl hover:scale-105 transition-transform"
            >
              Consult an Engineer
            </button>
          </section>
        </article>
      </main>
    </div>
  );
};

export default SoftwarePage;