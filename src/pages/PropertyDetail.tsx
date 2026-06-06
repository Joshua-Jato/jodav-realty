import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Building, ShieldCheck, Mail, Phone, Calendar, Star, Info, Check, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { PROPERTIES } from '../data';

export default function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const property = PROPERTIES.find(p => p.id === id);

  // Gallery active index state
  const [activeImage, setActiveImage] = useState('');

  // Form states
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    if (property) {
      setActiveImage(property.image);
    }
  }, [property]);

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center text-slate-400 min-h-screen flex flex-col justify-center items-center">
        <Info className="h-12 w-12 text-amber-500 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2 font-sans">Property Listing Not Found</h2>
        <p className="text-xs max-w-sm mx-auto leading-relaxed mb-6">
          The property code or portfolio ID requested does not match Jodav Realty's active structural data.
        </p>
        <Link
          to="/properties"
          className="bg-amber-500 text-slate-950 font-bold px-6 py-3 rounded text-xs uppercase tracking-wider transition-colors"
        >
          Return to Properties
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    
    // Simulate API delivery
    setTimeout(() => {
      setFormLoading(false);
      setFormSubmitted(true);
      // Reset inputs
      setUserName('');
      setUserEmail('');
      setUserPhone('');
      setMessage('');
    }, 1200);
  };

  return (
    <div id="property-detail-view" className="bg-bento-bg text-bento-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link Breadcrumb */}
        <div className="mb-8">
          <Link
            id="back-to-listings"
            to="/properties"
            className="inline-flex items-center space-x-2 text-white/50 hover:text-gold text-[10px] font-bold uppercase tracking-widest transition-colors font-mono"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Property Listings</span>
          </Link>
        </div>

        {/* 1. Header Segment with Name & Pricing */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8 pb-8 border-b border-white/5">
          <div>
            <div className="flex items-center space-x-3 mb-3">
              <span className="bg-gold/10 border border-gold/20 text-gold text-[9px] font-bold font-mono px-2.5 py-0.5 uppercase tracking-wider">
                {property.type}
              </span>
              <span className="text-[10px] text-white/30 font-mono">
                Ref Code: JDV-{property.id.toUpperCase().substring(0, 5)}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-serif text-white tracking-tight mb-2">
              {property.title}
            </h1>
            <div className="flex items-center space-x-2 text-white/50 text-xs font-sans">
              <MapPin className="h-3.5 w-3.5 text-gold/70 shrink-0" />
              <span>{property.location}</span>
            </div>
          </div>

          <div className="text-left md:text-right">
            <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest block mb-1">Asking Price</span>
            <div className="text-3xl font-serif font-bold text-gold tracking-wide leading-none">
              ₦{property.price.toLocaleString('en-NG')}
            </div>
            <span className="text-[9px] text-emerald-400 font-bold block mt-2 uppercase tracking-wider font-mono">✓ Complete Land Title Documents Verified</span>
          </div>
        </div>

        {/* 2. Visual Gallery Layout & Inquiries Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Showcase segment (Col 8) */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Gallery Viewer */}
            <div className="space-y-4">
              <div className="h-[450px] relative bg-bento-tile overflow-hidden border border-white/5">
                <img
                  src={activeImage}
                  alt={property.title}
                  className="w-full h-full object-cover object-center filter grayscale-[0.1] contrast-102"
                />
              </div>

              {/* Thumbnails list */}
              {property.gallery && property.gallery.length > 0 && (
                <div className="grid grid-cols-4 gap-2">
                  {property.gallery.map((imgUrl, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(imgUrl)}
                      className={`h-20 sm:h-24 overflow-hidden border transition-all duration-300 bg-bento-tile ${
                        activeImage === imgUrl ? 'border-gold scale-98' : 'border-white/5 hover:border-gold/50'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${property.title} gallery ${i}`}
                        className="w-full h-full object-cover object-center"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dimensional Specs grid */}
            <div className="grid grid-cols-3 gap-px bg-white/5 border border-white/5 p-px">
              <div className="bg-bento-tile py-6 text-center">
                <span className="text-[9px] text-white/30 uppercase tracking-widest block font-mono h-4">Bedrooms</span>
                <span className="text-sm font-bold text-white uppercase tracking-wider font-mono">{property.bedrooms} Beds</span>
              </div>
              <div className="bg-bento-tile py-6 text-center">
                <span className="text-[9px] text-white/30 uppercase tracking-widest block font-mono h-4">Bathrooms</span>
                <span className="text-sm font-bold text-white uppercase tracking-wider font-mono">{property.bathrooms} Baths</span>
              </div>
              <div className="bg-bento-tile py-6 text-center">
                <span className="text-[9px] text-white/30 uppercase tracking-widest block font-mono h-4">Total Land Area</span>
                <span className="text-sm font-bold text-white uppercase tracking-wider font-mono">{property.area}</span>
              </div>
            </div>

            {/* Description Paragraph Container */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-white tracking-widest uppercase border-b border-white/5 pb-2">
                Property Overview
              </h3>
              <p className="text-white/70 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-sans">
                {property.description}
              </p>
            </div>

            {/* Exclusive Amenities (Bullets) */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-white tracking-widest uppercase border-b border-white/5 pb-2">
                Premium Building Amenities & Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 bg-white/5 border border-white/5 p-px">
                {property.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start space-x-3 bg-bento-tile p-4">
                    <Check className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                    <span className="text-xs text-white/70 font-sans leading-tight">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Inquiry form section (Col 12 to 4 on desktop) */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-bento-tile border border-white/5 p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-white/5">
                <h3 className="font-bold text-xs tracking-widest uppercase text-white mb-2">
                  Acquisition Assistance
                </h3>
                <p className="text-[11px] text-white/50 leading-relaxed font-sans">
                  Connect instantly with a Jodav Realty investments advisor to schedule property inspection tours of this estate.
                </p>
              </div>

              {formSubmitted ? (
                <div id="detail-form-success" className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-6 rounded-none text-xs leading-normal space-y-3 font-sans">
                  <span className="font-bold flex items-center space-x-2 text-sm text-emerald-300">
                    <span>✓ Inquiry Received Successfully</span>
                  </span>
                  <p className="text-xs text-white/60">
                    Thank you for your interest. A representative of our property sales team will contact you at your provided telephone number within the hour.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="w-full text-center bg-white/5 border border-white/10 py-2.5 text-[10px] uppercase font-bold text-white tracking-widest cursor-pointer font-mono"
                  >
                    Send Another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-white/10 pb-2 font-sans">
                    <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Full Name</label>
                    <input
                      required
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="e.g. Chukwuma Obi"
                      className="w-full bg-transparent text-sm text-white focus:outline-none placeholder-white/20 border-none p-0 focus:ring-0 h-6"
                    />
                  </div>

                  <div className="border-b border-white/10 pb-2 font-sans">
                    <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Email Address</label>
                    <input
                      required
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      placeholder="e.g. obi@domain.com"
                      className="w-full bg-transparent text-sm text-white focus:outline-none placeholder-white/20 border-none p-0 focus:ring-0 h-6"
                    />
                  </div>

                  <div className="border-b border-white/10 pb-2 font-sans">
                    <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Phone Number</label>
                    <input
                      required
                      type="tel"
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      placeholder="e.g. 0803 123 4567"
                      className="w-full bg-transparent text-sm text-white focus:outline-none placeholder-white/20 border-none p-0 focus:ring-0 h-6"
                    />
                  </div>

                  <div className="border-b border-white/10 pb-2 font-sans">
                    <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Your Message</label>
                    <textarea
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={`I am interested in buying the ${property.title}. Pls, update me on layouts.`}
                      className="w-full bg-transparent text-xs text-white focus:outline-none placeholder-white/20 border-none p-0 focus:ring-0 resize-none h-16 pt-1"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full bg-gold disabled:opacity-50 text-bento-bg font-bold py-4 text-[10px] uppercase tracking-widest transition-all shadow-md cursor-pointer font-mono"
                  >
                    {formLoading ? (
                      <span>Sending Interest...</span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <Send className="h-3 w-3" /> Book Site Inspection
                      </span>
                    )}
                  </button>
                </form>
              )}

              {/* Direct hotlines */}
              <div className="pt-6 border-t border-white/5 text-[10px] text-white/40 space-y-3 font-mono">
                <span className="font-bold text-white block uppercase tracking-wider">Direct Sales Line</span>
                <a href="tel:09039957815" className="flex items-center space-x-2 text-gold hover:text-white transition-colors">
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span>0903 995 7815</span>
                </a>
                <div className="flex items-center space-x-2 text-white/30 text-[9px]">
                  <Building className="h-3.5 w-3.5 shrink-0" />
                  <span>Registered under Rivers State Government Registry</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
