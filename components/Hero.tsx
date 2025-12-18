
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span>Available for New Projects Q1 2025</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Architecting <span className="text-blue-500 text-glow">Custom AI</span> Solutions
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed mx-auto md:mx-0">
              I help businesses leverage <span className="text-white font-semibold">LLMs</span> and 
              <span className="text-white font-semibold"> Computer Vision</span> to automate 
              complex workflows and unlock data potential.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
              <a 
                href="#contact" 
                className="px-8 py-3 rounded-lg cyber-gradient text-white font-bold hover:opacity-90 transition-all flex items-center space-x-2 shadow-lg shadow-blue-500/20"
              >
                <span>Book a Strategy Call</span>
              </a>
              <a 
                href="#projects" 
                className="px-8 py-3 rounded-lg border border-slate-700 bg-slate-800/50 text-white font-bold hover:bg-slate-700 transition-all"
              >
                View Case Studies
              </a>
            </div>
          </div>

          <div className="flex-shrink-0 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl">
              <img 
                src="/hero.jpg"
                alt="Sheshu Enabothula"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://picsum.photos/400/400";
                }}
              />
            </div>
            <div className="absolute -bottom-4 -right-4 glass p-4 rounded-2xl border border-slate-700 shadow-xl max-w-[180px]">
              <p className="text-xs text-slate-400 font-mono mb-1">Expertise</p>
              <p className="text-sm text-white font-bold flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                Full-Stack AI/ML
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
