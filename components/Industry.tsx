
import React from 'react';
import { Target, Shield, Zap } from 'lucide-react';

const Industry: React.FC = () => {
  const items = [
    {
      icon: <Target className="text-fin-primary" size={32} />,
      title: "Strategic Vision",
      text: "Crafting paths to financial success through innovation."
    },
    {
      icon: <Shield className="text-fin-primary" size={32} />,
      title: "Secure Future",
      text: "Protecting your wealth with robust risk management."
    },
    {
      icon: <Zap className="text-fin-primary" size={32} />,
      title: "Rapid Growth",
      text: "Accelerating your portfolio through smart investments."
    }
  ];

  return (
    <section className="py-24 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="bg-fin-light text-fin-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Who We Are</span>
            <h2 className="text-4xl md:text-5xl font-bold text-fin-primary mt-6 leading-tight">
              Founded by Industry Trailblazers who Continue to <span className="text-fin-accent italic">Lead the Way.</span>
            </h2>
            <div className="mt-8 flex gap-4">
              <button className="bg-fin-primary text-white px-6 py-2 rounded-fin text-sm font-medium hover:bg-opacity-95 transition-all">
                Learn More
              </button>
              <button className="bg-transparent border border-gray-200 text-gray-700 px-6 py-2 rounded-fin text-sm font-medium hover:bg-fin-light transition-all">
                Our Philosophy
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {items.map((item, idx) => (
              <div key={idx} className="flex flex-col items-start gap-4 p-6 bg-fin-light rounded-fin hover:shadow-lg transition-shadow duration-300">
                <div className="p-3 bg-white rounded-lg shadow-sm">
                  {item.icon}
                </div>
                <h3 className="font-bold text-fin-primary text-lg">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Industry;
