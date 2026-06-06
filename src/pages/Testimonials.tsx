import { Star, ShieldCheck, Quote, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <div id="testimonials-view" className="bg-bento-bg text-bento-white min-h-screen">
      {/* Page Hero Banner */}
      <section id="testimonials-hero" className="relative h-80 flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
            alt="Customer Handshake Deal"
            className="w-full h-full object-cover object-center scale-100 filter brightness-[0.15]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bento-bg via-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 pt-4">
          <span className="text-gold text-xs font-bold font-mono tracking-widest uppercase block mb-2">Client Trust</span>
          <h1 className="text-3xl md:text-4xl font-serif text-white tracking-tight">Client Testimonials</h1>
        </div>
      </section>

      {/* Trust Rating Dashboard Section */}
      <section id="rating-dashboard" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10 mb-12">
        <div className="bg-bento-tile border border-white/10 p-8 md:p-10 shadow-2xl relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left font-sans">
            
            {/* Stats Avg block */}
            <div className="space-y-1.5 border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-8 flex flex-col items-center">
              <span className="text-5xl font-bold font-serif text-gold">5.0</span>
              <div className="flex items-center space-x-1 justify-center my-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 fill-gold text-gold" />
                ))}
              </div>
              <span className="text-[9px] text-white/40 font-bold tracking-widest uppercase font-mono">
                Average Rating
              </span>
            </div>

            {/* Middle Verified representation */}
            <div className="space-y-1 md:col-span-2 md:pl-8 flex flex-col justify-center items-center md:items-start font-sans">
              <div className="flex items-center space-x-2.5 text-emerald-400">
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0" />
                <span className="font-bold text-xs tracking-wider text-white uppercase font-mono">100% Verified Customer Reviews</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed max-w-md font-sans">
                Every testimonial listed here matches corresponding reviews left on our official profile by investors and families who purchased land and luxury residences.
              </p>
            </div>
            
          </div>
        </div>
      </section>

      {/* Main Reviews Cards Grid */}
      <section id="reviews-board" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1 bg-white/5 border border-white/5 p-px">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-bento-tile p-8 relative flex flex-col group hover:bg-[#161619] transition-all duration-300"
            >
              {/* Giant quote mark background */}
              <div className="absolute top-6 right-8 text-white/[0.015] group-hover:text-gold/[0.01] pointer-events-none transition-colors">
                <Quote className="h-20 w-20 stroke-[1.5]" />
              </div>

              {/* Star Rating row */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(review.rating)].map((_, idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-gold text-gold" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-white/70 text-xs sm:text-sm leading-relaxed italic mb-8 relative z-10 font-serif">
                "{review.text}"
              </blockquote>

              {/* Author Metadata */}
              <div className="mt-auto border-t border-white/5 pt-6 flex items-center justify-between font-sans">
                <div>
                  <h3 className="font-bold text-white text-xs tracking-wide uppercase">{review.name}</h3>
                  <p className="text-[9px] text-white/40 font-bold font-mono uppercase tracking-widest block mt-1">
                    {review.role}
                  </p>
                </div>
                
                {/* Verified Google Badge */}
                <div className="flex items-center space-x-1.5 bg-bento-bg/90 border border-white/5 py-1 px-2.5 text-[9px] font-mono font-bold text-gold uppercase tracking-wider">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Verified Client</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Corporate Thank You section */}
      <section id="testimonial-thank-you" className="bg-bento-tile border-t border-white/5 py-20 text-center animate-fade-in font-sans">
        <div className="max-w-xl mx-auto px-4 sm:px-6 space-y-4">
          <h2 className="text-2xl font-serif text-white">Your Success is Our Signature</h2>
          <p className="text-white/50 text-xs leading-relaxed font-sans">
            At Jodav Realty, we measure our structural achievements by the peace of mind experienced by our community of property buyers. Join our list of satisfied luxury homeowners today.
          </p>
        </div>
      </section>
    </div>
  );
}
