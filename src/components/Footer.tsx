import { Link } from 'react-router-dom';
import { Phone, MapPin, Building, Mail, Facebook, Instagram, Linkedin, Calendar } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Properties', path: '/properties' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    { name: 'Property Development', path: '/services' },
    { name: 'Property Sales', path: '/services' },
    { name: 'Real Estate Consulting', path: '/services' },
    { name: 'Property Management', path: '/services' },
    { name: 'Land Investment', path: '/services' },
  ];

  return (
    <footer id="main-footer" className="bg-bento-bg text-slate-400 border-t border-white/5 font-sans">
      {/* Upper Footer Segment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand & Bio */}
          <div className="space-y-6">
            <Link id="footer-logo-link" to="/" className="flex items-center space-x-4 group">
              <div className="w-9 h-9 bg-gold flex items-center justify-center rounded-sm rotate-45 group-hover:rotate-135 transition-transform duration-700 shadow-md">
                <div className="w-5 h-5 border-2 border-bento-bg -rotate-45 flex items-center justify-center">
                  <Building className="h-2.5 w-2.5 text-bento-bg stroke-[3]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif tracking-tighter font-bold text-white uppercase leading-none">
                  JODAV <span className="text-gold">REALTY</span>
                </span>
                <span className="text-[9px] text-white/50 tracking-[0.2em] font-medium uppercase mt-0.5">
                  Property Developers
                </span>
              </div>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Jodav Realty delivers exceptional real estate developments, high-yield land opportunities, and premium living spaces in Port Harcourt and Rivers State.
            </p>
            <div className="flex items-center space-x-3">
              <a
                href="#"
                className="h-9 w-9 rounded-none bg-bento-tile border border-white/5 hover:border-gold hover:text-gold flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="h-9 w-9 rounded-none bg-bento-tile border border-white/5 hover:border-gold hover:text-gold flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="h-9 w-9 rounded-none bg-bento-tile border border-white/5 hover:border-gold hover:text-gold flex items-center justify-center transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h3 className="text-white font-bold text-xs tracking-widest uppercase mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-8 after:bg-gold">
              Corporate Directory
            </h3>
            <ul className="space-y-3 px-0 list-none text-xs">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="hover:text-gold hover:pl-2 transition-all duration-300 flex items-center group tracking-wide"
                  >
                    <span className="inline-block h-1 w-1 bg-gold opacity-0 group-hover:opacity-100 transition-opacity mr-2" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-white font-bold text-xs tracking-widest uppercase mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-8 after:bg-gold">
              Our Portfolios
            </h3>
            <ul className="space-y-3 px-0 list-none text-xs">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to={service.path}
                    className="hover:text-gold hover:pl-2 transition-all duration-300 flex items-center group tracking-wide"
                  >
                    <span className="inline-block h-1 w-1 bg-gold opacity-0 group-hover:opacity-100 transition-opacity mr-2" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Location & Contacts */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-xs tracking-widest uppercase mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-8 after:bg-gold">
              Our Headquarters
            </h3>
            <ul className="space-y-4 text-xs">
              <li className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <span>Woji, Port Harcourt, Rivers State, Nigeria</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <a href="tel:09039957815" className="hover:text-gold transition-colors font-mono">
                  0903 995 7815
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gold shrink-0" />
                <a href="mailto:info@jodavrealty.com" className="hover:text-gold transition-colors font-mono">
                  info@jodavrealty.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-gold shrink-0" />
                <span>Mon — Sat: 8:00 AM — 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Lower Footer Segment */}
      <div className="border-t border-white/5 bg-[#080809] py-6 text-[10px] tracking-wider text-white/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {currentYear} JODAV REALTY. CREATING SPACES WHERE PEOPLE LIVE, GROW, AND THRIVE.</p>
          <div className="flex space-x-6">
            <Link to="/contact" className="hover:text-gold transition-colors">PRIVACY POLICY</Link>
            <span className="text-white/10">|</span>
            <Link to="/contact" className="hover:text-gold transition-colors">TERMS OF SERVICE</Link>
            <span className="text-white/10">|</span>
            <span className="text-gold/60">RC-9957815</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
