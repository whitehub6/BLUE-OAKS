import React from 'react';
import { ChevronRight, MapPin, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenAI: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenAI }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white/50">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 text-white text-xs font-medium mb-8 animate-fade-in-up shadow-lg">
           <MapPin size={12} className="text-blue-400" />
           <span>San Francisco Based • Global Reach</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-neutral-900 mb-6">
          Crafting Digital <br className="hidden md:block" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-600 via-neutral-900 to-neutral-600 animate-gradient-x">
            Perfection.
          </span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-xl md:text-2xl text-neutral-500 font-medium leading-relaxed">
          Award-winning developers and designers building the extraordinary for ambitious brands.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button 
            onClick={onOpenAI}
            className="group relative bg-neutral-900 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-neutral-800 transition-all shadow-xl hover:shadow-2xl hover:shadow-blue-500/10 flex items-center overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            Start a Project
            <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <a href="#about" className="px-8 py-4 text-neutral-600 hover:text-neutral-900 font-medium flex items-center transition-colors">
            Our Story 
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;