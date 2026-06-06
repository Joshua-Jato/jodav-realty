import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, MapPin, BadgeDollarSign, Building, ShieldCheck, Award, ThumbsUp, ArrowRight, UserCheck, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { PROPERTIES } from '../data';

export default function Home() {
  const navigate = useNavigate();
  
  // Search state
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [priceRange, setPriceRange] = useState('');

  // Get only featured properties
  const featuredProperties = PROPERTIES.filter(p => p.featured);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Gather search terms and go to Properties page with custom query params
    const query = new URLSearchParams();
    if (location) query.append('location', location);
    if (type) query.append('type', type);
    if (priceRange) query.append('price', priceRange);
    
    navigate(`/properties?${query.toString()}`);
  };

  const whyUs = [
    {
      title: 'Quality Construction',
      desc: 'We develop properties built with durability and elegance.',
      icon: Award,
    },
    {
      title: 'Trusted Expertise',
      desc: 'Professional guidance throughout your property journey.',
      icon: UserCheck,
    },
    {
      title: 'Prime Locations',
      desc: 'Strategically positioned properties with investment value.',
      icon: MapPin,
    },
    {
      title: 'Customer Satisfaction',
      desc: 'Focused on delivering exceptional experiences.',
      icon: ThumbsUp,
    },
  ];

  const stats = [
    { value: '10+', label: 'Projects Delivered' },
    { value: '100+', label: 'Satisfied Clients' },
    { value: '5+', label: 'Years Experience' },
    { value: '100%', label: 'Commitment' },
  ];

  return (
    <div id="home-view" className="bg-bento-bg text-bento-white min-h-screen font-sans">
      {/* 1. Hero & Search Bento Row */}
      <section id="home-hero-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-1 bg-white/5 border border-white/5">
          {/* Main Cinematic Hero (8 cols) */}
          <div className="lg:col-span-8 min-h-[550px] relative bg-bento-tile overflow-hidden flex flex-col justify-end p-8 sm:p-12">
            {/* Background Image with Dark Linear Gradient Overlays */}
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury Jodav Development"
                className="w-full h-full object-cover object-center scale-102 hover:scale-105 duration-1000 transition-transform filter brightness-[0.4]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bento-bg via-transparent to-transparent opacity-90" />
              <div className="absolute inset-0 bg-black/30" />
            </div>

            {/* Content panel */}
            <div className="relative z-10 max-w-2xl">
              <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-4 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-gold"></span> PORT HARCOURT'S PREMIER DEVELOPER
              </span>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif text-white tracking-tighter leading-[0.95] mb-6">
                Building <span className="italic font-light text-gold">Tomorrow's</span><br />Homes Today
              </h1>
              <p className="text-white/60 text-xs sm:text-sm max-w-md mb-8 leading-relaxed">
                Jodav Realty delivers exceptional real estate solutions through high-quality development, strategic land investments, and luxury living spaces in Rivers State.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/properties"
                  className="bg-gold text-bento-bg text-center font-bold px-8 py-3.5 text-xs uppercase tracking-widest hover:bg-white transition-all shadow-md"
                >
                  Explore Properties
                </Link>
                <Link
                  to="/contact"
                  className="border border-white/30 text-white hover:bg-white/10 text-center font-bold px-8 py-3.5 text-xs uppercase tracking-widest transition-all"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          {/* Integration Search Component & Verified Active Project (4 cols) */}
          <div className="lg:col-span-4 bg-bento-tile-alt p-8 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 border-white/5">
            <div>
              <span className="text-gold uppercase tracking-widest text-[9px] font-bold block mb-6">Property Discovery</span>
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="border-b border-white/10 pb-2">
                  <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Location</label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-transparent text-sm text-white focus:outline-none cursor-pointer border-none p-0 focus:ring-0 appearance-none h-6"
                  >
                    <option value="" className="bg-bento-bg text-white">Any Location (Woji, GRA)</option>
                    <option value="Woji" className="bg-bento-bg text-white">Woji</option>
                    <option value="Port Harcourt" className="bg-bento-bg text-white">GRA & Port Harcourt</option>
                    <option value="Rivers State" className="bg-bento-bg text-white">Rivers State</option>
                  </select>
                </div>

                <div className="border-b border-white/10 pb-2">
                  <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Property Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full bg-transparent text-sm text-white focus:outline-none cursor-pointer border-none p-0 focus:ring-0 appearance-none h-6"
                  >
                    <option value="" className="bg-bento-bg text-white">Any Type (Villa, Condo)</option>
                    <option value="Villa" className="bg-bento-bg text-white">Villa</option>
                    <option value="Apartment" className="bg-bento-bg text-white">Apartment</option>
                    <option value="Duplex" className="bg-bento-bg text-white">Duplex</option>
                    <option value="Estate" className="bg-bento-bg text-white">Estate</option>
                  </select>
                </div>

                <div className="border-b border-white/10 pb-2">
                  <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Budget Limit</label>
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full bg-transparent text-sm text-white focus:outline-none cursor-pointer border-none p-0 focus:ring-0 appearance-none h-6"
                  >
                    <option value="" className="bg-bento-bg text-white">No Limit</option>
                    <option value="under-100m" className="bg-bento-bg text-white">Under ₦100 Million</option>
                    <option value="100m-200m" className="bg-bento-bg text-white">₦100M - ₦200M</option>
                    <option value="above-200m" className="bg-bento-bg text-white">Above ₦200 Million</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 mt-6 bg-white/5 border border-white/10 text-white text-[10px] uppercase font-bold tracking-widest hover:bg-gold hover:text-bento-bg transition-all font-mono"
                >
                  Search Portfolio →
                </button>
              </form>
            </div>

            <div className="mt-8 pt-8 border-t border-white/5">
              <div className="flex items-center gap-4 mb-2">
                <span className="px-2 py-0.5 bg-gold/15 text-gold text-[8px] font-bold uppercase rounded-sm border border-gold/15">Verified</span>
                <span className="text-white/30 text-[9px] uppercase tracking-widest">Active Project</span>
              </div>
              <p className="text-xl font-serif text-white hover:text-gold transition-colors">Jodav Heights Estate</p>
              <p className="text-[10px] text-white/40 italic">Woji, Rivers State • 85% Completed</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Micro-Stats Bento Row */}
      <section id="statistics-banner" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-1 bg-white/5 border border-white/5">
          {stats.map((stat, i) => (
            <div key={i} className="bg-bento-tile p-10 flex flex-col justify-center items-center text-center">
              <span className="text-4xl md:text-5xl font-serif text-gold mb-1 font-bold">{stat.value}</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-semibold">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Properties Catalog */}
      <section id="featured-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <div className="text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-2 font-mono">
              Premium Collections
            </div>
            <h2 className="text-3xl font-serif tracking-tight text-white">
              Featured Luxury Properties
            </h2>
          </div>
          <Link
            to="/properties"
            className="group flex items-center space-x-2 text-gold text-xs font-bold uppercase tracking-wider hover:text-white transition-colors mt-4 md:mt-0"
          >
            <span>View All Listings</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 bg-white/5 border border-white/5 p-px">
          {featuredProperties.map((property) => (
            <div
              key={property.id}
              className="bg-bento-tile flex flex-col group hover:bg-[#161619] transition-all duration-300"
            >
              {/* Image with Tag */}
              <div className="relative h-64 overflow-hidden shrink-0">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover object-center filter grayscale contrast-110 group-hover:grayscale-0 duration-700 transition-transform group-hover:scale-102"
                />
                {/* Visual shade overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 bg-gold text-bento-bg text-[9px] font-bold tracking-widest px-2.5 py-0.5 uppercase">
                  {property.status}
                </div>
                <div className="absolute top-4 right-4 bg-bento-bg/95 text-gold text-[9px] font-mono font-bold tracking-widest px-2.5 py-0.5 border border-gold/20 uppercase">
                  {property.type}
                </div>

                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <span className="text-gold text-sm font-semibold block mb-0.5">₦{property.price.toLocaleString('en-NG')}</span>
                  <h3 className="text-md font-serif text-white group-hover:text-gold transition-colors leading-tight">
                    {property.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center space-x-2 text-white/50 text-[11px] mb-3">
                  <MapPin className="h-3 w-3 text-gold/70 shrink-0" />
                  <span>{property.location}</span>
                </div>

                <p className="text-xs text-white/60 line-clamp-2 mb-6 font-sans leading-relaxed">
                  {property.description}
                </p>

                {/* Info row */}
                <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4 mb-6 text-[11px] text-white/40 font-semibold font-mono">
                  <div className="flex items-center space-x-2">
                    <Building className="h-3.5 w-3.5 text-gold/60 shrink-0" />
                    <span>{property.bedrooms} BEDS</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-gold/60 shrink-0" />
                    <span>{property.bathrooms} BATHS</span>
                  </div>
                </div>

                {/* View Details CTA */}
                <Link
                  to={`/properties/${property.id}`}
                  className="mt-auto w-full text-center bg-white/5 hover:bg-gold hover:text-bento-bg border border-white/10 hover:border-transparent text-white font-bold py-3 text-[10px] uppercase tracking-widest transition-all duration-300 font-mono"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Choice, Spotlight, & Rivers State Solid Gold Tile */}
      <section id="why-jodav-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-1 bg-white/5 border border-white/5">
          {/* Why choose cards (8 cols on desktop) */}
          <div className="lg:col-span-8 p-10 bg-bento-tile flex flex-col justify-between">
            <div className="max-w-xl mb-12">
              <div className="text-gold text-xs font-semibold uppercase tracking-[0.3em] mb-2 font-mono">
                Unrivaled Quality
              </div>
              <h2 className="text-3xl font-serif tracking-tight text-white mb-4">
                Why Choose Jodav Realty
              </h2>
              <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                We stand apart through our deep adherence to premium architectural longevity, perfect customer transparency, and elite Rivers State positioning.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 bg-white/5 p-px">
              {whyUs.slice(0, 3).map((card, i) => {
                const IconComp = card.icon;
                return (
                  <div
                    key={i}
                    className="bg-bento-tile-alt p-6 flex flex-col justify-between hover:bg-bento-tile transition-all duration-300"
                  >
                    <div className="h-10 w-10 bg-gold/10 flex items-center justify-center mb-6 border border-gold/20">
                      <IconComp className="h-4 w-4 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wider">
                        {card.title}
                      </h3>
                      <p className="text-[11px] text-white/50 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Solid Gold Highlight Spotlight Tile (4 cols) */}
          <div className="lg:col-span-4 bg-gold text-bento-bg p-10 flex flex-col justify-between hover:bg-white transition-all duration-700">
            <div>
              <div className="w-12 h-1 bg-bento-bg mb-8"></div>
              <h2 className="text-3xl font-serif font-bold leading-tight mb-4">
                Invest in Rivers State's Premier Locations
              </h2>
              <p className="text-xs sm:text-sm font-medium leading-relaxed opacity-90 font-sans">
                Secure high-yield land opportunities and modern residences designed for the discerning investor. Jodav protects your assets beautifully.
              </p>
            </div>

            <Link
              to="/properties"
              className="flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold border-b-2 border-bento-bg pb-2 mt-8 w-fit hover:translate-x-1 transition-transform"
            >
              View Collections →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Trust Badges Floating row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 bg-white/5 border border-white/5">
          <div className="flex items-center justify-center space-x-3 py-6 bg-bento-tile text-white/70">
            <ShieldCheck className="h-4 w-4 text-gold shrink-0" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Verified Properties</span>
          </div>
          <div className="flex items-center justify-center space-x-3 py-6 bg-bento-tile-alt text-white/70">
            <UserCheck className="h-4 w-4 text-gold shrink-0" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Professional Service</span>
          </div>
          <div className="flex items-center justify-center space-x-3 py-6 bg-bento-tile text-white/70">
            <Building className="h-4 w-4 text-gold shrink-0" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Trusted Developer</span>
          </div>
        </div>
      </section>

      {/* 6. Ultimate Call To Action Section */}
      <section id="presentation-cta" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        <div className="bg-bento-tile border border-white/5 p-8 md:p-12 relative overflow-hidden bg-gradient-to-br from-bento-tile to-bento-tile-alt">
          <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-5 hidden lg:block">
            <Building className="w-full h-full text-gold stroke-[0.3]" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <span className="text-gold text-[10px] font-bold font-mono uppercase tracking-[0.3em]">Architectural Innovation</span>
            <h2 className="text-3xl md:text-4xl font-serif text-white hover:text-gold transition-colors mt-3 mb-4">
              Step Into Your Future Nest With Jodav Realty
            </h2>
            <p className="text-white/60 text-xs sm:text-sm leading-relaxed mb-8">
              Download our signature luxury estate architectural layouts, site plans, and complete payment calculators or speak directly with an investments supervisor.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto bg-gold text-bento-bg font-bold px-8 py-3.5 text-xs uppercase tracking-widest hover:bg-white transition-all text-center"
              >
                Inquire Professionally
              </Link>
              <a
                href="tel:09039957815"
                className="w-full sm:w-auto text-center border border-white/20 hover:border-gold hover:bg-white/5 text-white font-bold px-8 py-3.5 text-xs uppercase tracking-widest transition-colors font-mono"
              >
                Call: 0903 995 7815
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

}
