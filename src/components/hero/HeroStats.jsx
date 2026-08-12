import React from 'react';

export const HeroStats = () => {
  return (
    <div className="flex gap-10 mt-14 pt-8 border-t border-border flex-wrap">
      <div>
        <div className="font-condensed text-[2.2rem] font-black text-white leading-none">
          500<span className="text-accent">+</span>
        </div>
        <div className="font-inter text-[0.72rem] tracking-[0.12em] uppercase text-silver mt-1">
          Sites Secured
        </div>
      </div>

      <div>
        <div className="font-condensed text-[2.2rem] font-black text-white leading-none">
          24<span className="text-accent">/7</span>
        </div>
        <div className="font-inter text-[0.72rem] tracking-[0.12em] uppercase text-silver mt-1">
          Monitoring
        </div>
      </div>

      <div>
        <div className="font-condensed text-[2.2rem] font-black text-white leading-none">
          99<span className="text-accent">.9%</span>
        </div>
        <div className="font-inter text-[0.72rem] tracking-[0.12em] uppercase text-silver mt-1">
          Uptime SLA
        </div>
      </div>
    </div>
  );
};
