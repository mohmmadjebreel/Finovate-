
import React from 'react';
import { ArrowUpRight, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-24" id="contact">
      {/* Final CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 border-b border-gray-100">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
               <div className="w-8 h-8 bg-fin-accent rounded-full"></div>
               <span className="text-xl font-bold text-fin-primary">Finovate</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-fin-primary leading-tight">
              Ready to <span className="text-fin-accent italic">Take Control</span> of <br />your Finances?
            </h2>
            <p className="text-gray-500 mt-6 text-lg max-w-xl">
              Join thousands of clients who trust Finovate for their financial future. Let's build your legacy together.
            </p>
          </div>
          <button className="bg-fin-primary text-white px-10 py-5 rounded-fin flex items-center gap-4 text-xl font-bold hover:bg-opacity-95 transition-all group">
            Free Consultation
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-fin-accent group-hover:text-fin-primary transition-colors">
              <ArrowUpRight size={24} />
            </div>
          </button>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <h4 className="font-bold text-fin-primary uppercase tracking-widest text-sm">Services</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-fin-primary transition-colors">Financial Planning</a></li>
              <li><a href="#" className="hover:text-fin-primary transition-colors">Wealth Management</a></li>
              <li><a href="#" className="hover:text-fin-primary transition-colors">Tax Advisory</a></li>
              <li><a href="#" className="hover:text-fin-primary transition-colors">Risk Insurance</a></li>
            </ul>
          </div>
          <div className="space-y-6">
             <h4 className="font-bold text-fin-primary uppercase tracking-widest text-sm">Company</h4>
             <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-fin-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-fin-primary transition-colors">Our Team</a></li>
              <li><a href="#" className="hover:text-fin-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-fin-primary transition-colors">Insights</a></li>
            </ul>
          </div>
          <div className="space-y-6">
             <h4 className="font-bold text-fin-primary uppercase tracking-widest text-sm">Legal</h4>
             <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-fin-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-fin-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-fin-primary transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-fin-primary transition-colors">Disclosures</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold text-fin-primary uppercase tracking-widest text-sm">Contact Info</h4>
            <div className="space-y-4 text-gray-500">
              <p>1140 Harrison St, CA 94103</p>
              <p>+1 (122) 800 88 08</p>
              <p>office@finovate.com</p>
              <div className="flex gap-4 pt-4">
                <a href="#" className="p-2 bg-fin-light rounded-full text-fin-primary hover:bg-fin-accent transition-colors"><Facebook size={20} /></a>
                <a href="#" className="p-2 bg-fin-light rounded-full text-fin-primary hover:bg-fin-accent transition-colors"><Twitter size={20} /></a>
                <a href="#" className="p-2 bg-fin-light rounded-full text-fin-primary hover:bg-fin-accent transition-colors"><Instagram size={20} /></a>
                <a href="#" className="p-2 bg-fin-light rounded-full text-fin-primary hover:bg-fin-accent transition-colors"><Linkedin size={20} /></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-fin-light py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <p>© 2025 Finovate. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-fin-primary">Terms & Conditions</a>
            <a href="#" className="hover:text-fin-primary">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
