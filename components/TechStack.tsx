
import React from 'react';
import { SKILL_CATEGORIES } from '../constants';

const TechStack: React.FC = () => {
  return (
    <section id="tech" className="py-20 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">Neural Architecture</h2>
            <p className="text-slate-400">My specialized toolset for building state-of-the-art AI solutions.</p>
          </div>
          <div className="font-mono text-blue-400 text-sm">
            [ skills.json: Loaded ]
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.name} className="glass p-6 rounded-2xl border border-slate-800/50 hover:border-blue-500/30 transition-all group w-full max-w-sm">
              <h3 className="text-blue-400 font-mono text-sm mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                {category.name}
              </h3>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center text-slate-300 group-hover:text-white transition-colors">
                    <svg className="w-4 h-4 mr-2 text-slate-600 group-hover:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {skill}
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

export default TechStack;
