
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQs: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "What should a financial plan include?",
      a: "A comprehensive financial plan should include your financial goals, a budget analysis, retirement strategies, risk assessment, and tax planning considerations."
    },
    {
      q: "Can you help me plan for retirement?",
      a: "Yes, our retirement planning services focus on wealth preservation, income generation, and ensuring you can maintain your lifestyle after working years."
    },
    {
      q: "What is your investment philosophy?",
      a: "We believe in disciplined, long-term diversification across global markets, focusing on risk-adjusted returns tailored to each client's specific profile."
    },
    {
      q: "Will I have a dedicated advisor?",
      a: "Absolutely. Every client is assigned a primary advisor who coordinates our internal specialists to provide a seamless wealth management experience."
    }
  ];

  return (
    <section className="py-24 bg-fin-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">FAQ</span>
            <h2 className="text-4xl font-bold text-fin-primary mt-4 mb-6">Financial Planning FAQ's</h2>
            <p className="text-gray-500 mb-8 max-w-md">Common questions about financial planning and investing with Finovate. Learn more about our process.</p>
            <button className="bg-fin-primary text-white px-8 py-3 rounded-fin font-bold">Contact Us</button>
          </div>
          
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div key={i} className="bg-white border-b border-gray-100 last:border-0 rounded-fin overflow-hidden">
                <button 
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-fin-primary text-lg">{f.q}</span>
                  <div className="flex-shrink-0">
                    {openIdx === i ? <Minus className="text-fin-accent" /> : <Plus className="text-gray-300" />}
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openIdx === i ? 'max-h-96 opacity-100 p-6 pt-0' : 'max-h-0 opacity-0'}`}>
                  <p className="text-gray-500 leading-relaxed">{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQs;
