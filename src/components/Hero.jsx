import React from 'react';
import { MonitorWall } from './hero/MonitorWall';
import { HeroStats } from './hero/HeroStats';

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center lg:items-end px-[5vw] pt-[120px] pb-[60px] lg:pt-0 lg:pb-[80px] relative overflow-hidden" id="home">
      {/* Background Gradients & Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_70%_40%,rgba(124,58,237,.10)_0%,transparent_70%),radial-gradient(ellipse_40%_80%_at_90%_60%,rgba(124,58,237,.06)_0%,transparent_70%),linear-gradient(175deg,#120E1F_0%,#0A0813_60%)]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(124,58,237,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(124,58,237,.06)_1px,transparent_1px)] bg-[size:48px_48px]"></div>
        <div className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent animate-sweep opacity-50"></div>
      </div>

      {/* Monitor Wall Visualization */}
      <MonitorWall />

      {/* Hero Content */}
      <div className="relative z-10 max-w-[560px]">
        <p className="font-inter text-[0.75rem] font-medium tracking-[0.2em] uppercase text-accent mb-5 flex items-center gap-2.5 before:content-[''] before:block before:w-8 before:h-[1px] before:bg-accent">
          Integrated Security Solutions
        </p>

        <h1 className="font-condensed text-[clamp(3rem,6vw,5.2rem)] font-black leading-[0.95] uppercase tracking-[-0.01em] text-white mb-6">
          <span className="text-stroke-outline block">Protecting</span>
          <span className="text-accent block">What Matters</span>
          Most.
        </h1>

        <p className="font-light text-[1.05rem] text-silver max-w-[420px] mb-9 leading-relaxed">
          Michevic Integrated Company delivers enterprise-grade CCTV surveillance and access control systems — purpose-built for organizations that demand total security confidence.
        </p>

        <div className="flex gap-3.5 flex-wrap items-center">
          <a href="#contact" className="bg-accent3 text-white font-condensed font-bold text-[1rem] tracking-[0.1em] uppercase px-8 py-3.5 border-none cursor-pointer clip-button-lg hover:bg-[#B0185F] hover:-translate-y-0.5 transition-all duration-200 no-underline inline-block">
            Request a Consultation
          </a>
          <a
            href="#services"
            className="p-[1px] bg-border hover:bg-[#B0185F] clip-button-lg transition-all duration-200 hover:-translate-y-0.5 no-underline inline-block group"
          >
            <span className="bg-ink group-hover:bg-deep text-white  font-condensed font-semibold text-[1rem] tracking-[0.1em] uppercase px-8 py-3.5 block clip-button-lg transition-colors duration-200">
              Our Services
            </span>
          </a>
        </div>

        <HeroStats />
      </div>
    </section>
  );
};
