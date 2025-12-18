
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Blog from './components/Blog';
import Footer from './components/Footer';
import BackgroundAnimation from './components/BackgroundAnimation';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30 selection:text-blue-200">
      <BackgroundAnimation />
      <Header />
      
      <main className="relative z-10">
        <Hero />
        <Services />
        <Projects />
        <TechStack />
        <Experience />
        <Blog />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
