
import React, { useState } from 'react';
import { Menu, X, Search, Grid } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-fin-accent rounded-full flex items-center justify-center">
              <span className="text-fin-primary font-bold text-xl">F</span>
            </div>
            <span className="text-2xl font-bold text-fin-primary tracking-tight">Finovate</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-fin-primary font-medium transition-colors">Home</a>
            <a href="#services" className="text-gray-700 hover:text-fin-primary font-medium transition-colors">Services</a>
            <a href="#about" className="text-gray-700 hover:text-fin-primary font-medium transition-colors">About</a>
            <a href="#insights" className="text-gray-700 hover:text-fin-primary font-medium transition-colors">Insights</a>
            <a href="#contact" className="text-gray-700 hover:text-fin-primary font-medium transition-colors">Contact</a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 text-gray-500 hover:text-fin-primary"><Search size={20} /></button>
            <button className="p-2 text-gray-500 hover:text-fin-primary"><Grid size={20} /></button>
            <button className="bg-fin-primary text-white px-6 py-2.5 rounded-fin font-medium hover:bg-opacity-90 transition-all shadow-md">
              Get Started
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-4 text-lg font-medium text-gray-700 hover:bg-fin-light">Home</a>
            <a href="#services" className="block px-3 py-4 text-lg font-medium text-gray-700 hover:bg-fin-light">Services</a>
            <a href="#about" className="block px-3 py-4 text-lg font-medium text-gray-700 hover:bg-fin-light">About</a>
            <a href="#insights" className="block px-3 py-4 text-lg font-medium text-gray-700 hover:bg-fin-light">Insights</a>
            <button className="w-full mt-4 bg-fin-primary text-white py-4 rounded-fin font-bold">Get Started</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
