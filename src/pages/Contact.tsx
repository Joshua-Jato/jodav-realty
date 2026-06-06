import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, ExternalLink, BadgeCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  // Contact Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 1200);
  };

  return (
    <div id="contact-view" className="bg-bento-bg text-bento-white min-h-screen">
      
      {/* Page Hero Banner */}
      <section id="contact-hero" className="relative h-80 flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80"
            alt="Corporate Real Estate Headquarters"
            className="w-full h-full object-cover object-center scale-100 filter brightness-[0.15]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bento-bg via-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 pt-4">
          <span className="text-gold text-xs font-bold font-mono tracking-widest uppercase block mb-2">Speak to us</span>
          <h1 className="text-3xl md:text-4xl font-serif text-white tracking-tight">Connect with Jodav</h1>
        </div>
      </section>

      {/* Split contact grids */}
      <section id="contact-content-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Jodav Realty Contact Info (Col 5) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-gold text-xs font-bold font-mono tracking-widest uppercase block">Connect With Royalty</span>
              <h2 className="text-2xl font-serif text-white tracking-wide">Corporate Head Office</h2>
              <p className="text-xs text-white/50 leading-relaxed max-w-sm font-sans">
                Inquire about land title inspections, luxury home reservations, or institutional real estate consulting services.
              </p>
            </div>

            {/* Coordinates Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5 border border-white/5 p-px">
              
              {/* Address */}
              <div className="bg-bento-tile p-5 flex flex-col justify-between h-40">
                <div className="text-gold">
                  <MapPin className="h-4.5 w-4.5" />
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-white/30 font-bold uppercase tracking-widest block font-mono">Physical Address</span>
                  <p className="text-xs text-white/80 leading-snug font-sans">
                    Woji, Port Harcourt, Rivers State, Nigeria
                  </p>
                </div>
              </div>

              {/* Telephone */}
              <div className="bg-bento-tile p-5 flex flex-col justify-between h-40">
                <div className="text-gold">
                  <Phone className="h-4.5 w-4.5" />
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-white/30 font-bold uppercase tracking-widest block font-mono">Hotline Support</span>
                  <a href="tel:09039957815" className="text-xs text-white/80 hover:text-gold transition-colors block font-mono font-bold">
                    0903 995 7815
                  </a>
                </div>
              </div>

              {/* Mail email address */}
              <div className="bg-bento-tile p-5 flex flex-col justify-between h-40">
                <div className="text-gold">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-white/30 font-bold uppercase tracking-widest block font-mono">Email Address</span>
                  <a href="mailto:info@jodavrealty.com" className="text-xs text-white/80 hover:text-gold transition-colors block font-mono">
                    info@jodavrealty.com
                  </a>
                </div>
              </div>

              {/* Work schedule hours */}
              <div className="bg-bento-tile p-5 flex flex-col justify-between h-40">
                <div className="text-gold">
                  <Clock className="h-4.5 w-4.5" />
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-white/30 font-bold uppercase tracking-widest block font-mono">Working Hours</span>
                  <p className="text-[11px] text-white/50 font-sans leading-tight">
                    Mon — Sat: 8 AM — 6 PM <br />
                    <span className="text-[9px] text-white/30 italic block mt-0.5">Closed on Sundays</span>
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Column 2: Jodav Realty Inquiry Form (Col 7) */}
          <div className="lg:col-span-7">
            <div className="bg-bento-tile border border-white/5 p-6 sm:p-10">
              <div className="pb-6 border-b border-white/5 mb-6">
                <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono">Leave a Message</h3>
                <p className="text-[11px] text-white/50 leading-relaxed mt-1 font-sans">
                  Our frontdesk operations manager will review your secure message and dispatch a specialist within 1 hour.
                </p>
              </div>

              {submitted ? (
                <div id="contact-form-success" className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-8 text-xs leading-normal space-y-4 font-sans">
                  <span className="font-bold flex items-center space-x-3 text-base text-emerald-300">
                    <BadgeCheck className="h-5 w-5 shrink-0" />
                    <span>✓ Contact Form Sent Successfully!</span>
                  </span>
                  <p className="text-white/60 text-xs sm:text-sm">
                    Thank you. Your message has been compiled into our high-priority client queue. A properties investment supervisor will call your telephone number soon.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="w-full text-center bg-white/5 border border-white/10 py-3 text-[10px] uppercase font-bold text-white tracking-widest cursor-pointer font-mono hover:bg-white/10 transition-colors"
                  >
                    Send Another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="border-b border-white/10 pb-2 font-sans">
                      <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Your Name *</label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Amaechi Jack"
                        className="w-full bg-transparent text-sm text-white focus:outline-none placeholder-white/20 border-none p-0 focus:ring-0 h-6"
                      />
                    </div>
                    <div className="border-b border-white/10 pb-2 font-sans">
                      <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Email Address *</label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. amaechi@gmail.com"
                        className="w-full bg-transparent text-sm text-white focus:outline-none placeholder-white/20 border-none p-0 focus:ring-0 h-6"
                      />
                    </div>
                  </div>

                  <div className="border-b border-white/10 pb-2 font-sans">
                    <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Phone Number *</label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0803 123 4567"
                      className="w-full bg-transparent text-sm text-white focus:outline-none placeholder-white/20 border-none p-0 focus:ring-0 h-6"
                    />
                  </div>

                  <div className="border-b border-white/10 pb-2 font-sans">
                    <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Inquiry Details *</label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type details about the property, estate plot, or consulting service you want..."
                      className="w-full bg-transparent text-xs text-white focus:outline-none placeholder-white/20 border-none p-0 focus:ring-0 resize-none h-20 pt-1"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gold disabled:opacity-50 text-bento-bg font-bold py-4 text-[10px] uppercase tracking-widest transition-all shadow-md cursor-pointer font-mono"
                  >
                    {loading ? (
                      <span>Submitting Inquiry...</span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <Send className="h-3 w-3" /> Send secure message
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section Mockup block */}
      <section id="google-maps" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="space-y-2 mb-6">
          <span className="text-gold text-xs font-bold font-mono tracking-widest uppercase block">Office Location Mapping</span>
          <h2 className="text-2xl font-serif text-white tracking-wide">Find Us Locally</h2>
        </div>

        <div className="relative h-96 w-full border border-white/5 overflow-hidden">
          {/* Simulated Premium Dark Vector Map styling */}
          <div className="absolute inset-0 z-0 bg-[#0c0d0f] flex flex-col justify-center items-center p-8 bg-[radial-gradient(#1c1d22_1px,transparent_1px)] [background-size:16px_16px]">
            <div className="text-center space-y-4 p-8 bg-bento-tile/90 backdrop-blur-md rounded-none border border-white/10 max-w-sm relative z-10">
              <MapPin className="h-8 w-8 text-gold mx-auto animate-bounce" />
              <h3 className="font-serif text-white text-md">Jodav Realty HQ</h3>
              <p className="text-[11px] text-white/50 leading-relaxed font-sans">
                Woji Local Axis, Near Trans-Amadi Link Corridor, Port Harcourt, Rivers State.
              </p>
              <a
                href="https://maps.google.com/?q=Woji,+Port+Harcourt,+Nigeria"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 bg-gold text-bento-bg font-bold px-4 py-2.5 text-[9px] uppercase tracking-widest transition-colors font-mono"
              >
                <span>Navigate via GPS</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
