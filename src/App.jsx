import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/services/Services';
import { About } from './components/about/About';
import { Features } from './components/features/Features';
import { ITOpsRoadmap } from './components/itops/ITOpsRoadmap';
import { Contact } from './components/contact/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-ink text-text selection:bg-accent selection:text-ink">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Features />
        {/* <ITOpsRoadmap /> */}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
