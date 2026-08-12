import React from 'react';
import { socNodesData } from '../../data/socNodesData';
import { Monitor, Camera, Lock, Shield, Activity, Phone, Server, Smartphone } from 'lucide-react';

const iconMap = {
  monitor: Monitor,
  camera: Camera,
  lock: Lock,
  shield: Shield,
  activity: Activity,
  phone: Phone,
  server: Server,
  smartphone: Smartphone
};

export const SocDiagram = () => {
  return (
    <div className="bg-panel border border-border p-8 relative">
      <div className="absolute -top-[1px] left-6 bg-accent3 text-white font-inter text-[0.65rem] font-bold tracking-[0.15em] px-2.5 py-0.5 uppercase">
        LIVE MONITORING
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {socNodesData.map((node) => {
          const IconComponent = iconMap[node.icon] || Shield;
          return (
            <div 
              key={node.id}
              style={{ animationDelay: node.delay }}
              className={`aspect-square bg-deep border flex flex-col items-center justify-center gap-1.5 p-3 animate-pulseNode transition-colors ${
                node.isHighlight ? 'border-accent' : 'border-border'
              }`}
            >
              <IconComponent className="w-5 h-5 stroke-accent fill-none stroke-[1.5] opacity-70" />
              <span className="font-inter text-[0.6rem] tracking-wider text-silver text-center uppercase">
                {node.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between items-center mt-3.5 pt-3.5 border-t border-border font-inter text-[0.7rem] tracking-wider text-silver">
        <span className="text-green-500 font-semibold">● 9/9 NODES ACTIVE</span>
        <span className="text-amber-500 font-semibold">⚠ 1 WARNING</span>
        <span>UPTIME: 99.97%</span>
      </div>
    </div>
  );
};
