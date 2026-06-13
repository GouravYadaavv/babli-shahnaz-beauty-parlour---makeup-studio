/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, MessageSquare, MapPin, Clock, Heart, Instagram, ChevronRight, Award } from 'lucide-react';

export default function EliteFooter() {
  const handleCall = () => {
    window.location.href = 'tel:+919934512345';
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello Babli Shahnaz Beauty Parlour & Makeup Studio! I would like to enquire about your Signature Bridal packages.");
    window.open(`https://wa.me/919934512345?text=${text}`, '_blank');
  };

  // Luxury Instagram Feed Mockup Assets
  const instagramMockups = [
    {
      img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=250',
      likes: '1.2k',
      comments: '44',
    },
    {
      img: 'https://images.unsplash.com/photo-1612601018236-ef3b3a0a225c?auto=format&fit=crop&q=80&w=250',
      likes: '840',
      comments: '18',
    },
    {
      img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=250',
      likes: '1.9k',
      comments: '102',
    },
    {
      img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=250',
      likes: '512',
      comments: '9',
    },
    {
      img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=250',
      likes: '2.4k',
      comments: '135',
    },
    {
      img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=250',
      likes: '1.5k',
      comments: '63',
    }
  ];

  return (
    <footer className="bg-brand-dark text-brand-champagne pt-16 pb-12 border-t border-brand-rose/20 relative z-10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Layout grids */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand details */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <span className="font-sans text-xl font-bold tracking-tight block">
                BABLI <span className="text-brand-rose">&</span> SHAHNAZ
              </span>
              <p className="text-[10px] tracking-widest uppercase font-semibold text-brand-rose">
                Gaya’s Sovereign Beauty Hub Since 1999
              </p>
            </div>

            <p className="text-xs text-brand-champagne/85 leading-relaxed font-light">
              We operate representing high-end clinical precision and traditional boutique values. Situated at Aziza Plaza next to Swarajpuri Tanishq showroom, our salon boasts secure spaces and dedicated vip suites catered for elite clientele in Bihar.
            </p>

            {/* Quick stats / Hour details */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs">
                <Clock className="w-4 h-4 text-brand-rose shrink-0" />
                <span>Open Everyday: 10:00 AM — 08:30 PM</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-brand-gold font-medium">
                <Award className="w-4 h-4 shrink-0" />
                <span>Bridal Emergency Priority Slot Access Available</span>
              </div>
            </div>
          </div>

          {/* Column 2: Direct Contact & Link Buttons */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-rose">
              Connect & Enquire
            </h4>

            {/* Location block */}
            <div className="flex gap-3 text-xs text-brand-champagne/85 font-light">
              <MapPin className="w-5 h-5 text-brand-rose shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Aziza Plaza (First Floor)</p>
                <p className="mt-1">Swarajpuri Road, near Tanishq showroom,</p>
                <p>Gaya, Bihar - 823001</p>
              </div>
            </div>

            {/* Calling CTA row */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleCall}
                className="flex-1 py-3 bg-brand-rose text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-brand-rose-deep transition-colors cursor-pointer shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Direct Call</span>
              </button>

              <button
                onClick={handleWhatsApp}
                className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </button>
            </div>

            <p className="text-[10px] text-brand-champagne/60 text-center sm:text-left leading-normal italic">
              *Tapping direct desk buttons routes your terminal session immediately to our Gaya reception cell.
            </p>
          </div>

          {/* Column 3: Instagram Feed Mockup Placeholder */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-widest text-brand-rose flex items-center gap-1.5">
                <Instagram className="w-4 h-4" />
                <span>Insta Feed Portfolio</span>
              </h4>
              <span className="text-[10px] text-brand-champagne/70">@BabliShahnazSaloon</span>
            </div>

            {/* Image Grid with rich hover effect */}
            <div className="grid grid-cols-3 gap-2">
              {instagramMockups.map((item, index) => (
                <div key={index} className="relative aspect-square rounded-lg overflow-hidden group border border-white/5 bg-white/5">
                  <img
                    src={item.img}
                    alt="Saloon showcase look"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-brand-dark/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 pointer-events-none text-[10px] text-white">
                    <div className="flex items-center gap-1">
                      <Heart className="w-3 h-3 text-brand-rose fill-current" />
                      <span>{item.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-3 h-3 text-white fill-current" />
                      <span>{item.comments}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-1 flex justify-end">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="text-[11px] text-brand-gold hover:text-white transition-colors flex items-center gap-1 font-semibold uppercase tracking-wider"
              >
                <span>Visit Instagram profile</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-brand-champagne/60 gap-4">
          <p>© 1999 — 2026 Babli Shahnaz Beauty Parlour & Makeup Studio, Gaya. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Charter</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Pre-styling Rules</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Locate near Tanishq</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
