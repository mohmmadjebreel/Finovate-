
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Experts: React.FC = () => {
  const articles = [
    {
      title: "Use Physician Lifecycle Planning to Maximize Your Financial Potential",
      image: "https://picsum.photos/id/1/600/400",
      tag: "Financing"
    },
    {
      title: "Diversity, Equity, and Inclusion: The 2025 Annual Financial Impact Report",
      image: "https://picsum.photos/id/2/600/400",
      tag: "Report",
      isSpecial: true
    },
    {
      title: "How to Overcome the Impact of Inflation on Long-term Savings",
      image: "https://picsum.photos/id/3/600/400",
      tag: "Advise"
    }
  ];

  return (
    <section className="py-24 bg-white" id="insights">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Insights</span>
            <h2 className="text-4xl font-bold text-fin-primary mt-4">Hear <span className="text-fin-accent">Directly</span> From Finovate Experts</h2>
          </div>
          <button className="text-fin-primary font-bold flex items-center gap-2 hover:gap-4 transition-all">
            More Insights <ArrowUpRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((a, i) => (
            <div key={i} className={`group cursor-pointer flex flex-col ${a.isSpecial ? 'bg-fin-primary text-white p-8 rounded-fin scale-105 shadow-2xl z-10' : ''}`}>
              {!a.isSpecial && (
                <div className="aspect-[16/10] overflow-hidden rounded-fin mb-6">
                  <img src={a.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={a.title} />
                </div>
              )}
              
              <div className="flex-1">
                <span className={`text-[10px] uppercase font-bold tracking-widest ${a.isSpecial ? 'text-fin-accent' : 'text-gray-400'}`}>
                  {a.tag}
                </span>
                <h3 className={`text-xl font-bold mt-4 leading-snug group-hover:text-fin-accent transition-colors ${a.isSpecial ? 'text-2xl mb-12' : 'text-fin-primary'}`}>
                  {a.title}
                </h3>
                {a.isSpecial && (
                   <div className="mt-auto flex justify-between items-end">
                      <div className="w-32 h-32 bg-fin-accent rounded-fin rotate-12 opacity-80 overflow-hidden shadow-inner">
                         <img src="https://picsum.photos/id/42/150/150" className="object-cover w-full h-full" alt="Report icon" />
                      </div>
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-fin-primary">
                         <ArrowUpRight size={24} />
                      </div>
                   </div>
                )}
              </div>
              {!a.isSpecial && (
                <div className="mt-6 flex justify-end">
                  <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center text-fin-primary group-hover:bg-fin-primary group-hover:text-white transition-all">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experts;
