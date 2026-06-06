import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Building } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Properties', path: '/properties' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top bar for contacts */}
      <div id="top-contact-bar" className="bg-bento-bg text-slate-400 text-xs py-2 px-4 sm:px-6 border-b border-white/5 hidden sm:block relative z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-2">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              <span>Woji, Port Harcourt, Rivers State</span>
            </span>
            <a href="tel:09039957815" className="flex items-center space-x-2 hover:text-gold transition-colors">
              <Phone className="h-3.5 w-3.5 text-gold" />
              <span>0903 995 7815</span>
            </a>
          </div>
          <div className="text-[10px] text-gold tracking-widest font-bold uppercase font-sans">
            ✓ Luxury Property Developers
          </div>
        </div>
      </div>

      {/* Primary Sticky Header */}
      <header
        id="main-sticky-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-bento-tile/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3'
            : 'bg-bento-bg/80 backdrop-blur-xs py-5 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <Link id="header-logo-link" to="/" className="flex items-center space-x-4 group ms-0">
              <div className="w-9 h-9 bg-[#C5A059] flex items-center justify-center rounded-sm rotate-45 group-hover:rotate-135 transition-transform duration-700 shadow-md">
                <div className="w-5 h-5 border-2 border-[#0A0A0B] -rotate-45 flex items-center justify-center">
                  <Building className="h-2.5 w-2.5 text-[#0A0A0B] stroke-[3]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-serif tracking-tighter font-bold text-white uppercase leading-none">
                  JODAV <span className="text-[#C5A059]">REALTY</span>
                </span>
                <span className="text-[9px] text-white/50 tracking-[0.2em] font-medium uppercase mt-0.5">
                  Property Developers
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1 font-sans">
              {navLinks.map((link) => {
                const isActive =
                  link.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.path);
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative px-4 py-2 text-[11px] uppercase tracking-[0.15em] font-medium transition-colors ${
                      isActive
                        ? 'text-gold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-4 right-4 h-0.5 bg-gold"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Action CTA Button */}
            <div className="hidden lg:flex items-center space-x-6">
              <a
                href="tel:09039957815"
                className="text-white hover:text-gold transition-colors text-xs font-mono tracking-wider flex items-center space-x-2"
              >
                <Phone className="h-3.5 w-3.5 text-gold" />
                <span>0903 995 7815</span>
              </a>
              <Link
                to="/contact"
                className="bg-gold text-bento-bg font-sans font-bold px-5 py-2 hover:bg-white transition-all text-xs uppercase tracking-wider shadow-sm"
              >
                Client Portal
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-300 hover:text-white focus:outline-none p-2 rounded hover:bg-white/[0.05]"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-nav-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="lg:hidden border-t border-white/5 bg-bento-tile border-b border-b-gold/10 overflow-hidden"
            >
              <div className="px-4 pt-4 pb-6 space-y-2">
                {navLinks.map((link) => {
                  const isActive =
                    link.path === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(link.path);
                  return (
                    <Link
                      key={link.name}
                      to={link.path}
                      className={`block px-4 py-3 rounded text-base font-medium tracking-wide transition-colors ${
                        isActive
                          ? 'bg-gold/10 text-gold font-semibold border-l-2 border-gold'
                          : 'text-slate-300 hover:bg-white/[0.03] hover:text-white'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
                <div className="pt-4 border-t border-white/5 flex flex-col space-y-4 px-4">
                  <a
                    href="tel:09039957815"
                    className="flex items-center space-x-3 text-slate-300 hover:text-white py-2"
                  >
                    <Phone className="h-5 w-5 text-gold" />
                    <span className="font-semibold text-sm font-mono">0903 995 7815</span>
                  </a>
                  <Link
                    to="/contact"
                    className="w-full text-center bg-gold text-bento-bg font-bold py-3 text-xs uppercase tracking-widest transition-all shadow-md"
                  >
                    Get Architectural Catalog
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
