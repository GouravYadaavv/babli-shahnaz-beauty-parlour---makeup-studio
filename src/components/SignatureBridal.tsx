/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, CheckCircle, Flame, Shield, ArrowRight } from 'lucide-react';

interface SignatureBridalProps {
  onBookClick: () => void;
}

export default function SignatureBridal({ onBookClick }: SignatureBridalProps) {
  const highlights = [
    {
      title: 'Flawless 18-Hour Hold',
      desc: 'Formulated with luxury sealants to survive intense sangeet choreography, humid weather, and joyous tears.',
    },
    {
      title: 'Zero Flashback Guarantee',
      desc: 'Expertly structured high-definition cosmetics designed explicitly for ultra-crisp studio flash photography.',
    },
    {
      title: 'Bespoke Dupatta Draping',
      desc: 'Traditional Royal, Gujarati, or South Indian elegant drape choices pinned with premium lightweight pins.',
    },
    {
      title: 'Luxury Lash Extensions',
      desc: 'Fine dimensional mink eyelashes hand-crafted to give you dreamy, fluttering eyes for perfect bridal portraits.',
    }
  ];

  return (
    <section id="signature_bridal" className="bg-brand-champagne py-20 lg:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-rose-light text-brand-rose-deep rounded-full text-[11px] uppercase tracking-wider font-bold">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span>The Art of Elegance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-bold text-brand-dark tracking-tight">
            Signature Bridal & Makeup Studio
          </h2>
          <p className="text-base text-brand-slate font-light leading-relaxed">
            Led by professional makeup designers with continuous legacy since 1999. We handle every detail, from clinical skin priming to modern aesthetic highlights.
          </p>
          <div className="w-24 h-0.5 bg-brand-rose mx-auto"></div>
        </div>

        {/* Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left panel - Image Showcase representing Professional Makeup Designer */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-white">
              <img
                src="https://images.unsplash.com/photo-1612601018236-ef3b3a0a225c?auto=format&fit=crop&q=80&w=800"
                alt="Professional Bride Airbrush Makeup Studio"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              
              {/* Overlay with brand proof */}
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className="inline-block px-2.5 py-1 bg-brand-rose text-white text-[10px] tracking-wider uppercase font-bold rounded">
                  HD & Airbrush Specialist
                </span>
                <p className="text-lg font-bold font-sans">Crafted for Royal Bihar Weddings</p>
                <p className="text-xs text-white/80">Only premium certified international make-up palettes used here.</p>
              </div>
            </div>

            {/* Decorative Gold frame overlay */}
            <div className="absolute -top-4 -left-4 w-48 h-48 border border-brand-gold/30 rounded-3xl -z-10"></div>
            <div className="absolute -bottom-4 -right-4 w-48 h-48 border border-brand-rose/30 rounded-3xl -z-10"></div>
          </div>

          {/* Right panel - Services highlight */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold font-sans text-brand-dark">
                Professional Makeup Artist Standard
              </h3>
              <p className="text-sm sm:text-base text-brand-slate font-light leading-normal">
                Gaya’s traditional events demand elegance and long-lasting beauty. Our packages are designed by senior specialists who map your facial symmetry, correct undertones, and select finishes that look natural to the naked eye while radiating luxury on camera.
              </p>
            </div>

            {/* Packages Highlight comparison */}
            <div className="grid sm:grid-cols-2 gap-6">
              
              {/* Pack 1 */}
              <div className="bg-white p-6 rounded-2xl border border-brand-rose-light shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-16 h-16 bg-brand-rose-light/40 rounded-bl-full flex items-center justify-center">
                  <span className="text-xs font-bold text-brand-rose-deep">HD</span>
                </div>
                <h4 className="font-bold text-lg text-brand-dark">Traditional HD Bridal</h4>
                <p className="text-xs text-brand-rose-deep font-bold mt-1">Starting from ₹18,000</p>
                <p className="text-xs text-brand-slate mt-2 leading-relaxed">
                  A high-definition fluid base paired with ultra-fine setting mists. Features detailed lip contouring, precision eyeshadow art, and professional lash extensions.
                </p>
                <ul className="text-[11px] text-brand-slate mt-4 space-y-1">
                  <li className="flex items-center gap-1.5 font-medium">✓ Mac & Bobbi Brown premium tier</li>
                  <li className="flex items-center gap-1.5 font-medium">✓ Standard bridal hairdo included</li>
                  <li className="flex items-center gap-1.5 font-medium">✓ Custom jewelry setting aid</li>
                </ul>
              </div>

              {/* Pack 2 */}
              <div className="bg-white p-6 rounded-2xl border border-brand-gold/40 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 right-0 bg-brand-gold text-brand-dark px-2.5 py-1 text-[9px] uppercase font-bold tracking-wider rounded-bl-lg">
                  Most Requested
                </div>
                <h4 className="font-bold text-lg text-brand-dark">Premium Airbrush Bridal</h4>
                <p className="text-xs text-brand-rose-deep font-bold mt-1">Starting from ₹25,000</p>
                <p className="text-xs text-brand-slate mt-2 leading-relaxed">
                  The epitome of modern luxury. Utilizes compressed air to layer micro-particles of silicone foundation for a certified smudge-proof, velvet-glow perfection.
                </p>
                <ul className="text-[11px] text-brand-slate mt-4 space-y-1">
                  <li className="flex items-center gap-1.5 font-medium">✨ TEMPTU Airbrush equipment</li>
                  <li className="flex items-center gap-1.5 font-medium">✨ Premium hair jewelry installation</li>
                  <li className="flex items-center gap-1.5 font-medium">✨ Body highlight & decolletage glow</li>
                </ul>
              </div>

            </div>

            {/* Signature Checklist */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-brand-rose-light/50">
              {highlights.map((h, i) => (
                <div key={i} className="flex gap-2.5">
                  <CheckCircle className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-brand-dark">{h.title}</h5>
                    <p className="text-[11px] text-brand-slate mt-0.5 leading-normal">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-4 flex justify-center sm:justify-start">
              <button
                id="signature_book_consultation"
                onClick={onBookClick}
                className="group flex items-center gap-2.5 text-xs text-brand-rose-deep font-bold uppercase tracking-wider hover:text-brand-dark transition-colors"
              >
                <span>Customize Your Bridal Package</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
