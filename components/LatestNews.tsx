
import React from 'react';

const LatestNews: React.FC = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="flex flex-col lg:flex-row min-h-[500px]">
        {/* Newsletter Side */}
        <div className="lg:w-1/2 bg-fin-primary p-12 lg:p-24 flex flex-col justify-center">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-8">
             <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
            Latest News & <br />Resources
          </h2>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg">
            <input 
              type="email" 
              placeholder="Email" 
              className="flex-1 bg-white px-6 py-4 rounded-full outline-none focus:ring-2 focus:ring-fin-accent"
            />
            <button className="bg-fin-accent text-fin-primary px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">
              Subscribe
            </button>
          </form>
        </div>
        
        {/* News Grid Side */}
        <div className="lg:w-1/2 relative bg-gray-100">
           <div className="grid grid-cols-1 md:grid-cols-2 h-full">
              <div className="relative overflow-hidden group h-[300px] lg:h-auto">
                 <img src="https://picsum.photos/id/160/600/600" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="News" />
                 <div className="absolute inset-0 bg-black/40 p-8 flex flex-col justify-end">
                    <span className="text-fin-accent font-bold text-xs uppercase mb-2">Market News</span>
                    <h3 className="text-white font-bold text-xl">Global markets hit record highs in Q3</h3>
                 </div>
              </div>
              <div className="relative overflow-hidden group h-[300px] lg:h-auto">
                 <img src="https://picsum.photos/id/158/600/600" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="News" />
                 <div className="absolute inset-0 bg-black/40 p-8 flex flex-col justify-end">
                    <span className="text-fin-accent font-bold text-xs uppercase mb-2">Company Update</span>
                    <h3 className="text-white font-bold text-xl">Finovate opens new regional office</h3>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
