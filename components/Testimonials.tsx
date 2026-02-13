
import React from 'react';
import { Quote, Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      text: "Finovate has been instrumental in our growth. Their team took the time to truly understand our needs and helped us eliminate inefficiencies.",
      author: "Carlos Martinez",
      position: "MXX - CEO",
      image: "https://picsum.photos/id/1005/60/60"
    },
    {
      text: "The financial strategies provided were game-changing. We've seen a consistent 15% increase in our portfolio performance since switching.",
      author: "Elena Petrova",
      position: "Global Tech CFO",
      image: "https://picsum.photos/id/1025/60/60"
    },
    {
      text: "Professional, transparent, and highly knowledgeable. They are the partners every growing business needs in today's economy.",
      author: "Sarah Jenkins",
      position: "Venture Partner",
      image: "https://picsum.photos/id/64/60/60"
    }
  ];

  return (
    <section className="py-24 bg-fin-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Testimonials</span>
            <h2 className="text-4xl font-bold text-fin-primary mt-6 mb-8 leading-tight">
              Client <span className="text-fin-accent">Experiences</span> That Speak for Themselves
            </h2>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://picsum.photos/id/${100+i}/40/40`} className="w-10 h-10 rounded-full border-2 border-white" alt="Client" />
                ))}
              </div>
              <div>
                <div className="flex text-fin-accent">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-sm font-bold text-fin-primary">4.9/5 Google Reviews</p>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-2 relative">
             <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar">
                {reviews.map((r, i) => (
                  <div key={i} className="min-w-full md:min-w-[450px] bg-white p-10 rounded-fin shadow-xl snap-center flex flex-col justify-between">
                    <div>
                      <Quote className="text-fin-accent mb-6" size={40} />
                      <p className="text-gray-600 text-lg italic leading-relaxed mb-8">"{r.text}"</p>
                    </div>
                    <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                      <img src={r.image} className="w-14 h-14 rounded-full object-cover" alt={r.author} />
                      <div>
                        <h4 className="font-bold text-fin-primary">{r.author}</h4>
                        <p className="text-xs text-gray-400 uppercase tracking-widest">{r.position}</p>
                      </div>
                    </div>
                  </div>
                ))}
             </div>
             {/* Simple navigation indicator dots could go here */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
