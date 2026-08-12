import React from 'react';
import { SocDiagram } from './SocDiagram';
import { AboutList } from './AboutList';

export const About = () => {
  return (
    <section className="bg-ink px-[5vw] py-[100px] border-t border-border" id="about">
      <div className="font-inter text-[0.72rem] font-medium tracking-[0.22em] uppercase text-accent mb-3.5 flex items-center gap-2.5 before:content-[''] before:block before:w-6 before:h-[1px] before:bg-accent">
        Who We Are
      </div>

      <h2 className="font-condensed text-[clamp(2rem,4vw,3.2rem)] font-extrabold uppercase tracking-[0.01em] text-white leading-tight mb-4">
        About Michevic<br />Integrated Company
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mt-16">
        <div>
          <SocDiagram />
        </div>

        <div>
          <p className="text-[1rem] text-silver font-light leading-relaxed mb-6">
            Michevic Integrated Company is a Nigerian security technology firm specializing in the design, supply, installation, and management of integrated electronic security systems for commercial, industrial, and residential clients.
          </p>

          <p className="text-[1rem] text-silver font-light leading-relaxed">
            With a team of certified engineers and security professionals, we bring international-standard solutions to organizations that demand reliability, scalability, and intelligent threat response.
          </p>

          <AboutList />
        </div>
      </div>
    </section>
  );
};
