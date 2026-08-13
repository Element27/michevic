import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0813]/90 backdrop-blur-md border-b border-border px-[5vw] h-auto lg:h-[68px] flex items-center justify-between transition-all duration-300 py-4">
      {/* <a href="#" className="flex items-center gap-3 no-underline group">
        <div className="w-[36px] h-[36px] border-2 border-accent [clip-path:polygon(50%_0%,100%_25%,100%_70%,50%_100%,0%_70%,0%_25%)] bg-gradient-to-br from-panel to-border flex items-center justify-center relative transition-transform duration-300 group-hover:scale-105">
          <span className="text-accent text-[13px]">✦</span>
        </div>
        <span className="font-condensed font-bold text-[1.1rem] tracking-[0.12em] text-white uppercase">
          <em className="not-italic text-accent">MICHEVIC</em> INTEGRATED
        </span>
      </a> */}
      <div className='w-80 sm:hidden block'>
        {/* <img
          src='/logo_primary.png'
          alt="Michevic Integrated Company"
        /> */}
        <img src="/favicon-192x192.png" alt="Michevic Integrated Company Logo" className="h-12" />
      </div>
      <div className='w-80 sm:block hidden'>

        {/* <img src="/favicon-192x192.png" alt="Michevic Integrated Company Logo" className="h-20" /> */}
        <img
          src='/logo_primary.png'
          alt="Michevic Integrated Company"
        />
      </div>

      {/* Desktop Links */}
      <ul className="hidden md:flex gap-8 list-none items-center m-0 p-0">
        <li><a href="#services" className="font-inter text-[0.82rem] font-medium tracking-[0.1em] uppercase text-silver hover:text-[#B0185F] transition-colors duration-200">Services</a></li>
        <li><a href="#about" className="font-inter text-[0.82rem] font-medium tracking-[0.1em] uppercase text-silver hover:text-[#B0185F] transition-colors duration-200">About</a></li>
        <li><a href="#features" className="font-inter text-[0.82rem] font-medium tracking-[0.1em] uppercase text-silver hover:text-[#B0185F] transition-colors duration-200">Features</a></li>
        {/* <li><a href="#itops" className="font-inter text-[0.82rem] font-medium tracking-[0.1em] uppercase text-silver hover:text-[#B0185F] transition-colors duration-200">IT Operations</a></li> */}
        <li><a href="#contact" className="font-inter text-[0.82rem] font-medium tracking-[0.1em] uppercase text-silver hover:text-[#B0185F] transition-colors duration-200">Contact</a></li>
      </ul>

      {/* CTA Button */}
      <a
        href="#contact"
        className="hidden md:inline-block bg-accent3 text-white font-condensed font-bold text-[0.9rem] tracking-[0.1em] uppercase px-5 py-2.5 border-none cursor-pointer clip-button hover:bg-[#B0185F] transition-colors duration-200 no-underline"
      >
        Get Protected
      </a>

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden text-silver hover:text-accent p-2 focus:outline-none"
        aria-label="Toggle Navigation"
      >
        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="absolute top-[68px] left-0 right-0 bg-deep border-b border-border p-6 flex flex-col gap-4 md:hidden shadow-xl animate-fadeIn">
          <a onClick={() => setMobileOpen(false)} href="#services" className="font-inter text-sm tracking-wider uppercase text-silver hover:text-accent py-2 border-b border-border/50">Services</a>
          <a onClick={() => setMobileOpen(false)} href="#about" className="font-inter text-sm tracking-wider uppercase text-silver hover:text-accent py-2 border-b border-border/50">About</a>
          <a onClick={() => setMobileOpen(false)} href="#features" className="font-inter text-sm tracking-wider uppercase text-silver hover:text-accent py-2 border-b border-border/50">Features</a>
          {/* <a onClick={() => setMobileOpen(false)} href="#itops" className="font-inter text-sm tracking-wider uppercase text-silver hover:text-accent py-2 border-b border-border/50">IT Operations</a> */}
          <a onClick={() => setMobileOpen(false)} href="#contact" className="font-inter text-sm tracking-wider uppercase text-silver hover:text-accent py-2 border-b border-border/50">Contact</a>
          <a onClick={() => setMobileOpen(false)} href="#contact" className="bg-accent3 text-white font-condensed font-bold text-center tracking-wider uppercase py-3 clip-button mt-2 hover:bg-[#B0185F]">Get Protected</a>
        </div>
      )}
    </nav>
  );
};
