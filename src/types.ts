export interface Property {
  id: string;
  title: string;
  location: string;
  price: number; // in Naira
  type: 'Villa' | 'Apartment' | 'Estate' | 'Duplex' | 'Residence';
  bedrooms: number;
  bathrooms: number;
  area: string; // e.g., "450 sqm"
  image: string;
  gallery: string[];
  description: string;
  features: string[];
  status: 'For Sale' | 'Sold Out' | 'Off-Plan';
  featured?: boolean;
}

export interface Project {
  id: string;
  name: string;
  location: string;
  status: 'Completed' | 'Ongoing' | 'Upcoming';
  image: string;
  description: string;
  timeline: string;
  units: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  details: string[];
  iconName: string; // Lucide icon key name
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  avatarUrl?: string;
}

export interface PropertyFilters {
  location: string;
  priceRange: string;
  bedrooms: string;
  type: string;
}
