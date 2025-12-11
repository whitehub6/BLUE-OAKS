import React from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenAI: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenAI }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 glass border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center cursor-pointer">
             <a href="#" className="text-xl font-semibold tracking-tight text-neutral-900">Blueoaks.</a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-xs font-medium text-neutral-600 hover:text-black transition-colors">Services</a>
            <a href="#about" className="text-xs font-medium text-neutral-600 hover:text-black transition-colors">About</a>
            <a href="#work" className="text-xs font-medium text-neutral-600 hover:text-black transition-colors">Work</a>
            <a href="#pricing" className="text-xs font-medium text-neutral-600 hover:text-black transition-colors">Pricing</a>
            <a href="#reviews" className="text-xs font-medium text-neutral-600 hover:text-black transition-colors">Reviews</a>
            <button 
              onClick={onOpenAI}
              className="bg-black text-white text-xs px-4 py-2 rounded-full font-medium hover:bg-neutral-800 transition-all transform hover:scale-105"
            >
              Consult AI
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-neutral-900">
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full glass border-b border-gray-200/50 p-4 animate-fade-in">
          <div className="flex flex-col space-y-4">
             <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-neutral-900">Services</a>
             <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-neutral-900">About</a>
             <a href="#work" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-neutral-900">Work</a>
             <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-neutral-900">Pricing</a>
             <button 
               onClick={() => { onOpenAI(); setIsMenuOpen(false); }}
               className="bg-black text-white text-sm px-4 py-3 rounded-lg font-medium text-center"
             >
               Consult AI
             </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;