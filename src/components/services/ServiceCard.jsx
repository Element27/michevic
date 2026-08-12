import React from 'react';
import { Camera, Lock, Shield, Activity, Monitor, Wrench } from 'lucide-react';

const iconMap = {
  camera: Camera,
  lock: Lock,
  shield: Shield,
  activity: Activity,
  monitor: Monitor,
  wrench: Wrench
};

export const ServiceCard = ({ num, title, desc, icon }) => {
  const IconComponent = iconMap[icon] || Shield;

  return (
    <div className="bg-panel border border-border p-9 relative overflow-hidden group hover:border-accent transition-colors duration-300">
      {/* Top hover line gradient */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <div className="w-[52px] h-[52px] mb-[22px] border border-border flex items-center justify-center bg-deep relative">
        <IconComponent className="w-6 h-6 stroke-accent fill-none stroke-[1.5]" />
      </div>

      <span className="absolute top-3.5 right-3.5 font-condensed text-[0.75rem] font-bold tracking-[0.15em] text-border">
        {num}
      </span>

      <h3 className="font-condensed text-[1.3rem] font-bold uppercase tracking-[0.05em] text-white mb-3">
        {title}
      </h3>

      <p className="text-[0.92rem] text-silver leading-relaxed font-light">
        {desc}
      </p>
    </div>
  );
};
