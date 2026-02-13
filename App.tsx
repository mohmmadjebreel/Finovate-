
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Industry from './components/Industry';
import Services from './components/Services';
import Values from './components/Values';
import AboutSection from './components/AboutSection';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Experts from './components/Experts';
import FAQs from './components/FAQs';
import LatestNews from './components/LatestNews';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Industry />
        <Services />
        <Values />
        <AboutSection />
        <Team />
        <Testimonials />
        <Experts />
        <FAQs />
        <LatestNews />
      </main>
      <Footer />
    </div>
  );
}

export default App;
