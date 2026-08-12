import React from 'react';
import { servicesData } from '../../data/servicesData';
import { ServiceCard } from './ServiceCard';

export const Services = () => {
  return (
    <section className="bg-deep px-[5vw] py-[100px] border-t border-border" id="services">
      <div className="font-inter text-[0.72rem] font-medium tracking-[0.22em] uppercase text-accent mb-3.5 flex items-center gap-2.5 before:content-[''] before:block before:w-6 before:h-[1px] before:bg-accent">
        What We Do
      </div>

      <h2 className="font-condensed text-[clamp(2rem,4vw,3.2rem)] font-extrabold uppercase tracking-[0.01em] text-white leading-none mb-4">
        Security Services
      </h2>

      <p className="font-light text-[1rem] text-silver max-w-[520px] leading-relaxed">
        From installation to around-the-clock monitoring, we cover the full security lifecycle for your facilities.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0.5 mt-14 bg-border">
        {servicesData.map((service) => (
          <ServiceCard key={service.num} {...service} />
        ))}
      </div>
    </section>
  );
};
