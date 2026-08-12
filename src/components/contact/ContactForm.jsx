import React, { useState } from 'react';

export const ContactForm = () => {
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent'
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => {
        setStatus('idle');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          service: '',
          message: ''
        });
      }, 3000);
    }, 1200);
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="font-inter text-[0.68rem] tracking-[0.14em] uppercase text-silver">First Name</label>
          <input 
            type="text" 
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="John" 
            required 
            className="bg-panel border border-border text-white font-barlow text-[0.95rem] px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all w-full"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-inter text-[0.68rem] tracking-[0.14em] uppercase text-silver">Last Name</label>
          <input 
            type="text" 
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Doe" 
            required 
            className="bg-panel border border-border text-white font-barlow text-[0.95rem] px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all w-full"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="font-inter text-[0.68rem] tracking-[0.14em] uppercase text-silver">Email Address</label>
        <input 
          type="email" 
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@company.com" 
          required 
          className="bg-panel border border-border text-white font-barlow text-[0.95rem] px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all w-full"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="font-inter text-[0.68rem] tracking-[0.14em] uppercase text-silver">Phone Number</label>
        <input 
          type="tel" 
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="080 0000 0000" 
          className="bg-panel border border-border text-white font-barlow text-[0.95rem] px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all w-full"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="font-inter text-[0.68rem] tracking-[0.14em] uppercase text-silver">Service Required</label>
        <select 
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="bg-panel border border-border text-white font-barlow text-[0.95rem] px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all w-full cursor-pointer"
        >
          <option value="" className="bg-panel">Select a service…</option>
          <option value="CCTV Surveillance System" className="bg-panel">CCTV Surveillance System</option>
          <option value="Access Control System" className="bg-panel">Access Control System</option>
          <option value="Remote Monitoring" className="bg-panel">Remote Monitoring</option>
          <option value="Video Analytics" className="bg-panel">Video Analytics</option>
          <option value="Control Room Setup" className="bg-panel">Control Room Setup</option>
          <option value="Maintenance & Support" className="bg-panel">Maintenance & Support</option>
          <option value="Full Integrated Solution" className="bg-panel">Full Integrated Solution</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="font-inter text-[0.68rem] tracking-[0.14em] uppercase text-silver">Message</label>
        <textarea 
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Briefly describe your security requirements or the site you need to protect…" 
          rows={4}
          className="bg-panel border border-border text-white font-barlow text-[0.95rem] px-4 py-3 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all w-full resize-y min-h-[120px]"
        ></textarea>
      </div>

      <button 
        type="submit" 
        disabled={status !== 'idle'}
        className={`font-condensed font-bold text-[1rem] tracking-[0.12em] uppercase px-10 py-4 border-none cursor-pointer clip-button-lg self-start transition-all duration-200 ${
          status === 'sending' 
            ? 'bg-border text-silver cursor-wait' 
            : status === 'sent' 
            ? 'bg-green-500 text-ink font-extrabold' 
            : 'bg-accent text-ink hover:bg-accent2 hover:-translate-y-0.5'
        }`}
      >
        {status === 'sending' ? 'Sending…' : status === 'sent' ? '✓ Message Sent' : 'Send Message →'}
      </button>
    </form>
  );
};
