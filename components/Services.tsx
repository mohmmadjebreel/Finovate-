
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Financial Planning",
      image: "https://picsum.photos/id/180/400/500",
      accent: "bg-fin-accent"
    },
    {
      title: "Investment Management",
      image: "https://picsum.photos/id/201/400/500",
      accent: "bg-fin-accent"
    },
    {
      title: "Insurance & Risk",
      image: "https://picsum.photos/id/192/400/500",
      accent: "bg-fin-accent"
    },
    {
      title: "Alternative Investments",
      image: "https://picsum.photos/id/251/400/500",
      accent: "bg-fin-accent"
    }
  ];

  return (
    <section className="py-24 bg-fin-primary text-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-fin-accent text-xs font-bold uppercase tracking-widest">Services</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
              Covering the Full Spectrum of <br />
              <span className="text-fin-accent">Global Financial</span> Services
            </h2>
          </div>
          <button className="bg-white text-fin-primary px-8 py-3 rounded-full font-bold text-sm hover:bg-fin-accent hover:text-fin-primary transition-all">
            Learn more
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="group relative h-[450px] rounded-fin overflow-hidden cursor-pointer transform transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-fin-accent/20"
            >
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8">
                <div className="flex justify-between items-end">
                  <h3 className="text-2xl font-bold leading-tight max-w-[150px]">{service.title}</h3>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-fin-primary group-hover:bg-fin-accent transition-colors">
                    <ArrowUpRight size={24} />
                  </div>
                </div>
                {/* Decorative shape */}
                <div className={`mt-4 h-1 w-12 ${service.accent} transition-all duration-500 group-hover:w-full`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
