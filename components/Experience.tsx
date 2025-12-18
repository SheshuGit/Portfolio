
import React from 'react';
import { EXPERIENCE } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Career Timeline</h2>
        
        <div className="relative border-l border-slate-800 ml-4 md:ml-0">
          {EXPERIENCE.map((item, index) => (
            <div key={index} className="mb-12 relative pl-8">
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-slate-950"></div>
              
              <div className="glass p-6 rounded-2xl border border-slate-800/50 hover:border-slate-700 transition-all">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.role}</h3>
                    <p className="text-blue-400 font-medium">{item.company}</p>
                  </div>
                  <span className="text-slate-500 text-sm font-mono whitespace-nowrap">{item.duration}</span>
                </div>
                
                <ul className="space-y-2">
                  {item.description.map((point, i) => (
                    <li key={i} className="text-slate-400 text-sm flex gap-3">
                      <span className="text-blue-500 font-bold mt-0.5">›</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
