import React, { useState } from 'react';

export const ContactForm = () => {
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const formPayload = new FormData(e.target);
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "84d05a41-0105-4764-abf9-24e83d0ee8ea";
      formPayload.append("access_key", accessKey);
      formPayload.append("from_name", "Michevic Integrated Website");
      if (formData.firstName || formData.lastName) {
        formPayload.append("name", `${formData.firstName} ${formData.lastName}`.trim());
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formPayload
      });

      const data = await response.json();
      if (data.success) {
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
        }, 4000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch (err) {
      console.error("Web3Forms Submission Error:", err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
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
            : status === 'error'
            ? 'bg-red-500 text-white font-extrabold'
            : 'bg-accent3 text-white hover:bg-[#B0185F] hover:-translate-y-0.5'
        }`}
      >
        {status === 'sending' 
          ? 'Sending…' 
          : status === 'sent' 
          ? '✓ Message Sent' 
          : status === 'error'
          ? '✕ Submission Failed'
          : 'Send Message →'}
      </button>
    </form>
  );
};
