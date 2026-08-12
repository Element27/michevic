import React from 'react';
import { Network, Headphones, Shield, Cpu, Globe, Smartphone } from 'lucide-react';

const specializations = [
  {
    title: "ICT Infrastructure",
    desc: "We design, install, and maintain scalable ICT systems that optimize operations, ensuring seamless connectivity and reliability for your business processes.",
    icon: Network
  },
  {
    title: "IT Support Services",
    desc: "Our team provides proactive and responsive IT support to minimize downtime, enhance productivity, and resolve technical issues efficiently.",
    icon: Headphones
  },
  {
    title: "Intelligent IP Security Surveillance Systems",
    desc: "We deliver cutting-edge security solutions, integrating advanced IP-based surveillance systems to protect your assets and ensure peace of mind.",
    icon: Shield
  },
  {
    title: "Supply of IT Equipment",
    desc: "We source and supply high-quality, industry-standard IT equipment to meet your operational requirements and business goals.",
    icon: Cpu
  },
  {
    title: "Responsive Website Development",
    desc: "Our expert developers create visually appealing, user-friendly, and fully responsive websites designed to enhance your online presence and engage your target audience effectively.",
    icon: Globe
  },
  {
    title: "Cross Platform App Development",
    desc: "We build seamless cross-platform apps that delivers a unified user experience across iOS and Android.",
    icon: Smartphone
  }
];

export const About = () => {
  return (
    <section className="bg-ink px-[5vw] py-[100px] border-t border-border" id="about">
      <div className="font-inter text-[0.72rem] font-medium tracking-[0.22em] uppercase text-accent mb-3.5 flex items-center gap-2.5 before:content-[''] before:block before:w-6 before:h-[1px] before:bg-accent">
        Who We Are
      </div>

      <h2 className="font-condensed text-[clamp(2.2rem,5vw,3.8rem)] font-black uppercase tracking-[-0.01em] text-white leading-tight mb-6">
        <span className="text-stroke-outline block">Empowering Modern Businesses</span>
        <span className="text-accent block">Innovative & Impactful</span>
        Technology Solutions.
      </h2>

      <p className="font-light text-[1.05rem] text-silver max-w-[760px] mb-12 leading-relaxed">
        At Michevic Integrated Company, we are dedicated to delivering exceptional solutions tailored to meet the evolving needs of modern businesses. Our professional team specializes in the following key areas:
      </p>

      {/* Specialization Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-border border border-border mb-12">
        {specializations
          ?.filter((item) => Boolean(item && (item.title?.trim() || item.desc?.trim() || item.icon)))
          .map((item, idx) => {
            const IconComponent = item?.icon || Shield;
            const hasTitle = Boolean(item?.title?.trim());
            const hasDesc = Boolean(item?.desc?.trim());

            return (
              <div key={idx} className="bg-deep p-8 transition-colors duration-250 hover:bg-panel flex flex-col justify-between group">
                <div>
                  {IconComponent && (
                    <div className="w-[44px] h-[44px] border border-border flex items-center justify-center bg-panel mb-5 group-hover:border-accent transition-colors">
                      <IconComponent className="w-5 h-5 stroke-accent fill-none stroke-[1.5]" />
                    </div>
                  )}
                  {hasTitle && (
                    <h3 className="font-condensed text-[1.25rem] font-bold uppercase tracking-[0.05em] text-white mb-3">
                      {item.title}
                    </h3>
                  )}
                  {hasDesc && (
                    <p className="text-[0.92rem] text-silver leading-relaxed font-light">
                      {item.desc}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
      </div>

      {/* Closing Commitment Banner */}
      <div className="p-8 bg-panel border border-border relative overflow-hidden">
        <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-accent"></div>
        <p className="font-inter text-[0.95rem] text-white font-medium leading-relaxed max-w-[840px]">
          At Michevic Integrated Company, we are committed to partnering with our clients to deliver innovative, reliable, and impactful solutions that drive growth and success.
        </p>
      </div>
    </section>
  );
};

export default About;
