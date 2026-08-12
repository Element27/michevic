import React, { useState } from 'react';

export const RoadmapPhase = ({ num, title, isRed, tags, cols, description }) => {
  const [isOpen, setIsOpen] = useState(false);

  const renderTag = (tag, idx) => {
    let styleClass = "border-border text-silver bg-deep";
    if (tag.type === "accent") {
      styleClass = "border-accent/40 text-accent2 bg-deep";
    } else if (tag.type === "red") {
      styleClass = "border-rose-500/40 text-rose-300 bg-deep";
    }

    return (
      <span 
        key={idx} 
        className={`font-inter text-[0.72rem] tracking-wider px-3 py-1 border uppercase inline-block ${styleClass}`}
      >
        {tag.label}
      </span>
    );
  };

  return (
    <div className="relative z-10 grid grid-cols-[56px_1fr] gap-0 mb-1">
      {/* Spine & Phase Circle */}
      <div className="flex flex-col items-center pt-45">
        <div 
          className={`w-[36px] h-[36px] rounded-full bg-deep border-2 flex items-center justify-center font-condensed font-extrabold text-[0.85rem] flex-shrink-0 relative z-10 transition-shadow ${
            isRed 
              ? 'border-rose-500 text-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.25)]' 
              : 'border-accent text-accent shadow-[0_0_12px_rgba(14,165,233,0.25)]'
          }`}
        >
          {num}
        </div>
      </div>

      {/* Phase Card */}
      <div 
        className={`bg-panel border border-border my-2 ml-4 p-5 relative overflow-hidden transition-colors duration-300 ${
          isRed ? 'hover:border-rose-500' : 'hover:border-accent'
        }`}
      >
        {/* Left Card Bar */}
        <div 
          className={`absolute top-0 left-0 bottom-0 w-[3px] opacity-60 ${
            isRed ? 'bg-rose-500' : 'bg-accent'
          }`}
        ></div>

        {/* Phase Header */}
        <div 
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between cursor-pointer select-none"
        >
          <h3 
            className={`font-condensed font-bold text-[1.05rem] uppercase tracking-[0.08em] ${
              isRed ? 'text-rose-200' : 'text-white'
            }`}
          >
            {title}
          </h3>

          <button 
            type="button"
            className={`font-inter text-[0.65rem] tracking-[0.12em] uppercase px-2.5 py-0.75 border bg-deep cursor-pointer transition-colors ${
              isRed 
                ? 'border-rose-500/40 text-rose-500 hover:border-rose-500' 
                : 'border-border text-accent hover:border-accent'
            }`}
          >
            {isOpen ? 'Collapse ↑' : 'Expand ↓'}
          </button>
        </div>

        {/* Phase Body */}
        {isOpen && (
          <div className="mt-3.5 pt-3.5 border-t border-border/60 animate-fadeIn">
            {description && (
              <p className="text-[0.88rem] text-silver font-light leading-relaxed mb-3">
                {description}
              </p>
            )}

            {tags && (
              <div className="flex flex-wrap gap-1.5 mt-1">
                {tags.map((tag, idx) => renderTag(tag, idx))}
              </div>
            )}

            {cols && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                <div className="flex flex-col gap-1.5">
                  {cols[0]?.map((tag, idx) => renderTag(tag, idx))}
                </div>
                <div className="flex flex-col gap-1.5">
                  {cols[1]?.map((tag, idx) => renderTag(tag, idx))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
