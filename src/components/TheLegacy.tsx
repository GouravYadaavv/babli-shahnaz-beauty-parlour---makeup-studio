/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Award, MapPin, HeartHandshake, Sparkles } from 'lucide-react';

export default function TheLegacy() {
  return (
    <section id="legacy_section" className="bg-white py-20 lg:py-28 relative overflow-hidden border-y border-brand-rose-light/40">
      
      {/* Editorial aesthetic watermark */}
      <div className="absolute top-10 left-10 text-brand-rose-light/10 text-8xl font-sans font-bold select-none pointer-events-none hidden lg:block">
        ELEGANCE
      </div>
      <div className="absolute bottom-10 right-10 text-brand-rose-light/10 text-8xl font-sans font-bold select-none pointer-events-none hidden lg:block">
        SINCE 1999
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left panel: Story & Legacy */}
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-brand-rose font-bold block">A Quarter Century of Perfection</span>
              <h2 className="text-3xl sm:text-4xl font-sans font-bold text-brand-dark tracking-tight">
                Gaya’s Sovereign of Elegant Transformations
              </h2>
              <div className="w-16 h-1 bg-brand-rose rounded-full"></div>
            </div>

            <div className="space-y-6 text-brand-slate leading-relaxed font-light">
              <p>
                Established in September 1999, <strong>Babli Shahnaz Beauty Parlour & Makeup Studio</strong> grew from a bespoke personal styling room to the most trusted luxury sanctuary in Gaya. Our founding philosophy remains unchanged: to design custom makeup and advanced treatments that amplify each client's inherent royal beauty.
              </p>
              <p>
                For over 25 years, we have trained world-class professionals, pioneered elite skincare treatments, and curated breath-taking bridal transformations for thousands of satisfied women across Bihar. From traditional red-and-gold bridal couture to modern dewy reception styling, our name has become synonymous with elite care.
              </p>
            </div>

            {/* Core Values / Features */}
            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              <div className="flex gap-3">
                <div className="p-3 bg-brand-rose-light rounded-xl h-fit shrink-0">
                  <Award className="w-5 h-5 text-brand-rose-deep" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-brand-dark">Award-Winning Standard</h4>
                  <p className="text-xs text-brand-slate mt-1 leading-normal">Voted Gaya's absolute favorite makeup-studio with continuous 5.0 rating trends.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="p-3 bg-brand-rose-light rounded-xl h-fit shrink-0">
                  <MapPin className="w-5 h-5 text-brand-rose-deep" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-brand-dark">Aziza Plaza - Near Tanishq</h4>
                  <p className="text-xs text-brand-slate mt-1 leading-normal">Premium first-floor luxury oasis on Swarajpuri Road, sharing neighborhood prestige.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Grand visual focus on landmark prestige */}
          <div className="bg-brand-rose-light/40 rounded-3xl p-8 lg:p-12 border border-brand-rose-light relative">
            <div className="absolute top-4 left-4 p-2 bg-white rounded-xl shadow-sm border border-brand-rose-light flex items-center gap-1.5 z-10">
              <Sparkles className="w-4 h-4 text-brand-gold animate-spin-slow" />
              <span className="text-[10px] tracking-wider font-bold text-brand-dark uppercase">High-End Ambiance</span>
            </div>

            <div className="space-y-8 relative">
              {/* Landmark Callout */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-rose-light/60 space-y-3">
                <div className="text-xs font-bold text-brand-rose-deep uppercase tracking-widest flex items-center gap-2">
                  <span className="inline-block w-2- h-2 bg-brand-gold rounded-full"></span>
                  Our Prime Location
                </div>
                <h3 className="text-xl font-bold font-sans text-brand-dark leading-tight">
                  Aziza Plaza: Near Tanishq Jewellers, Swarajpuri Road
                </h3>
                <p className="text-xs text-brand-slate leading-relaxed">
                  We are conveniently situated in Gaya's absolute golden hub. Safe parking, strict hygiene protocols, sterile clinical tool standards, and custom VIP bridal rooms await you.
                </p>
                <div className="pt-2 flex items-center gap-4 text-[11px] text-brand-rose-deep font-semibold">
                  <span className="flex items-center gap-1">✓ Private Bridal Suites</span>
                  <span className="flex items-center gap-1">✓ Fully Air Conditioned</span>
                </div>
              </div>

              {/* Graphic stats card */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-brand-dark text-white p-5 rounded-2xl space-y-1">
                  <span className="block text-3xl font-bold text-brand-rose font-sans">270+</span>
                  <span className="block text-xs uppercase tracking-wider font-semibold text-brand-champagne/75">Bridal Season Orders</span>
                </div>
                <div className="bg-white p-5 rounded-2xl space-y-1 border border-brand-rose-light">
                  <span className="block text-3xl font-bold text-brand-rose-deep font-sans">100%</span>
                  <span className="block text-xs uppercase tracking-wider font-semibold text-brand-slate">Quality Satisfaction</span>
                </div>
              </div>

              {/* Quality Guarantee statement */}
              <div className="flex items-start gap-3.5 bg-white/60 p-4 rounded-xl border border-dashed border-brand-rose/40">
                <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <p className="text-xs text-brand-dark leading-normal">
                  "We believe luxury lies in details. We use exclusively world-class skin and hair formulas matching global standard salons." 
                  <span className="block mt-1.5 text-[10px] font-bold text-brand-slate uppercase">— Babli Shahnaz, Founder</span>
                </p>
              </div>
            </div>
            
          </div>

        </div>
      </div>
    </section>
  );
}
