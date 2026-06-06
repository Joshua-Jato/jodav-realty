import { Building, Award, Shield, User, Clock, Check } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const coreValues = [
    {
      title: 'Integrity',
      desc: 'Absolute honesty, transparency, and ethics guide our operations.',
      bgGradient: 'from-blue-500/10 to-indigo-500/10'
    },
    {
      title: 'Innovation',
      desc: 'Harnessing modern architecture, materials, and smart technologies.',
      bgGradient: 'from-amber-500/10 to-orange-500/10'
    },
    {
      title: 'Quality',
      desc: 'Never compromising on structural durability and luxury finishes.',
      bgGradient: 'from-purple-500/10 to-pink-500/10'
    },
    {
      title: 'Customer Focus',
      desc: 'Prioritizing client satisfaction and long-term asset value.',
      bgGradient: 'from-emerald-500/10 to-teal-500/10'
    },
  ];

  const milestones = [
    {
      year: '2020',
      title: 'Company Founded',
      desc: 'Jodav Realty was established in Port Harcourt with a clear vision: to redefine property developments with premium, uncompromised materials and construction authenticity.'
    },
    {
      year: '2022',
      title: 'Expanded Property Portfolio',
      desc: 'Following initial residential successes, we expanded our footprint into premium serviced residential estates, land banking investment blueprints, and commercial villas.'
    },
    {
      year: '2025',
      title: 'Growing into a Leading Brand',
      desc: 'We are evolving into Port Harcourt\'s signature luxury real estate brand, launching multi-million Naira developments like Jodav Gardens and Jodav Heights.'
    },
  ];

  return (
    <div id="about-view" className="bg-bento-bg text-bento-white min-h-screen">
      {/* About Page Hero Banner */}
      <section id="about-hero" className="relative h-80 flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80"
            alt="Luxury Office Property"
            className="w-full h-full object-cover object-center scale-100 filter brightness-[0.2]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bento-bg via-bento-bg/40 to-bento-bg/90" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif font-semibold tracking-tight text-white mb-4"
          >
            About Jodav Realty
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-0.5 w-16 bg-gold mx-auto"
          />
        </div>
      </section>

      {/* Corporate Overview Section */}
      <section id="corporate-overview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-gold text-xs font-bold font-mono tracking-widest uppercase block">
              Redefining Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-white leading-tight">
              A Forward-Thinking Real Estate Development Company
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Jodav Realty is a forward-thinking real estate development company focused on creating quality residential and commercial spaces that improve lifestyles and deliver long-term value.
            </p>
            <p className="text-white/50 text-xs sm:text-sm leading-relaxed font-sans">
              Our structures reflect meticulous dedication to premium architectural engineering, safety-first security grids, and strategic placement inside Rivers State's highest appreciating corridors. We believe in providing our valued clients with not just property, but an investment anchor for multigenerational security.
            </p>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="border border-white/5 rounded-none p-2 bg-bento-tile shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Architecture Close Up"
                className="w-full h-auto rounded-none grayscale contrast-110 hover:grayscale-0 duration-500 transition-all"
              />
              <div className="absolute -bottom-6 -left-6 bg-gold text-bento-bg p-4 shadow-xl hidden sm:flex items-center space-x-3 font-sans">
                <Award className="h-8 w-8 stroke-[2]" />
                <div>
                  <div className="font-bold text-lg leading-none">100%</div>
                  <div className="text-[9px] uppercase font-mono tracking-wider font-semibold">Premium Materials</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section id="mission-vision-section" className="bg-bento-bg border-y border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 bg-white/5 border border-white/5 p-px">
            {/* Mission */}
            <div className="bg-bento-tile p-8 md:p-12 relative overflow-hidden group hover:bg-[#161619] transition-all duration-300">
              <div className="h-10 w-10 bg-gold/10 flex items-center justify-center mb-6 border border-gold/20">
                <Building className="h-5 w-5 text-gold" />
              </div>
              <h3 className="text-2xl font-serif text-white mb-4">Our Mission</h3>
              <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                To provide premium real estate solutions through innovation, integrity, and excellence. We dedicate ourselves completely to executing stellar housing schemes and securing high-value plots for strategic clients with full legal clarity.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-bento-tile p-8 md:p-12 relative overflow-hidden group hover:bg-[#161619] transition-all duration-300">
              <div className="h-10 w-10 bg-gold/10 flex items-center justify-center mb-6 border border-gold/20">
                <Shield className="h-5 w-5 text-gold" />
              </div>
              <h3 className="text-2xl font-serif text-white mb-4">Our Vision</h3>
              <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                To become one of Nigeria's most trusted real estate brands. We look forward to scaling our luxury residential models into multiple urban hubs, crafting homes characterized by green tech boundaries and automated smart systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section (Bento Grid Style) */}
      <section id="core-values" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-gold text-xs font-bold font-mono uppercase tracking-[0.3em] block mb-2">Our Pillars</span>
          <h2 className="text-3xl font-serif text-white">Our Core Values</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 bg-white/5 border border-white/5 p-px">
          {coreValues.map((val, idx) => (
            <div
              key={idx}
              className="bg-bento-tile p-8 relative group overflow-hidden hover:bg-bento-tile-alt transition-all duration-300"
            >
              <div className="h-8 w-8 bg-gold/10 border border-gold/20 flex items-center justify-center mb-6 text-gold text-xs font-mono font-bold">
                0{idx + 1}
              </div>
              <h3 className="text-sm uppercase tracking-wider font-bold text-white mb-3">{val.title}</h3>
              <p className="text-[11px] text-white/50 leading-relaxed font-sans">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Section: Company Journey */}
      <section id="about-timeline-section" className="bg-[#080809] border-t border-white/5 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="text-gold text-xs font-bold font-mono tracking-widest uppercase block mb-2">Corporate History</span>
            <h2 className="text-3xl font-serif text-white mb-4">Company Journey</h2>
          </div>

          <div className="relative border-l border-white/10 ml-4 md:ml-32 space-y-12">
            {milestones.map((milestone, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12">
                {/* Milestone Node Badge */}
                <div className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 bg-gold" />
                
                {/* Year Label - Desktop positioned on left */}
                <div className="md:absolute md:-left-32 md:top-0 md:w-24 text-left md:text-right">
                  <span className="text-xl font-serif font-bold text-gold tracking-wide">
                    {milestone.year}
                  </span>
                </div>

                {/* Milestone Detail Card */}
                <div className="bg-bento-tile border border-white/5 rounded-none p-6 hover:bg-[#161619] transition-all">
                  <h3 className="text-md uppercase tracking-wider font-bold text-white mb-2">{milestone.title}</h3>
                  <p className="text-xs text-white/50 leading-relaxed font-sans">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
