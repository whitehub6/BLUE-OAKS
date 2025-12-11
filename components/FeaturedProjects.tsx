import React from 'react';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Nexus Finance',
    subtitle: 'FinTech Interface',
    description: 'Reimagining the dashboard experience for high-frequency trading platforms.',
    color: 'bg-blue-50',
    decoration: 'bg-blue-500'
  },
  {
    id: 2,
    title: 'Velvet AI',
    subtitle: 'Generative Automation',
    description: 'A seamless integration of LLMs into enterprise content workflows.',
    color: 'bg-purple-50',
    decoration: 'bg-purple-500'
  },
  {
    id: 3,
    title: 'Oasis Arch',
    subtitle: 'Architectural Portfolio',
    description: 'Minimalist web presence for an award-winning sustainable design firm.',
    color: 'bg-emerald-50',
    decoration: 'bg-emerald-500'
  }
];

const FeaturedProjects: React.FC = () => {
  return (
    <section id="work" className="py-24 bg-white border-t border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-neutral-900">Featured Projects.</h2>
            <p className="mt-4 text-xl text-neutral-500">A glimpse into our successful collaborations.</p>
          </div>
          <a href="#" className="hidden md:flex items-center text-sm font-medium text-neutral-900 hover:text-blue-600 transition-colors group">
            View all work <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className={`relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden mb-6 ${project.color} transition-all duration-700 group-hover:shadow-2xl group-hover:shadow-${project.decoration.replace('bg-', '')}/20`}>
                {/* Abstract Art for Placeholder */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-[80px] opacity-40 ${project.decoration} group-hover:scale-125 transition-transform duration-700 ease-in-out`}></div>
                
                {/* Glass UI Element Simulation - moves on hover */}
                <div className="absolute bottom-6 left-6 right-6 h-24 bg-white/40 backdrop-blur-xl rounded-xl border border-white/50 shadow-sm translate-y-2 opacity-80 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out"></div>
              </div>
              
              <div className="px-2 transition-transform duration-300 group-hover:translate-x-2">
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">{project.subtitle}</span>
                <h3 className="text-2xl font-bold text-neutral-900 mt-1 mb-2 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                <p className="text-neutral-500 leading-relaxed text-sm md:text-base">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 md:hidden">
             <a href="#" className="flex items-center text-sm font-medium text-neutral-900 hover:text-blue-600 transition-colors group">
            View all work <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;