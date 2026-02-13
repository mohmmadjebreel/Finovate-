
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-square rounded-fin overflow-hidden">
              <img 
                src="https://picsum.photos/id/60/800/800" 
                alt="Client consulting" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-fin-accent p-8 rounded-fin shadow-xl hidden md:block">
              <p className="text-fin-primary font-bold text-4xl">15+</p>
              <p className="text-fin-primary text-xs font-bold uppercase tracking-widest">Years Experience</p>
            </div>
          </div>
          
          <div>
            <span className="bg-fin-light text-fin-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Why Us?</span>
            <h2 className="text-4xl md:text-5xl font-bold text-fin-primary mt-6 mb-8 leading-tight">
              You'll Know What <span className="bg-fin-accent px-2">Steps to Take Next</span>
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              We provide clear, actionable financial strategies tailored to your unique journey. No jargon, just results.
            </p>
            
            <ul className="space-y-4 mb-10">
              {['Transparent Fees', 'Expert Advisory', 'Personalized Approach', 'Proven Track Record'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-700 font-medium">
                  <CheckCircle2 className="text-fin-primary" size={24} />
                  {item}
                </li>
              ))}
            </ul>

            <button className="bg-fin-primary text-white px-8 py-4 rounded-fin font-bold hover:bg-opacity-95 transition-all shadow-lg shadow-fin-primary/20">
              Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
