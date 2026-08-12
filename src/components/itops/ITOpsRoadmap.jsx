import React from 'react';
import { roadmapPhases } from '../../data/roadmapData';
import { RoadmapPhase } from './RoadmapPhase';

export const ITOpsRoadmap = () => {
  return (
    <section className="bg-ink px-[5vw] py-[100px] border-t border-border" id="itops">
      <div className="font-inter text-[0.72rem] font-medium tracking-[0.22em] uppercase text-accent mb-3.5 flex items-center gap-2.5 before:content-[''] before:block before:w-6 before:h-[1px] before:bg-accent">
        Operational Framework
      </div>

      <h2 className="font-condensed text-[clamp(2rem,4vw,3.2rem)] font-extrabold uppercase tracking-[0.01em] text-white leading-none mb-4">
        IT Operations Roadmap
      </h2>

      <div className="max-w-[680px] mb-16">
        <p className="font-light text-[1rem] text-silver leading-relaxed">
          Michevic operates across the full IT operations lifecycle — from foundational infrastructure to AI-assisted support. Our 17-phase framework ensures every client engagement is structured, traceable, and continuously optimised.
        </p>
      </div>

      {/* Summary Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-[1px] bg-border border border-border mb-12">
        <div className="bg-deep p-3.5 text-center">
          <div className="font-condensed font-black text-[1.6rem] text-accent leading-none">17</div>
          <div className="font-inter text-[0.65rem] tracking-wider uppercase text-silver mt-1">Phases</div>
        </div>
        <div className="bg-deep p-3.5 text-center">
          <div className="font-condensed font-black text-[1.6rem] text-accent leading-none">
            80<span className="text-[1rem]">+</span>
          </div>
          <div className="font-inter text-[0.65rem] tracking-wider uppercase text-silver mt-1">Sub-tasks</div>
        </div>
        <div className="bg-deep p-3.5 text-center">
          <div className="font-condensed font-black text-[1.6rem] text-accent leading-none">24/7</div>
          <div className="font-inter text-[0.65rem] tracking-wider uppercase text-silver mt-1">Monitoring</div>
        </div>
        <div className="bg-deep p-3.5 text-center">
          <div className="font-condensed font-black text-[1.6rem] text-accent leading-none">AI</div>
          <div className="font-inter text-[0.65rem] tracking-wider uppercase text-silver mt-1">Powered Ops</div>
        </div>
        <div className="bg-deep p-3.5 text-center col-span-2 sm:col-span-1">
          <div className="font-condensed font-black text-[1.6rem] text-accent leading-none">Zero</div>
          <div className="font-inter text-[0.65rem] tracking-wider uppercase text-silver mt-1">Single Point Fail</div>
        </div>
      </div>

      {/* Vertical Roadmap Timeline Track */}
      <div className="relative flex flex-col">
        {/* Timeline Spine Line */}
        <div className="absolute left-[28px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent to-accent/10 z-0"></div>

        {roadmapPhases.map((phase) => (
          <RoadmapPhase key={phase.num} {...phase} />
        ))}
      </div>
    </section>
  );
};
