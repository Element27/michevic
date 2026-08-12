import React from 'react';
import { Map, Clock, ShieldCheck, Smartphone, Database, Users, Activity, Wrench } from 'lucide-react';

const iconMap = {
  map: Map,
  clock: Clock,
  shieldCheck: ShieldCheck,
  smartphone: Smartphone,
  database: Database,
  users: Users,
  activity: Activity,
  wrench: Wrench
};

export const FeatureItem = ({ name, desc, icon }) => {
  const IconComponent = iconMap[icon] || ShieldCheck;

  return (
    <div className="bg-deep p-8 transition-colors duration-250 hover:bg-panel">
      <div className="w-[40px] h-[40px] flex items-center justify-center mb-4.5">
        <IconComponent className="w-7 h-7 stroke-accent fill-none stroke-[1.5]" />
      </div>

      <h3 className="font-condensed text-[1.1rem] font-bold uppercase tracking-[0.06em] text-white mb-2.5">
        {name}
      </h3>

      <p className="text-[0.88rem] text-silver leading-relaxed font-light">
        {desc}
      </p>
    </div>
  );
};
