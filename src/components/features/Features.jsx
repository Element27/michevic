import React from 'react';
import { featuresData } from '../../data/featuresData';
import { FeatureItem } from './FeatureItem';

export const Features = () => {
  return (
    <section className="bg-ink px-[5vw] py-[100px] border-t border-border" id="features">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end mb-16">
        <div>
          <div className="font-inter text-[0.72rem] font-medium tracking-[0.22em] uppercase text-accent mb-3.5 flex items-center gap-2.5 before:content-[''] before:block before:w-6 before:h-[1px] before:bg-accent">
            Why Michevic
          </div>
          <h2 className="font-condensed text-[clamp(2rem,4vw,3.2rem)] font-extrabold uppercase tracking-[0.01em] text-white leading-none">
            Built-In Advantages
          </h2>
        </div>
        <p className="font-light text-[1rem] text-silver leading-relaxed">
          Every installation is engineered for long-term performance, not just day-one functionality. Here is what that means in practice.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-border border border-border">
        {featuresData.map((feature, idx) => (
          <FeatureItem key={idx} {...feature} />
        ))}
      </div>
    </section>
  );
};
