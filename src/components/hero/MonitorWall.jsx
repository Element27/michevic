import React from 'react';

export const MonitorWall = () => {
  return (
    <div className="hidden lg:block absolute right-[-2%] top-1/2 -translate-y-1/2 w-[52%] opacity-75 pointer-events-none">
      <div className="grid grid-cols-4 gap-1.5">
        {/* CAM 01 */}
        <div className="aspect-video bg-panel border border-border rounded-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[rgba(124,58,237,.15)] to-transparent"></div>
          <span className="absolute top-1 left-1.5 font-inter text-[8px] color-accent2 tracking-wider text-accent2 opacity-80">
            CAM-01 LOBBY
          </span>
          <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-green-500 animate-blink"></div>
        </div>

        {/* Live Network Topology */}
        <div className="col-span-2 aspect-video bg-panel border border-border rounded-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[rgba(124,58,237,.15)] to-transparent"></div>
          <span className="absolute top-1 left-1.5 font-inter text-[8px] tracking-wider text-accent2 opacity-80">
            NETWORK TOPOLOGY — LIVE
          </span>
          <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-green-500 animate-blink"></div>
          
          <div className="absolute inset-x-2.5 top-3.5 bottom-2.5 flex items-center justify-center">
            <svg viewBox="0 0 120 70" className="w-full h-full">
              <circle cx="60" cy="35" r="8" stroke="#7C3AED" strokeWidth="1" fill="rgba(124,58,237,.1)" />
              <circle cx="20" cy="15" r="5" stroke="#A855F7" strokeWidth="1" fill="none" opacity=".6" />
              <circle cx="100" cy="15" r="5" stroke="#A855F7" strokeWidth="1" fill="none" opacity=".6" />
              <circle cx="20" cy="55" r="5" stroke="#A855F7" strokeWidth="1" fill="none" opacity=".6" />
              <circle cx="100" cy="55" r="5" stroke="#A855F7" strokeWidth="1" fill="none" opacity=".6" />
              <circle cx="60" cy="5" r="4" stroke="#9891AC" strokeWidth="1" fill="none" opacity=".4" />
              
              <line x1="60" y1="35" x2="20" y2="15" stroke="#7C3AED" strokeWidth="0.5" opacity=".5" />
              <line x1="60" y1="35" x2="100" y2="15" stroke="#7C3AED" strokeWidth="0.5" opacity=".5" />
              <line x1="60" y1="35" x2="20" y2="55" stroke="#7C3AED" strokeWidth="0.5" opacity=".5" />
              <line x1="60" y1="35" x2="100" y2="55" stroke="#7C3AED" strokeWidth="0.5" opacity=".5" />
              <line x1="60" y1="35" x2="60" y2="5" stroke="#9891AC" strokeWidth="0.5" opacity=".3" />
            </svg>
          </div>
        </div>

        {/* CAM 02 */}
        <div className="aspect-video bg-panel border border-border rounded-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/15 to-transparent"></div>
          <span className="absolute top-1 left-1.5 font-inter text-[8px] tracking-wider text-accent2 opacity-80">
            CAM-02 ENTRANCE
          </span>
          <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-green-500 animate-blink"></div>
        </div>

        {/* Analytics Chart */}
        <div className="col-span-2 aspect-video bg-panel border border-border rounded-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/15 to-transparent"></div>
          <span className="absolute top-1 left-1.5 font-inter text-[8px] tracking-wider text-accent2 opacity-80">
            ANALYTICS — EVENTS / 24H
          </span>
          <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-green-500 animate-blink"></div>
          
          <div className="absolute bottom-2 left-1.5 right-1.5 flex items-end gap-0.5 h-9">
            <div className="flex-1 bg-accent opacity-60 rounded-xs h-[40%]"></div>
            <div className="flex-1 bg-accent opacity-60 rounded-xs h-[70%]"></div>
            <div className="flex-1 bg-accent opacity-60 rounded-xs h-[30%]"></div>
            <div className="flex-1 bg-accent opacity-60 rounded-xs h-[90%]"></div>
            <div className="flex-1 bg-accent opacity-60 rounded-xs h-[55%]"></div>
            <div className="flex-1 bg-accent opacity-60 rounded-xs h-[45%]"></div>
            <div className="flex-1 bg-accent opacity-60 rounded-xs h-[80%]"></div>
            <div className="flex-1 bg-accent opacity-60 rounded-xs h-[60%]"></div>
            <div className="flex-1 bg-accent opacity-60 rounded-xs h-[35%]"></div>
            <div className="flex-1 bg-accent opacity-60 rounded-xs h-[75%]"></div>
            <div className="flex-1 bg-accent opacity-60 rounded-xs h-[50%]"></div>
            <div className="flex-1 bg-accent opacity-60 rounded-xs h-[65%]"></div>
          </div>
        </div>

        {/* CAM 03 */}
        <div className="aspect-video bg-panel border border-border rounded-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/15 to-transparent"></div>
          <span className="absolute top-1 left-1.5 font-inter text-[8px] tracking-wider text-accent2 opacity-80">
            CAM-03 PARKING
          </span>
          <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-green-500 animate-blink"></div>
        </div>

        {/* CAM 04 */}
        <div className="aspect-video bg-panel border border-border rounded-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/15 to-transparent"></div>
          <span className="absolute top-1 left-1.5 font-inter text-[8px] tracking-wider text-accent2 opacity-80">
            CAM-04 SERVER RM
          </span>
          <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-green-500 animate-blink"></div>
        </div>
      </div>

      {/* Operational Bar */}
      <div className="flex justify-between items-center mt-2 px-2.5 py-1.5 bg-deep border border-border font-inter text-[9px] text-silver tracking-wider">
        <span className="text-green-500 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block animate-blink"></span>
          ALL SYSTEMS OPERATIONAL
        </span>
        <span>CAMERAS: 48 ACTIVE</span>
        <span>LAST EVENT: 00:02:14 AGO</span>
      </div>
    </div>
  );
};
