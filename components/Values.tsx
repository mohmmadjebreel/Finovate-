
import React from 'react';

const Values: React.FC = () => {
  const values = [
    {
      title: "Integrity",
      text: "We uphold the highest ethical standards in every interaction, ensuring transparency and trust in our work.",
      icon: "bg-fin-accent"
    },
    {
      title: "Client Focus",
      text: "Our clients' goals are our priority. We listen carefully and deliver solutions that truly meet their needs.",
      icon: "bg-fin-accent"
    },
    {
      title: "Risk Resilience",
      text: "We navigate volatility with discipline and foresight to preserve and grow wealth through market cycles.",
      icon: "bg-fin-primary"
    },
    {
      title: "Expertise",
      text: "A team of seasoned professionals dedicated to providing world-class financial advice and insights.",
      icon: "bg-black"
    }
  ];

  return (
    <section className="py-24 bg-fin-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Our Values</span>
          <h2 className="text-3xl md:text-5xl font-bold text-fin-primary mt-4">
            We Listen, <span className="text-fin-accent">Think Independently,</span> <br />
            Advise & Take Action
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <div key={i} className="bg-white p-8 rounded-fin hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center gap-1 mb-6">
                {[...Array(4)].map((_, dot) => (
                  <div key={dot} className={`w-3 h-3 rounded-full ${dot === 0 ? v.icon : 'bg-gray-100'}`}></div>
                ))}
              </div>
              <h3 className="text-xl font-bold text-fin-primary mb-4">{v.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
