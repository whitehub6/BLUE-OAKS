import React, { useRef, useState } from 'react';
import { Code, PenTool, Cpu, Palette, ArrowUpRight } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: 'web',
    title: 'Site Building',
    description: 'Custom React & TypeScript architecture. Fast, scalable, and pixel-perfect implementation.',
    icon: <Code size={32} />,
    colSpan: 'md:col-span-2',
    bgImage: 'bg-gradient-to-br from-neutral-900 to-neutral-800',
    theme: 'dark'
  },
  {
    id: 'ai',
    title: 'AI Automation',
    description: 'Integrate LLMs to automate workflows and enhance user engagement.',
    icon: <Cpu size={32} />,
    colSpan: 'md:col-span-1',
    bgImage: 'bg-white',
    theme: 'light'
  },
  {
    id: 'design',
    title: 'Design',
    description: 'UI/UX that feels natural, intuitive, and remarkably simple.',
    icon: <Palette size={32} />,
    colSpan: 'md:col-span-1',
    bgImage: 'bg-white',
    theme: 'light'
  },
  {
    id: 'content',
    title: 'Content & Editing',
    description: 'Words that carry weight. Narrative-driven copywriting and precision editing.',
    icon: <PenTool size={32} />,
    colSpan: 'md:col-span-2',
    bgImage: 'bg-gray-50',
    theme: 'light'
  }
];

const ServiceCard: React.FC<{ service: ServiceItem }> = ({ service }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div 
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`
        group relative p-8 rounded-[32px] overflow-hidden transition-all duration-500 hover:scale-[1.01] hover:shadow-2xl border border-transparent
        ${service.colSpan}
        ${service.bgImage}
        ${service.theme === 'dark' ? 'text-white' : 'text-neutral-900 border-neutral-200'}
      `}
    >
      {/* Spotlight Effect */}
      <div 
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${service.theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}, transparent 40%)`
        }}
      />

      <div className="relative z-10 h-full flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className={`p-3 rounded-2xl backdrop-blur-md ${service.theme === 'dark' ? 'bg-white/10' : 'bg-neutral-100'}`}>
            {service.icon}
          </div>
          <ArrowUpRight className={`opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 ${service.theme === 'dark' ? 'text-neutral-400' : 'text-neutral-400'}`} />
        </div>
        
        <div>
          <h3 className="text-3xl font-bold tracking-tight mb-3">{service.title}</h3>
          <p className={`text-lg leading-relaxed font-medium ${service.theme === 'dark' ? 'text-neutral-400' : 'text-neutral-500'}`}>
            {service.description}
          </p>
        </div>
      </div>

      {/* Decorative Background Elements */}
      {service.id === 'web' && (
        <div className="absolute right-0 top-0 w-2/3 h-full opacity-30 pointer-events-none mix-blend-overlay">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent" />
        </div>
      )}
       {service.id === 'ai' && (
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
      )}
    </div>
  );
};

const ServiceBento: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-neutral-900">Our Expertise.</h2>
          <p className="mt-2 text-xl text-neutral-500">Everything you need to build a world-class digital presence.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceBento;