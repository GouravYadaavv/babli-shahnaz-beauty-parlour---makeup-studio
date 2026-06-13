/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, MapPin, Sparkles, Menu, X, Calendar, Award } from 'lucide-react';

interface ThemeHeaderProps {
  onBookClick: () => void;
  onReviewsClick: () => void;
  onServicesClick: () => void;
  onGalleryClick: () => void;
}

export default function ThemeHeader({
  onBookClick,
  onReviewsClick,
  onServicesClick,
  onGalleryClick,
}: ThemeHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-brand-rose-light/50 transition-colors duration-300">
      {/* Top Banner indicating elite status */}
      <div className="bg-brand-rose text-brand-champagne py-1 text-center text-xs tracking-wider font-medium flex items-center justify-center gap-2">
        <Award className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
        <span>Gaya’s Premier Luxury Makeup Studio Since 1999 • Rated 4.9★ by 568+ Brides</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <div className="flex-shrink-0 flex flex-col justify-center cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="flex items-center gap-1.5">
              <span className="font-sans text-2xl font-bold tracking-tight text-brand-dark group-hover:text-brand-rose transition-colors duration-300">
                BABLI <span className="text-brand-rose font-medium">&</span> SHAHNAZ
              </span>
              <Sparkles className="w-5 h-5 text-brand-gold" />
            </div>
            <span className="text-[10px] tracking-widest uppercase text-brand-slate font-semibold -mt-1">
              Beauty Parlour & Makeup Studio
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 text-sm font-medium">
            <button
              onClick={() => { window.scrollTo({ top: 200, behavior: 'smooth' }); }}
              className="text-brand-dark hover:text-brand-rose transition-colors tracking-wide py-2"
            >
              The Legacy
            </button>
            <button
              onClick={onServicesClick}
              className="text-brand-dark hover:text-brand-rose transition-colors tracking-wide py-2"
            >
              Signature Services
            </button>
            <button
              onClick={onGalleryClick}
              className="text-brand-dark hover:text-brand-rose transition-colors tracking-wide py-2"
            >
              Transformations
            </button>
            <button
              onClick={onReviewsClick}
              className="text-brand-dark hover:text-brand-rose transition-colors tracking-wide py-2"
            >
              Reviews (568+)
            </button>
          </nav>

          {/* Location Badge & Primary Booking Button */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="https://maps.google.com/?q=Aziza+Plaza,Swarajpuri+Road,Gaya"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-brand-slate hover:text-brand-rose transition-colors"
            >
              <div className="p-1.5 bg-brand-rose-light rounded-full">
                <MapPin className="w-3.5 h-3.5 text-brand-rose" />
              </div>
              <div className="text-left leading-tight">
                <p className="font-semibold text-brand-dark">Aziza Plaza</p>
                <p className="text-[10px]">Near Tanishq, Gaya</p>
              </div>
            </a>

            <button
              id="header_book_now_btn"
              onClick={onBookClick}
              className="group flex items-center gap-2 px-5 py-2.5 bg-brand-dark text-white rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-brand-rose transition-all duration-300 shadow hover:shadow-lg hover:-translate-y-0.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Transformation</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={onBookClick}
              className="p-2.5 bg-brand-rose-light text-brand-rose-deep rounded-full hover:bg-brand-rose hover:text-white transition-colors"
              title="Book Online"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-brand-dark hover:text-brand-rose transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-brand-champagne/95 backdrop-blur-lg border-t border-brand-rose-light/70 absolute top-full left-0 w-full shadow-xl transition-all duration-300">
          <div className="px-4 pt-3 pb-6 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                const leg = document.getElementById('legacy_section');
                leg?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-brand-dark hover:bg-brand-rose-light text-sm font-medium transition-colors"
            >
              Our 25+ Year Legacy
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onServicesClick();
              }}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-brand-dark hover:bg-brand-rose-light text-sm font-medium transition-colors"
            >
              Signature Services
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onGalleryClick();
              }}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-brand-dark hover:bg-brand-rose-light text-sm font-medium transition-colors"
            >
              Transformation Gallery
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onReviewsClick();
              }}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-brand-dark hover:bg-brand-rose-light text-sm font-medium transition-colors"
            >
              Client Feedbacks (568+ Reviews)
            </button>

            {/* Location & Call within Mobile Drawer */}
            <div className="pt-4 border-t border-brand-rose-light/50 flex flex-col gap-3">
              <a
                href="https://maps.google.com/?q=Aziza+Plaza,Swarajpuri+Road,Gaya"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-xs text-brand-slate py-2"
              >
                <MapPin className="w-4 h-4 text-brand-rose" />
                <span>Aziza Plaza, near Tanishq, Swarajpuri Rd, Gaya, Bihar</span>
              </a>
              <a
                href="tel:+919999999999"
                className="flex items-center justify-center gap-2 px-4 py-3 bg-brand-rose-light text-brand-rose-deep rounded-xl text-xs uppercase tracking-wider font-semibold hover:bg-brand-rose hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Concierge</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-brand-dark text-white rounded-xl text-xs uppercase tracking-wider font-semibold transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Your Transformation</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
