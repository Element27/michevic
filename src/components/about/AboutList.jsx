import React from 'react';

const aboutItems = [
  {
    title: "Certified Engineers",
    desc: "Trained professionals with international certifications in security systems design and integration."
  },
  {
    title: "End-to-End Delivery",
    desc: "We handle everything from site survey and system design through installation, commissioning, and ongoing support."
  },
  {
    title: "Scalable Architecture",
    desc: "Systems that grow with your organization — from a single building to a nationwide multi-site deployment."
  },
  {
    title: "Local Expertise",
    desc: "Deep understanding of the Nigerian security landscape with a rapid-response support network."
  }
];

export const AboutList = () => {
  return (
    <ul className="mt-7 list-none p-0">
      {aboutItems.map((item, idx) => (
        <li key={idx} className="flex items-start gap-3.5 py-3.5 border-b border-border text-[0.95rem] text-silver font-light leading-relaxed">
          <span className="font-condensed font-bold text-accent text-[0.9rem] flex-shrink-0 mt-0.5">//</span>
          <div>
            <strong className="text-white font-semibold block">{item.title}</strong>
            {item.desc}
          </div>
        </li>
      ))}
    </ul>
  );
};
