import React, { useState, useEffect } from 'react';
import { Sparkles, MessageCircle } from 'lucide-react';

interface FloatingAIButtonProps {
  onClick: () => void;
}

const FloatingAIButton: React.FC<FloatingAIButtonProps> = ({ onClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000); // Delay appearance
    
    // Show tooltip periodically to grab attention
    const tooltipTimer = setInterval(() => {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 4000);
    }, 15000);

    return () => {
      clearTimeout(timer);
      clearInterval(tooltipTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-8 right-8 z-40 flex flex-col items-end gap-2 animate-fade-in-up">
      {/* Tooltip Bubble */}
      <div 
        className={`bg-white px-4 py-2 rounded-xl shadow-lg border border-gray-100 mb-2 transition-all duration-300 origin-bottom-right transform ${showTooltip ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-4 pointer-events-none'}`}
      >
        <p className="text-sm font-medium text-neutral-800 whitespace-nowrap">
          Questions? Ask our AI Architect.
        </p>
        <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white transform rotate-45 border-r border-b border-gray-100"></div>
      </div>

      <button
        onClick={onClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="group relative flex items-center justify-center w-14 h-14 bg-black text-white rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 ease-spring"
      >
        {/* Pulsing ring */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-20 animate-ping"></span>
        
        <Sparkles size={24} className="group-hover:opacity-0 transition-opacity absolute" />
        <MessageCircle size={24} className="opacity-0 group-hover:opacity-100 transition-opacity absolute" />
      </button>
    </div>
  );
};

export default FloatingAIButton;