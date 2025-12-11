import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceBento from './components/ServiceBento';
import AIChatModal from './components/AIChatModal';
import Footer from './components/Footer';
import FeaturedProjects from './components/FeaturedProjects';
import Reviews from './components/Reviews';
import FloatingAIButton from './components/FloatingAIButton';
import RevealOnScroll from './components/RevealOnScroll';
import Pricing from './components/Pricing';
import About from './components/About';

const App: React.FC = () => {
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  const openAI = () => setIsAIModalOpen(true);
  const closeAI = () => setIsAIModalOpen(false);

  return (
    <div className="min-h-screen bg-[#fbfbfd] text-neutral-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar onOpenAI={openAI} />
      
      <main>
        <Hero onOpenAI={openAI} />
        
        <RevealOnScroll>
          <ServiceBento />
        </RevealOnScroll>
        
        {/* Philosophy Section */}
        <section id="philosophy" className="py-24 bg-white border-y border-neutral-100">
            <RevealOnScroll delay={200}>
              <div className="max-w-4xl mx-auto px-4 text-center">
                  <span className="text-blue-600 font-semibold tracking-wider text-xs uppercase mb-6 block">Our Philosophy</span>
                  <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 text-neutral-900 leading-tight">
                    Simplicity is the ultimate sophistication.
                  </h2>
                  <p className="text-xl md:text-2xl text-neutral-500 leading-relaxed font-medium">
                      We believe that the best technology is invisible. It just works. Whether it's a website, an AI agent, or a piece of content, our goal is to reduce friction and maximize impact.
                  </p>
              </div>
            </RevealOnScroll>
        </section>

        <RevealOnScroll>
          <About />
        </RevealOnScroll>

        <RevealOnScroll>
          <FeaturedProjects />
        </RevealOnScroll>

        <RevealOnScroll>
          <Pricing onOpenAI={openAI} />
        </RevealOnScroll>

        <RevealOnScroll>
          <Reviews />
        </RevealOnScroll>

        {/* CTA Section */}
        <section className="py-32 bg-black text-white relative overflow-hidden">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                 <RevealOnScroll>
                   <h2 className="text-4xl md:text-7xl font-bold tracking-tight mb-8">Ready to transform?</h2>
                   <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">Let's build something that defines your industry. Schedule a consultation or chat with our AI to get started.</p>
                   <button 
                      onClick={openAI}
                      className="bg-white text-black px-10 py-5 rounded-full text-xl font-bold hover:bg-gray-200 transition-all transform hover:scale-105 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] animate-soft-pulse hover:animate-none"
                   >
                      Consult Now
                   </button>
                 </RevealOnScroll>
             </div>
             
             {/* Animated Grid Background */}
             <div className="absolute inset-0 opacity-20 pointer-events-none" 
                  style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
             </div>
             <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-20"></div>
        </section>
      </main>

      <Footer />
      
      <AIChatModal isOpen={isAIModalOpen} onClose={closeAI} />
      <FloatingAIButton onClick={openAI} />
    </div>
  );
};

export default App;