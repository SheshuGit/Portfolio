
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg cyber-gradient flex items-center justify-center font-bold text-white">
            S
          </div>
          <span className="font-mono text-slate-100 font-bold hidden sm:inline">Sheshu.consulting</span>
        </div>
        
        <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-400">
          <a href="#services" className="hover:text-blue-400 transition-colors">Services</a>
          <a href="#projects" className="hover:text-blue-400 transition-colors">Case Studies</a>
          <a href="#tech" className="hover:text-blue-400 transition-colors">Tech</a>
          <a href="#blog" className="hover:text-blue-400 transition-colors">Insights</a>
        </nav>

        <a 
          href="#contact" 
          className="px-4 py-2 rounded-full border border-blue-500/30 text-blue-400 text-sm font-semibold hover:bg-blue-500/10 transition-all"
        >
          Request Proposal
        </a>
      </div>
    </header>
  );
};

export default Header;
