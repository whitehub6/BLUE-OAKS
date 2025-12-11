import React from 'react';
import { Users, Zap, Globe, Cpu, Layout, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white border-t border-neutral-100 min-h-[80vh] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
              About Blueoaks
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 mb-6">
              Architects of the <br />
              <span className="text-neutral-400">Digital Future.</span>
            </h2>
            
            <p className="text-lg text-neutral-600 leading-relaxed font-medium mb-8">
              Founded in San Francisco by ex-Big Tech engineers, we saw a gap in the market: agencies were either good at design or good at code, never both. 
              <span className="text-neutral-900 font-semibold block mt-2">We built Blueoaks to be the exception.</span>
            </p>

            {/* Our DNA Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex gap-4">
                <div className="mt-1 bg-neutral-100 p-2 rounded-lg h-fit text-neutral-900"><Cpu size={20} /></div>
                <div>
                  <h4 className="font-bold text-neutral-900">Engineering First</h4>
                  <p className="text-sm text-neutral-500">Scalable, secure React & Node.js architecture.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 bg-neutral-100 p-2 rounded-lg h-fit text-neutral-900"><Layout size={20} /></div>
                <div>
                  <h4 className="font-bold text-neutral-900">Pixel Perfection</h4>
                  <p className="text-sm text-neutral-500">Design that wins awards and converts users.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 bg-neutral-100 p-2 rounded-lg h-fit text-neutral-900"><TrendingUp size={20} /></div>
                <div>
                  <h4 className="font-bold text-neutral-900">Business Velocity</h4>
                  <p className="text-sm text-neutral-500">We ship faster than internal teams.</p>
                </div>
              </div>
            </div>
            
            {/* Stats Row */}
            <div className="flex gap-8 border-t border-neutral-100 pt-8">
              <div>
                <div className="text-3xl font-bold text-neutral-900">50+</div>
                <div className="text-xs text-neutral-500 mt-1 uppercase tracking-wide">Projects Shipped</div>
              </div>
              <div className="w-px bg-neutral-100 h-10"></div>
              <div>
                <div className="text-3xl font-bold text-neutral-900">98%</div>
                <div className="text-xs text-neutral-500 mt-1 uppercase tracking-wide">Client Retention</div>
              </div>
            </div>
          </div>

          {/* Right Visuals */}
          <div className="relative order-1 lg:order-2">
            {/* Main Abstract Image */}
            <div className="relative aspect-square rounded-[2.5rem] overflow-hidden bg-neutral-100 shadow-2xl group border border-white">
               <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 via-white to-purple-50"></div>
               
               {/* Animated Gradient Blob */}
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-72 h-72 bg-gradient-to-tr from-blue-300 to-purple-300 rounded-full blur-[80px] opacity-30 animate-pulse"></div>
               </div>
               
               {/* Floating Cards - "Tech Stack" */}
               <div className="absolute top-1/4 left-8 p-4 bg-white/60 backdrop-blur-xl rounded-2xl shadow-lg border border-white/50 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <div className="text-sm font-bold text-neutral-900">System Operational</div>
                  </div>
                  <div className="text-xs text-neutral-500 mt-1">99.9% Uptime Guaranteed</div>
               </div>

               <div className="absolute bottom-1/3 right-8 p-4 bg-white/60 backdrop-blur-xl rounded-2xl shadow-lg border border-white/50 animate-float animation-delay-2000">
                  <div className="flex items-center gap-2 mb-1">
                     <span className="text-xs font-bold bg-neutral-900 text-white px-2 py-0.5 rounded">Lighthouse Score</span>
                  </div>
                  <div className="text-2xl font-bold text-neutral-900">100/100</div>
                  <div className="w-full bg-gray-200 h-1 rounded-full mt-2 overflow-hidden">
                    <div className="bg-green-500 h-full w-full"></div>
                  </div>
               </div>

               <div className="absolute bottom-10 left-12 p-4 bg-neutral-900 backdrop-blur-xl rounded-2xl shadow-xl animate-float animation-delay-4000">
                  <div className="flex items-center gap-3">
                     <div className="bg-white/10 p-2 rounded-full text-white"><Users size={16} /></div>
                     <div>
                        <div className="text-sm font-bold text-white">Join the elite</div>
                        <div className="text-xs text-neutral-400">Limited spots/qtr</div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;