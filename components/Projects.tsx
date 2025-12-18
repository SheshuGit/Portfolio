
import React from 'react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  const iconFor = (projectId: string) => {
    // stable "random" choice based on id for visual variety
    const icons = [
      // chef hat
      <svg key="chef" className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8 20h8m-9 0V11m10 9V11M7 11h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7 11c-2.5 0-4-1.8-4-4a4 4 0 0 1 7-2.4A4.5 4.5 0 0 1 19 7c0 2.2-1.5 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>,
      // robot
      <svg key="robot" className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7 7h10a4 4 0 0 1 4 4v4a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-4a4 4 0 0 1 4-4Z" stroke="currentColor" strokeWidth="2" />
        <path d="M9 12h.01M15 12h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
      </svg>,
      // chart
      <svg key="chart" className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 19V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M20 19H4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 17v-6m4 6V7m4 10v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>,
    ];
    const n = Number.parseInt(projectId, 10);
    const idx = Number.isFinite(n) ? Math.abs(n) % icons.length : 0;
    return icons[idx];
  };

  return (
    <section id="projects" className="py-24 bg-slate-950/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-5xl md:text-6xl font-extrabold text-fuchsia-400 mb-4 tracking-tight">
            Featured Projects
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Interactive gallery showcasing AI/ML projects that push the boundaries of what's possible
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch justify-items-center">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="glass rounded-3xl border border-slate-800/60 hover:border-blue-500/30 transition-all p-8 relative overflow-hidden w-full max-w-xl"
            >
              <div className="absolute inset-0 pointer-events-none opacity-70">
                <div className="absolute -top-24 -left-24 w-56 h-56 rounded-full bg-blue-500/10 blur-3xl" />
                <div className="absolute -bottom-24 -right-24 w-56 h-56 rounded-full bg-fuchsia-500/10 blur-3xl" />
              </div>

              <div className="relative">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/20 to-fuchsia-500/20 border border-slate-700/60 flex items-center justify-center text-white">
                    {iconFor(project.id)}
                  </div>

                  <div className="flex items-center gap-4 text-slate-500">
                    {project.links.demo && project.links.demo !== '#' && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener"
                        aria-label="Open project demo"
                        className="hover:text-slate-200 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener"
                        aria-label="Open GitHub repository"
                        className="hover:text-slate-200 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {project.solution}
                </p>

                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium text-blue-300 bg-blue-500/10 border border-blue-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
