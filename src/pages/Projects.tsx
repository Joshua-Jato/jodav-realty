import { useState } from 'react';
import { Building, MapPin, Calendar, Clock, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';

export default function Projects() {
  const [activeTab, setActiveTab] = useState<'All' | 'Completed' | 'Ongoing' | 'Upcoming'>('All');

  const filteredProjects = activeTab === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.status === activeTab);

  const tabs: ('All' | 'Completed' | 'Ongoing' | 'Upcoming')[] = ['All', 'Completed', 'Ongoing', 'Upcoming'];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25';
      case 'Ongoing':
        return 'bg-gold/10 text-gold border-gold/25';
      case 'Upcoming':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/25';
      default:
        return 'bg-white/5 text-white/50 border-white/5';
    }
  };

  return (
    <div id="projects-view" className="bg-bento-bg text-bento-white min-h-screen">
      {/* Page Hero Banner */}
      <section id="projects-hero" className="relative h-80 flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80"
            alt="Completed Corporate Highrise"
            className="w-full h-full object-cover object-center scale-100 filter brightness-[0.15]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bento-bg via-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 pt-4">
          <span className="text-gold text-xs font-bold font-mono tracking-widest uppercase block mb-2">Our Portfolio</span>
          <h1 className="text-3xl md:text-4xl font-serif text-white tracking-tight">Active Developments</h1>
        </div>
      </section>

      {/* Portfolio Showcase Section */}
      <section id="showcase-portfolio-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Tab Filters */}
        <div className="flex justify-center mb-12">
          <div className="bg-bento-tile border border-white/5 p-1 flex flex-wrap items-center justify-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer font-mono duration-200 ${
                  activeTab === tab
                    ? 'bg-gold text-bento-bg'
                    : 'text-white/40 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Project Listings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-1 bg-white/5 border border-white/5 p-px">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="bg-bento-tile flex flex-col group hover:bg-[#161619] transition-all duration-300"
              >
                {/* Large Project Image */}
                <div className="relative h-64 overflow-hidden shrink-0 bg-bento-bg">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover object-center filter grayscale contrast-110 group-hover:grayscale-0 duration-700 transition-all group-hover:scale-102"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  
                  <div className="absolute top-4 left-4">
                    <span className={`text-[9px] uppercase font-mono tracking-widest font-bold px-2.5 py-1 border ${getStatusStyle(project.status)}`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Card Content body */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center space-x-2 text-white/50 text-[10px] mb-2 font-mono">
                    <MapPin className="h-3.5 w-3.5 text-gold/70" />
                    <span>{project.location}</span>
                  </div>
                  
                  <h3 className="text-md sm:text-lg font-serif text-white mb-3 group-hover:text-gold transition-colors leading-snug">
                    {project.name}
                  </h3>
                  
                  <p className="text-xs text-white/60 leading-relaxed mb-6 font-sans">
                    {project.description}
                  </p>

                  {/* Project specific details info list */}
                  <div className="mt-auto space-y-4 border-t border-white/5 pt-4">
                    <div className="grid grid-cols-2 gap-px bg-white/5 border border-white/5 p-px text-[11px] font-mono">
                      <div className="bg-bento-tile p-3 font-semibold text-white/40 uppercase">
                        <span className="text-[9px] text-white/30 block tracking-widest">Planned Scale</span>
                        <span className="text-white font-sans text-xs">{project.units}</span>
                      </div>
                      <div className="bg-bento-tile p-3 font-semibold text-white/40 uppercase">
                        <span className="text-[9px] text-white/30 block tracking-widest">Timeline</span>
                        <span className="text-white font-sans text-xs">{project.timeline}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Corporate Construction standards Section */}
      <section id="engineering-precision" className="bg-bento-tile border-t border-white/5 py-20 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white/5 border border-white/5 p-px">
            
            <div className="bg-bento-tile p-8 sm:p-12 space-y-6 h-full flex flex-col justify-center">
              <span className="text-gold text-xs font-bold font-mono uppercase tracking-widest block">Structural Integrity</span>
              <h2 className="text-2xl md:text-3xl font-serif text-white leading-tight">
                Built to Last for Centuries
              </h2>
              <p className="text-white/60 text-xs sm:text-sm leading-relaxed max-w-md font-sans">
                Jodav Realty does not execute cheap housing grids. We design structures utilizing high-tensile steel reinforcements, premium grade solid concrete admixtures, and water-sealant protective boundaries suitable for the coastal soil profiles of Rivers State.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono font-bold text-white/70 pt-2">
                <div className="flex items-center space-x-2.5">
                  <Sparkles className="h-4 w-4 text-gold" />
                  <span>European architectural models</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Sparkles className="h-4 w-4 text-gold" />
                  <span>24/7 Civil Engineering oversight</span>
                </div>
              </div>
            </div>

            <div className="bg-bento-tile p-1 sm:p-1.5 h-full flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
                alt="Architectural Blueprint Drawing"
                className="w-full h-full object-cover grayscale contrast-110"
              />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
