/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, Award, Star, MapPin } from 'lucide-react';

interface LegacyHeroProps {
  onBookClick: () => void;
}

export default function LegacyHero({ onBookClick }: LegacyHeroProps) {
  return (
    <section className="relative overflow-hidden bg-brand-champagne pt-12 pb-20 lg:pt-16 lg:pb-32">
      {/* Decorative luxury arches & geometric lines background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="200" cy="200" r="180" stroke="var(--color-brand-rose)" strokeWidth="1" />
          <circle cx="1200" cy="600" r="300" stroke="var(--color-brand-rose)" strokeWidth="1" />
          <path d="M-100 400C300 200 600 600 1540 300" stroke="var(--color-brand-gold)" strokeWidth="1" strokeDasharray="5 5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text Left pane */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-brand-rose-light border border-brand-rose/25 rounded-full text-xs text-brand-rose-deep font-semibold"
            >
              <Award className="w-3.5 h-3.5 text-brand-rose" />
              <span>Gaya's Most Recommended Bridal Salon Since 1999</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-sans font-bold tracking-tight text-brand-dark leading-tight"
              >
                Babli Shahnaz: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-rose-deep via-brand-rose to-brand-gold">
                  Defining Elegance
                </span> <br />
                & Beauty in Gaya Since 1999
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-brand-slate leading-relaxed font-light"
              >
                Experience world-class couture makeup, advanced hair design, and premium wellness facials. Masterminded by the most celebrated makeup artist family in Gaya, located in the prestigious Aziza Plaza close to Tanishq.
              </motion.p>
            </div>

            {/* Quick stats for proof */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 sm:gap-6 bg-white/50 backdrop-blur-sm p-4 sm:p-5 rounded-2xl border border-brand-rose-light border-solid max-w-xl mx-auto lg:mx-0"
            >
              <div className="text-center">
                <span className="block text-xl sm:text-2xl font-bold text-brand-dark font-sans">25+</span>
                <span className="text-[10px] sm:text-xs text-brand-slate uppercase tracking-wider">Years of Legacy</span>
              </div>
              <div className="text-center border-x border-brand-rose-light border-solid px-2">
                <div className="flex items-center justify-center gap-0.5 text-brand-gold">
                  <span className="text-xl sm:text-2xl font-bold text-brand-dark font-sans leading-none">4.9</span>
                  <Star className="w-4 h-4 fill-current text-brand-gold" />
                </div>
                <span className="text-[10px] sm:text-xs text-brand-slate uppercase tracking-wider">568+ Reviews</span>
              </div>
              <div className="text-center">
                <span className="block text-xl sm:text-2xl font-bold text-brand-dark font-sans">15K+</span>
                <span className="text-[10px] sm:text-xs text-brand-slate uppercase tracking-wider">Happy Brides</span>
              </div>
            </motion.div>

            {/* Call To Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                id="hero_book_transformation"
                onClick={onBookClick}
                className="group flex items-center justify-center gap-3 px-8 py-3.5 bg-brand-dark hover:bg-brand-rose text-white rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4 text-brand-rose group-hover:text-white transition-colors" />
                <span>Book Your Transformation</span>
              </button>

              <button
                onClick={() => {
                  const services = document.getElementById('services_section');
                  services?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white border border-brand-rose/30 hover:border-brand-rose text-brand-dark hover:text-brand-rose rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-300"
              >
                <span>Explore Care Menu</span>
              </button>
            </motion.div>

            {/* Address Badge */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center justify-center lg:justify-start gap-1.5 text-xs text-brand-slate"
            >
              <MapPin className="w-4 h-4 text-brand-rose shrink-0" />
              <span>Aziza Plaza, Swarajpuri Road, Near Tanishq showroom, Gaya, Bihar</span>
            </motion.div>
          </div>

          {/* Graphical Right pane with multiple styled layers */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative w-full max-w-sm sm:max-w-md mx-auto aspect-square sm:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              {/* Back luxury gold aura */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-brand-rose to-brand-gold opacity-10 rounded-3xl blur-xl -z-10"></div>
              
              {/* High-quality Unsplash image showing luxury bridal aesthetics */}
              <img
                src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800"
                alt="Elite Bridal Makeup Gaya"
                className="w-full h-full object-cover"
              />

              {/* Floating review card overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-brand-rose-light/50 flex items-center gap-3 shadow-lg">
                <div className="w-10 h-10 rounded-full bg-brand-rose-light flex items-center justify-center text-brand-rose-deep font-sans font-bold text-sm shrink-0">
                  SS
                </div>
                <div>
                  <div className="flex items-center gap-1 text-brand-gold">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-brand-dark font-medium italic">"Amazing before/after wedding glow. Gaya trusts Babli Shahnaz!"</p>
                  <p className="text-[10px] text-brand-slate">— Sweta Sinha, Verified Bride</p>
                </div>
              </div>

              {/* Float Badge 1999 */}
              <div className="absolute top-4 right-4 bg-brand-dark/80 backdrop-blur-sm text-brand-champagne px-3 py-1.5 rounded-full text-[10px] tracking-widest uppercase font-semibold border border-brand-gold/30">
                Est. 1999
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
