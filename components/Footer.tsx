import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-neutral-100 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <span className="text-xl font-bold tracking-tight text-neutral-900">Blueoaks.</span>
            <p className="mt-4 text-sm text-neutral-500">
              San Francisco, CA<br />
              Designed in California.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-neutral-900 mb-4 text-sm">Services</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-sm text-neutral-500 hover:text-blue-600 transition-colors">Web Development</a></li>
              <li><a href="#services" className="text-sm text-neutral-500 hover:text-blue-600 transition-colors">AI Integration</a></li>
              <li><a href="#services" className="text-sm text-neutral-500 hover:text-blue-600 transition-colors">UI Design</a></li>
              <li><a href="#services" className="text-sm text-neutral-500 hover:text-blue-600 transition-colors">Content Strategy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-neutral-900 mb-4 text-sm">Company</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-sm text-neutral-500 hover:text-blue-600 transition-colors">About</a></li>
              <li><a href="#pricing" className="text-sm text-neutral-500 hover:text-blue-600 transition-colors">Pricing</a></li>
              <li><a href="#work" className="text-sm text-neutral-500 hover:text-blue-600 transition-colors">Work</a></li>
              <li><a href="#" className="text-sm text-neutral-500 hover:text-blue-600 transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-neutral-900 mb-4 text-sm">Connect</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-neutral-500 hover:text-blue-600 transition-colors">Twitter</a></li>
              <li><a href="#" className="text-sm text-neutral-500 hover:text-blue-600 transition-colors">LinkedIn</a></li>
              <li><a href="#" className="text-sm text-neutral-500 hover:text-blue-600 transition-colors">Instagram</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-neutral-400">© 2024 Blueoaks Consulting Inc. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
             <span className="text-xs text-neutral-400">United States</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;