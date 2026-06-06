import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { MapPin, Building, ShieldCheck, Search, SlidersHorizontal, ArrowRight, RotateCcw, BadgeDollarSign, Footprints } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROPERTIES } from '../data';
import { Property } from '../types';

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter States
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [type, setType] = useState(searchParams.get('type') || '');
  const [priceRange, setPriceRange] = useState(searchParams.get('price') || '');
  const [bedrooms, setBedrooms] = useState(searchParams.get('bedrooms') || '');
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(PROPERTIES);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Sync internal states when URL params update dynamically
  useEffect(() => {
    setLocation(searchParams.get('location') || '');
    setType(searchParams.get('type') || '');
    setPriceRange(searchParams.get('price') || '');
    setBedrooms(searchParams.get('bedrooms') || '');
  }, [searchParams]);

  // Handle Filtering matching local rules
  useEffect(() => {
    let result = [...PROPERTIES];

    // Filter by location (substring match or exact mapped location keywords)
    if (location) {
      const locLower = location.toLowerCase();
      result = result.filter(p => p.location.toLowerCase().includes(locLower));
    }

    // Filter by Type
    if (type) {
      result = result.filter(p => p.type === type);
    }

    // Filter by Bedrooms
    if (bedrooms) {
      result = result.filter(p => p.bedrooms >= parseInt(bedrooms, 10));
    }

    // Filter by Price range criteria
    if (priceRange) {
      if (priceRange === 'under-100m') {
        result = result.filter(p => p.price < 100000000);
      } else if (priceRange === '100m-200m') {
        result = result.filter(p => p.price >= 100000000 && p.price <= 200000000);
      } else if (priceRange === 'above-200m') {
        result = result.filter(p => p.price > 200000000);
      }
    }

    setFilteredProperties(result);
  }, [location, type, priceRange, bedrooms]);

  const handleReset = () => {
    setLocation('');
    setType('');
    setPriceRange('');
    setBedrooms('');
    setSearchParams({});
  };

  return (
    <div id="properties-view" className="bg-bento-bg text-bento-white min-h-screen">
      {/* Page Header Banner */}
      <section id="properties-header" className="relative h-64 flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80"
            alt="Luxury Duplex Exterior Banner"
            className="w-full h-full object-cover object-center scale-100 filter brightness-[0.2]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bento-bg via-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 pt-4">
          <span className="text-gold text-xs font-bold font-mono tracking-widest uppercase block mb-2">Available listings</span>
          <h1 className="text-3xl md:text-4xl font-serif tracking-tight text-white mb-0">
            Luxury Real Estate Portfolio
          </h1>
        </div>
      </section>

      {/* Main Filter and Listings Section */}
      <section id="listings-catalogs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* 1. FILTER SIDEBAR (Desktop) */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="bg-bento-tile border border-white/5 p-6 sticky top-28 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <h3 className="font-bold text-xs tracking-widest uppercase text-white flex items-center space-x-2">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-gold" />
                  <span>Filter Search</span>
                </h3>
                <button
                  onClick={handleReset}
                  className="text-[10px] text-white/40 font-bold hover:text-gold flex items-center space-x-1 cursor-pointer uppercase tracking-wider"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Location Select Option */}
              <div className="border-b border-white/5 pb-2">
                <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Location</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-transparent text-sm text-white focus:outline-none cursor-pointer border-none p-0 focus:ring-0 appearance-none h-6"
                >
                  <option value="" className="bg-bento-bg text-white">All Locations</option>
                  <option value="Woji" className="bg-bento-bg text-white">Woji</option>
                  <option value="Port Harcourt" className="bg-bento-bg text-white">Port Harcourt</option>
                  <option value="Rivers State" className="bg-bento-bg text-white">Rivers State</option>
                </select>
              </div>

              {/* Property Type Select Option */}
              <div className="border-b border-white/5 pb-2">
                <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Property Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-transparent text-sm text-white focus:outline-none cursor-pointer border-none p-0 focus:ring-0 appearance-none h-6"
                >
                  <option value="" className="bg-bento-bg text-white">All Types</option>
                  <option value="Villa" className="bg-bento-bg text-white">Modern Villa</option>
                  <option value="Apartment" className="bg-bento-bg text-white">Apartment</option>
                  <option value="Duplex" className="bg-bento-bg text-white">Executive Duplex</option>
                  <option value="Estate" className="bg-bento-bg text-white">Residential Estate</option>
                </select>
              </div>

              {/* Price Range Filter Option */}
              <div className="border-b border-white/5 pb-2">
                <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Price Range</label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full bg-transparent text-sm text-white focus:outline-none cursor-pointer border-none p-0 focus:ring-0 appearance-none h-6"
                >
                  <option value="" className="bg-bento-bg text-white">Any Price Range</option>
                  <option value="under-100m" className="bg-bento-bg text-white">Under ₦100 Million</option>
                  <option value="100m-200m" className="bg-bento-bg text-white">₦100M - ₦200M</option>
                  <option value="above-200m" className="bg-bento-bg text-white">Above ₦200 Million</option>
                </select>
              </div>

              {/* Bedrooms selection Option */}
              <div className="border-b border-white/5 pb-2">
                <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Bedrooms Required</label>
                <select
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full bg-transparent text-sm text-white focus:outline-none cursor-pointer border-none p-0 focus:ring-0 appearance-none h-6"
                >
                  <option value="" className="bg-bento-bg text-white">Any Bedrooms</option>
                  <option value="3" className="bg-bento-bg text-white">3+ Bedrooms</option>
                  <option value="4" className="bg-bento-bg text-white">4+ Bedrooms</option>
                  <option value="5" className="bg-bento-bg text-white">5+ Bedrooms</option>
                </select>
              </div>

              <div className="pt-4 text-[9px] text-white/30 tracking-widest uppercase font-mono">
                {filteredProperties.length} matching results
              </div>
            </div>
          </aside>

          {/* 2. PROPERTIES LISTINGS GRID */}
          <div className="flex-1 space-y-6">
            
            {/* Mobile Filter Toggle */}
            <div className="flex lg:hidden justify-between items-center bg-bento-tile border border-white/5 p-4">
              <span className="text-[10px] font-bold uppercase font-mono text-white/50 tracking-wider">
                Found {filteredProperties.length} Properties
              </span>
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="bg-gold text-bento-bg font-bold px-4 py-2 text-[10px] uppercase tracking-wider flex items-center space-x-2 cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Filters</span>
              </button>
            </div>

            {/* Live Filter Drawer overlay on mobile devices */}
            <AnimatePresence>
              {isSidebarOpen && (
                <div id="mobile-filter-drawer" className="fixed inset-0 z-50 lg:hidden flex justify-end">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsSidebarOpen(false)}
                    className="absolute inset-0 bg-bento-bg/85 backdrop-blur-xs"
                  />
                  
                  <motion.div
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%' }}
                    transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                    className="relative w-80 max-w-full bg-bento-tile-alt border-l border-white/5 h-full p-6 flex flex-col space-y-6 z-10 shadow-2xl justify-between overflow-y-auto"
                  >
                    <div className="space-y-6">
                      <div className="flex justify-between items-center pb-4 border-b border-white/5">
                        <h3 className="font-bold text-xs tracking-widest uppercase text-white">Filters</h3>
                        <button
                          onClick={handleReset}
                          className="text-[10px] text-white/50 font-bold hover:text-gold flex items-center space-x-1"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Reset</span>
                        </button>
                      </div>

                      {/* Filter Fields Inside mobile overlay */}
                      <div className="border-b border-white/5 pb-2">
                        <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Location</label>
                        <select
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="w-full bg-transparent text-xs text-white focus:outline-none cursor-pointer border-none p-0 focus:ring-0 h-8"
                        >
                          <option value="" className="bg-bento-bg text-white">All Locations</option>
                          <option value="Woji" className="bg-bento-bg text-white">Woji</option>
                          <option value="Port Harcourt" className="bg-bento-bg text-white">Port Harcourt</option>
                          <option value="Rivers State" className="bg-bento-bg text-white">Rivers State</option>
                        </select>
                      </div>

                      <div className="border-b border-white/5 pb-2">
                        <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Property Type</label>
                        <select
                          value={type}
                          onChange={(e) => setType(e.target.value)}
                          className="w-full bg-transparent text-xs text-white focus:outline-none cursor-pointer border-none p-0 focus:ring-0 h-8"
                        >
                          <option value="" className="bg-bento-bg text-white">All Property Types</option>
                          <option value="Villa" className="bg-bento-bg text-white">Villa</option>
                          <option value="Apartment" className="bg-bento-bg text-white">Apartment</option>
                          <option value="Duplex" className="bg-bento-bg text-white">Duplex</option>
                          <option value="Estate" className="bg-bento-bg text-white">Estate</option>
                        </select>
                      </div>

                      <div className="border-b border-white/5 pb-2">
                        <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Price Range</label>
                        <select
                          value={priceRange}
                          onChange={(e) => setPriceRange(e.target.value)}
                          className="w-full bg-transparent text-xs text-white focus:outline-none cursor-pointer border-none p-0 focus:ring-0 h-8"
                        >
                          <option value="" className="bg-bento-bg text-white">Any Price Range</option>
                          <option value="under-100m" className="bg-bento-bg text-white">Under ₦100 Million</option>
                          <option value="100m-200m" className="bg-bento-bg text-white">₦100M - ₦200M</option>
                          <option value="above-200m" className="bg-bento-bg text-white">Above ₦200 Million</option>
                        </select>
                      </div>

                      <div className="border-b border-white/5 pb-2">
                        <label className="block text-[9px] uppercase text-white/50 mb-1 font-medium tracking-wider">Min Bedrooms</label>
                        <select
                          value={bedrooms}
                          onChange={(e) => setBedrooms(e.target.value)}
                          className="w-full bg-transparent text-xs text-white focus:outline-none cursor-pointer border-none p-0 focus:ring-0 h-8"
                        >
                          <option value="" className="bg-bento-bg text-white">Any Bedrooms</option>
                          <option value="3" className="bg-bento-bg text-white">3+ Bedrooms</option>
                          <option value="4" className="bg-bento-bg text-white">4+ Bedrooms</option>
                          <option value="5" className="bg-bento-bg text-white">5+ Bedrooms</option>
                        </select>
                      </div>
                    </div>

                    <button
                      onClick={() => setIsSidebarOpen(false)}
                      className="w-full bg-gold hover:bg-white text-bento-bg font-bold py-3 text-[10px] uppercase tracking-widest transition-colors"
                    >
                      Apply & View Results
                    </button>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Grid display space */}
            {filteredProperties.length === 0 ? (
              <div id="no-listings-found" className="text-center bg-bento-tile border border-slate-800 p-16 text-white/40">
                <Search className="h-8 w-8 text-gold mx-auto mb-4" />
                <h4 className="font-serif text-white text-lg mb-2">No Matching Properties</h4>
                <p className="text-xs mb-6 max-w-sm mx-auto leading-relaxed">
                  We currently do not have listings matching your filters. Please expand your parameters or reset to view the entire Jodav realty portfolio.
                </p>
                <button
                  onClick={handleReset}
                  className="bg-gold font-bold text-bento-bg text-[10px] py-3.5 px-6 uppercase tracking-widest hover:bg-white transition-colors cursor-pointer"
                >
                  View All Listings
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-1 bg-white/5 border border-white/5 p-px">
                {filteredProperties.map((property) => (
                  <div
                    key={property.id}
                    className="bg-bento-tile flex flex-col group hover:bg-[#161619] transition-all duration-300"
                  >
                    {/* Thumbnail banner */}
                    <div className="relative h-64 overflow-hidden shrink-0">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-full h-full object-cover object-center filter grayscale contrast-110 group-hover:grayscale-0 duration-700 transition-all group-hover:scale-102"
                      />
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

                    {/* Content body space */}
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center space-x-2 text-white/50 text-[11px] mb-3">
                        <MapPin className="h-3 w-3 text-gold/70 shrink-0" />
                        <span>{property.location}</span>
                      </div>

                      <p className="text-xs text-white/60 line-clamp-2 leading-relaxed mb-6 font-sans">
                        {property.description}
                      </p>

                      <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4 mb-6 text-[11px] text-white/40 font-semibold font-mono">
                        <div className="flex items-center space-x-2">
                          <Building className="h-3.5 w-3.5 text-gold/60 shrink-0" />
                          <span>{property.bedrooms} BEDS</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <ShieldCheck className="h-3.5 w-3.5 text-gold/60 shrink-0" />
                          <span>{property.area} SURFACE</span>
                        </div>
                      </div>

                      <Link
                        to={`/properties/${property.id}`}
                        className="mt-auto w-full text-center bg-white/5 hover:bg-gold hover:text-bento-bg border border-white/10 hover:border-transparent text-white font-bold py-3 text-[10px] uppercase tracking-widest transition-all duration-300 font-mono"
                      >
                        View details →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
