
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-fin-primary leading-tight animate-[fadeIn_1s_ease-out]">
            Investing For <br />
            <span className="text-black/80">Tomorrow, </span>
            <span className="text-fin-accent italic font-heading">Together</span>
          </h1>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4 animate-[fadeIn_1s_ease-out_0.2s_both]">
            <button className="bg-fin-primary text-white px-8 py-3.5 rounded-fin flex items-center justify-center gap-2 group hover:bg-opacity-95 transition-all">
              Let's get started
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
            </button>
            <button className="bg-transparent border border-gray-200 text-gray-700 px-8 py-3.5 rounded-fin hover:bg-fin-light transition-all">
              Schedule a Call
            </button>
          </div>
        </div>

        <div className="relative mt-16 max-w-5xl mx-auto animate-[fadeIn_1s_ease-out_0.4s_both]">
          <div className="aspect-[16/7] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/id/442/1200/600" 
              alt="Team discussing finance" 
              className="w-full h-full object-cover grayscale-[0.2]"
              loading="lazy"
            />
          </div>

          {/* Floating Asset Cards */}
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-4 px-4">
            <div className="bg-white p-6 rounded-fin shadow-xl flex flex-col gap-3">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Assets</span>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-fin-accent/20 rounded-lg flex items-center justify-center">
                  <div className="w-8 h-8 bg-fin-accent rounded-sm rotate-45"></div>
                </div>
                <div>
                  <p className="text-2xl font-bold text-fin-primary">$28.90M</p>
                  <p className="text-xs text-gray-500">Assets under management</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-fin shadow-xl flex flex-col gap-3">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Professionals</span>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-fin-primary/10 rounded-lg flex items-center justify-center">
                   <img src="https://picsum.photos/id/1012/50/50" className="w-10 h-10 rounded-full border-2 border-white" alt="Team member" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-fin-primary">120+</p>
                  <p className="text-xs text-gray-500">Global expert team</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-fin shadow-xl flex flex-col gap-3">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Trust</span>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-fin-light rounded-lg flex items-center justify-center">
                  <div className="text-fin-primary font-bold text-xl">2016</div>
                </div>
                <div>
                  <p className="text-2xl font-bold text-fin-primary">Earning Trust</p>
                  <p className="text-xs text-gray-500">Client trust since 2016</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
