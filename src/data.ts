import { Property, Project, Service, Testimonial } from './types';

export const PROPERTIES: Property[] = [
  {
    id: 'modern-executive-villa',
    title: 'Modern Executive Villa',
    location: 'Woji, Port Harcourt',
    price: 180000000,
    type: 'Villa',
    bedrooms: 5,
    bathrooms: 6,
    area: '520 sqm',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An architectural masterpiece situated in a highly secured close in Woji. This exceptional villa possesses ultra-modern layouts characterized by grand double-height ceilings, lavish marble flooring, custom automated light fixtures, and expansive glass walls that seamlessly connect indoor luxury with pristine outer landscaping.',
    features: [
      '5 Bedrooms (All En-suite)',
      '6 Premium Bathrooms with Kohler Fittings',
      'Private Swimming Pool with Lounge Area',
      'Smart Home Automation System (Blinds, Lights, Audio)',
      'Fully Fitted High-gloss Kitchen with Chef Island',
      'Inbuilt Central Sound & Audio System',
      'CCTV Surveillance & Perimeter Electric Fence',
      'Spacious Private Parking Gate structure (4 Cars)',
      'Fully Furnished Ante-Room & Executive Study'
    ],
    status: 'For Sale',
    featured: true
  },
  {
    id: 'luxury-apartments',
    title: 'Luxury Apartments',
    location: 'Port Harcourt',
    price: 75000000,
    type: 'Apartment',
    bedrooms: 3,
    bathrooms: 4,
    area: '240 sqm',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    ],
    description: 'Indulge in sophisticated city living within these flawlessly designed 3-bedroom luxury apartments in Port Harcourt. Perfectly optimized for comfort and luxury, the development showcases spacious proportions, a private wrap-around terrace, top-level custom fitted appliances, and superior recreational utilities.',
    features: [
      '3 Bedrooms with Built-in Wardrobes',
      '4 Modern Bathrooms',
      '24/7 Serviced Building with Dedicated Security Power Grid',
      'Dedicated Transformer & Silent Industrial Generator Backup',
      'Treated Water System with Reverse Osmosis',
      'State-of-the-Art Fitted Kitchen',
      'Spacious Balcony with City Skylines view',
      'Fully Air-Conditioned Interiors',
      'Secure Electronic Entry Gate Access Control'
    ],
    status: 'For Sale',
    featured: true
  },
  {
    id: 'premium-residential-estate',
    title: 'Premium Residential Estate',
    location: 'Rivers State',
    price: 250000000,
    type: 'Estate',
    bedrooms: 5,
    bathrooms: 6,
    area: '680 sqm',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=800&q=80',
    ],
    description: 'A stellar signature estate offering unrivaled peace, massive structural scale, and maximum privacy. Framed by secure perimeter brick designs, this modern-concept property is located inside the most executive gated enclave in Rivers State, delivering premier safety, immense aesthetic value, and rich long-term capital appreciation.',
    features: [
      '5 En-suite Bedrooms with Walk-in Closets',
      '6 Elegant Bathrooms with Premium Marble Details',
      'Massive Compound with Manicured Turf Greens',
      'Gated Community with Armed Security Controls',
      'Premium Underground Drainage & Wide Access Roads',
      'Fitted Outbuilding Boys-Quarters (2 Rooms)',
      'Stellar Kitchen with Dual Pantry & Built-in Cellar',
      'Dedicated High-pressure Solar Inverter System',
      'Premium Finish Quality throughout'
    ],
    status: 'Off-Plan',
    featured: true
  },
  {
    id: 'luxury-duplex',
    title: 'Luxury Duplex',
    location: 'Port Harcourt',
    price: 200000000,
    type: 'Duplex',
    bedrooms: 5,
    bathrooms: 6,
    area: '580 sqm',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    ],
    description: 'Built for extraordinary client satisfaction, this magnificent 5-bedroom duplex commands attention, situated securely in premium Port Harcourt. Elevate your living experience with high-fidelity private features including a luxury soundproof home cinema, customized terrace swimming pool, and pristine interior design finishes.',
    features: [
      '5 Grand Bedrooms with Custom Joinery',
      '6 Luxurious Bathrooms with Floating Vanities',
      'Private Soundproof Home Cinema Room',
      'Stunning Swimming Pool & Cozy Sun-deck',
      'Serene High-class Neighborhood',
      'Fully Integrated Air Conditioning Systems',
      'Expansive Penthouse Suite with Panoramic Vista Layout',
      'Fully Fitted Designer Kitchen Range',
      'Generous Parking Space for up to 5 Automobiles'
    ],
    status: 'For Sale'
  },
  {
    id: 'modern-apartment',
    title: 'Modern Apartment',
    location: 'Woji, Port Harcourt',
    price: 90000000,
    type: 'Apartment',
    bedrooms: 3,
    bathrooms: 4,
    area: '260 sqm',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    ],
    description: 'This chic, modern 3-bedroom apartment stands as a shining beacon of functional design in Woji, Port Harcourt. Delivering dynamic spaces with natural ventilation, this property features direct heavy elevator access, custom floor-to-ceiling glass windows, an in-wall smart sound setup, and spectacular skyline views from the private balcony.',
    features: [
      '3 Fully En-suite Bedrooms',
      '4 Modern Bathrooms',
      'State-of-the-Art Silent Passenger Elevator',
      'Private Wrap-around Balcony with Sky Views',
      'Integrated Bluetooth Multi-Zone Sound System',
      'Access to Executive Rooftop Resident Lounge',
      'Fitted Inverter Infrastructure and Gas Hookups',
      'Secured Parking Bays & 24/7 Security Patrol',
      'Premium European Tilings & Finishes'
    ],
    status: 'For Sale'
  },
  {
    id: 'family-residence',
    title: 'Family Residence',
    location: 'Rivers State',
    price: 140000000,
    type: 'Residence',
    bedrooms: 4,
    bathrooms: 5,
    area: '480 sqm',
    image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    ],
    description: 'Designed around multi-generational warmth, safety, and modern elegance, this 4-bedroom family residence represents the pinnacle of residential planning in Rivers State. Combining extensive functional spaces with interactive outdoor amenities, children play safely in a highly secured gated community.',
    features: [
      '4 Bedrooms (All Spacious & Well-lit)',
      '5 Bathrooms with Elegant Accent Wall Tiles',
      'Custom Outdoors Safe Play Zone for Children',
      'Ample Compound Space (Paved with interlocking tiles for 5 cars)',
      'Fully Serviced Estate with Constant Water and Power Supply',
      'Spacious Double Dining Room Layout',
      'Inbuilt Security and Smoke Alarms',
      'Solid Masonry & Bulletproof Main Security Entry Doors',
      'Dedicated Utility Room & External Boys-Quarters'
    ],
    status: 'For Sale'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'jodav-heights-estate',
    name: 'Jodav Heights Estate',
    location: 'Port Harcourt',
    status: 'Completed',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    description: 'A striking statement high-rise tower that delivers ultra-luxury urban living. Featuring a structural framework of solid concrete with pristine detailing, this development stands tall as a beacon of luxury, providing state-of-the-art facilities.',
    timeline: 'Completed in Dec 2024',
    units: '24 Luxury Condos and Penthouses'
  },
  {
    id: 'jodav-gardens',
    name: 'Jodav Gardens',
    location: 'Woji, Port Harcourt',
    status: 'Ongoing',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
    description: 'An expansive eco-friendly residential community styled for natural tranquility and deep serenity. Tailored beautifully with lush tropical landscaping and absolute privacy infrastructure, this ongoing project offers custom home construction layouts.',
    timeline: 'Estimated Completion: Q4 2026',
    units: '45 Premium Serviced Residential Plots'
  },
  {
    id: 'jodav-realty-oasis',
    name: 'Jodav Oasis',
    location: 'Rivers State',
    status: 'Upcoming',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'An upcoming exclusive haven showcasing high-tech futuristic architecture and pristine architectural engineering. Integrating solar technology and automated water grids, Jodav Oasis represents our commitment to modern sustainability.',
    timeline: 'Presales Opening: Q1 2027',
    units: '15 Smart Executive Villas & Duplexes'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'property-development',
    title: 'PROPERTY DEVELOPMENT',
    description: 'Designing and delivering modern, highly functional residential and commercial spaces built to absolute European engineering standards.',
    details: [
      'Architectural planning and structural design',
      'Premium quality material sourcing & build supervision',
      'Sustainable and green building integration',
      'Turnkey luxury project execution'
    ],
    iconName: 'Home',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'property-sales',
    title: 'PROPERTY SALES',
    description: 'Helping homeowners and prospective investors acquire valuable structural properties and high-appreciating real estate assets.',
    details: [
      'Hassle-free property acquisition guidance',
      'Verified land titles & perfect documentation transparency',
      'Flexible installment payment arrangements',
      'Premium luxury viewing tours'
    ],
    iconName: 'LineChart',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'real-estate-consulting',
    title: 'REAL ESTATE CONSULTING',
    description: 'Providing expert, research-grounded property investment advisory to guarantee superior returns on your wealth portfolio.',
    details: [
      'High-yield location identification & analysis',
      'Feasibility reports on residential/commercial ventures',
      'Strategic real estate portfolio planning',
      'Regulatory compliance guidance in Rivers State'
    ],
    iconName: 'Compass',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'property-management',
    title: 'PROPERTY MANAGEMENT',
    description: 'Maintaining and managing real estate assets, preserving pristine physical condition and maximizing rental occupancy yields.',
    details: [
      'Rigorous resident screening and onboarding process',
      'Routine and emergency preventative maintenance',
      'Financial bookkeeping, service charge, and rent collection',
      '24/7 site operations supervision'
    ],
    iconName: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'land-investment',
    title: 'LAND INVESTMENT',
    description: 'Helping strategic investors secure highly secure, profitable land bank opportunities in high-growth, prime developmental pathways.',
    details: [
      'Prime location land bank acquisition',
      'Perfect title searches, fencing, and survey charts',
      'Rapid capitalization on suburban commercial expansions',
      'Full legal protection against land encroachments'
    ],
    iconName: 'Map',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Chibuchi Ezeonwumelu',
    role: 'Real Estate Investor',
    rating: 5,
    text: 'Jodav Realty is a professional real estate company. Their service delivery and attention to quality is impressive.',
    date: 'April 2026'
  },
  {
    id: '2',
    name: 'Amadi Prosper',
    role: 'Home Owner in Port Harcourt',
    rating: 5,
    text: 'Amazing real estate company. The team is reliable and makes property acquisition easy.',
    date: 'March 2026'
  },
  {
    id: '3',
    name: 'Chibuike Nnorom',
    role: 'Corporate Partner',
    rating: 5,
    text: 'Professional team, quality properties, and excellent customer service.',
    date: 'February 2026'
  },
  {
    id: '4',
    name: 'Grace Vin-Otebele',
    role: 'Premium Client',
    rating: 5,
    text: 'One of the real estate companies I would confidently recommend.',
    date: 'January 2026'
  }
];
