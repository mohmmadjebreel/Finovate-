
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Team: React.FC = () => {
  const members = [
    { name: "John Smith", role: "Vice President", image: "https://picsum.photos/id/177/300/300" },
    { name: "Klara Berger", role: "Senior Advisor", image: "https://picsum.photos/id/1027/300/300" },
    { name: "Rebbeka Hof", role: "Investment Lead", image: "https://picsum.photos/id/1011/300/300" },
    { name: "Donald Ferreira", role: "Managing Director", image: "https://picsum.photos/id/1012/300/300" }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Our Team</span>
            <h2 className="text-4xl font-bold text-fin-primary mt-4">Choosing <span className="text-fin-accent">The Right</span> Team</h2>
          </div>
          <button className="hidden md:block bg-fin-primary text-white px-6 py-2 rounded-full text-sm font-bold">
            View All Team
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((m, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[3/4] rounded-fin overflow-hidden mb-6 relative">
                <img 
                  src={m.image} 
                  alt={m.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-fin-primary opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">
                   <ArrowUpRight size={20} />
                </div>
              </div>
              <h3 className="text-xl font-bold text-fin-primary">{m.name}</h3>
              <p className="text-gray-400 text-sm uppercase font-bold tracking-widest mt-1">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
