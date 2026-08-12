import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-ink border-t border-border px-[5vw] py-9 flex items-center justify-between flex-wrap gap-5">
      {/* <div className="font-condensed font-bold text-[0.95rem] tracking-[0.12em] uppercase text-silver">
      </div> */}
      <div className="flex items-center gap-2">
        <img src="/favicon-192x192.png" alt="Michevic Integrated Company Logo" className="h-20" />
        <h3 className="font-condensed font-bold text-[0.95rem] tracking-[0.12em] uppercase text-silver">
          MICHEVIC INTEGRATED COMPANY
        </h3>
      </div>

      <div className="flex gap-6">
        <a href="#services" className="font-inter text-[0.72rem] tracking-[0.1em] uppercase text-silver hover:text-accent transition-colors no-underline">Services</a>
        <a href="#about" className="font-inter text-[0.72rem] tracking-[0.1em] uppercase text-silver hover:text-accent transition-colors no-underline">About</a>
        <a href="#features" className="font-inter text-[0.72rem] tracking-[0.1em] uppercase text-silver hover:text-accent transition-colors no-underline">Features</a>
        <a href="#itops" className="font-inter text-[0.72rem] tracking-[0.1em] uppercase text-silver hover:text-accent transition-colors no-underline">IT Operations</a>
        <a href="#contact" className="font-inter text-[0.72rem] tracking-[0.1em] uppercase text-silver hover:text-accent transition-colors no-underline">Contact</a>
      </div>

      <div className="font-inter text-[0.72rem] text-border tracking-wider">
        © 2025 Michevic Integrated Company. All rights reserved.
      </div>
    </footer>
  );
};
