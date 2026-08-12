import React from 'react';
import { ContactInfo } from './ContactInfo';
import { ContactForm } from './ContactForm';

export const Contact = () => {
  return (
    <section className="bg-deep px-[5vw] py-[100px] border-t border-border" id="contact">
      <div className="font-inter text-[0.72rem] font-medium tracking-[0.22em] uppercase text-accent mb-3.5 flex items-center gap-2.5 before:content-[''] before:block before:w-6 before:h-[1px] before:bg-accent">
        Reach Us
      </div>

      <h2 className="font-condensed text-[clamp(2rem,4vw,3.2rem)] font-extrabold uppercase tracking-[0.01em] text-white leading-none">
        Start a Conversation
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start mt-16">
        <ContactInfo />
        <ContactForm />
      </div>
    </section>
  );
};
