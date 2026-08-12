import React from 'react';
import { Phone, Mail, Clock } from 'lucide-react';

export const ContactInfo = () => {
  return (
    <div>
      <p className="text-[0.95rem] text-silver font-light leading-relaxed mb-9">
        Whether you're securing a single facility or rolling out a nationwide deployment, our team is ready to design the right solution for your requirements.
      </p>

      {/* Phone Item */}
      <div className="flex items-start gap-4.5 mb-7.5">
        <div className="w-[44px] h-[44px] flex-shrink-0 border border-border flex items-center justify-center bg-panel mr-4 mb-2">
          <Phone className="w-[18px] h-[18px] stroke-accent fill-none stroke-[1.5]" />
        </div>
        <div>
          <div className="font-inter text-[0.68rem] tracking-[0.16em] uppercase text-silver">Phone</div>
          <div className="font-barlow font-medium text-[1rem] text-white">
            <a href="tel:09165927089" className="text-white hover:text-accent transition-colors no-underline">
              09165927089
            </a>
          </div>
        </div>
      </div>

      {/* Email Item */}
      <div className="flex items-start gap-4.5 mb-7.5">
        <div className="w-[44px] h-[44px] flex-shrink-0 border border-border flex items-center justify-center bg-panel mr-4 mb-2">
          <Mail className="w-[18px] h-[18px] stroke-accent fill-none stroke-[1.5]" />
        </div>
        <div>
          <div className="font-inter text-[0.68rem] tracking-[0.16em] uppercase text-silver">Email</div>
          <div className="font-barlow font-medium text-[1rem] text-white">
            <a href="mailto:info@michevic.com" className="text-white hover:text-accent transition-colors no-underline">
              info@michevic.com
            </a>
          </div>
        </div>
      </div>

      {/* Operating Hours Item */}
      <div className="flex items-start gap-4.5 mb-7.5">
        <div className="w-[44px] h-[44px] flex-shrink-0 border border-border flex items-center justify-center bg-panel mr-4 mb-2">
          <Clock className="w-[18px] h-[18px] stroke-accent fill-none stroke-[1.5]" />
        </div>
        <div>
          <div className="font-inter text-[0.68rem] tracking-[0.16em] uppercase text-silver">Operating Hours</div>
          <div className="font-barlow font-medium text-[1rem] text-white">
            Mon – Fri: 8:00 AM – 6:00 PM
          </div>
        </div>
      </div>

      {/* Emergency Box */}
      <div className="mt-9 p-6 bg-panel border border-border">
        <div className="font-inter text-[0.68rem] tracking-[0.18em] uppercase text-accent mb-2.5">
          Emergency Line
        </div>
        <div className="font-condensed text-[1.6rem] font-extrabold text-white tracking-[0.04em]">
          09165927089
        </div>
        <div className="text-[0.82rem] text-silver mt-1.5 font-light">
          Available 24 hours for active system emergencies
        </div>
      </div>
    </div>
  );
};
