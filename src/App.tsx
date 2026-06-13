/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import ThemeHeader from './components/ThemeHeader';
import LegacyHero from './components/LegacyHero';
import TheLegacy from './components/TheLegacy';
import SignatureBridal from './components/SignatureBridal';
import ServiceShowcase from './components/ServiceShowcase';
import TransformationGallery from './components/TransformationGallery';
import ReviewsHub from './components/ReviewsHub';
import BookingWizard from './components/BookingWizard';
import EliteFooter from './components/EliteFooter';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, ArrowUp, Sparkles } from 'lucide-react';

export default function App() {
  const [preselectedServiceIds, setPreselectedServiceIds] = useState<string[]>([]);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll for back-to-top button
  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookWithServices = (serviceIds: string[]) => {
    setPreselectedServiceIds(serviceIds);
    // Smooth scroll is triggered in the Booking wizard subcomponent, but we ensure it scrolls here too
    handleScrollToSection('booking_section');
  };

  const handleClearPreselections = () => {
    setPreselectedServiceIds([]);
  };

  return (
    <div className="min-h-screen bg-brand-champagne text-brand-dark flex flex-col font-sans relative antialiased selection:bg-brand-rose-light selection:text-brand-rose-deep">
      
      {/* Dynamic Header */}
      <ThemeHeader
        onBookClick={() => handleScrollToSection('booking_section')}
        onServicesClick={() => handleScrollToSection('services_section')}
        onGalleryClick={() => handleScrollToSection('gallery_section')}
        onReviewsClick={() => handleScrollToSection('reviews_section')}
      />

      {/* Main Sections */}
      <main className="flex-grow">
        
        {/* Hero Banner Section */}
        <LegacyHero onBookClick={() => handleScrollToSection('booking_section')} />

        {/* 25+ Years Legacy Section */}
        <TheLegacy />

        {/* Signature Bridal & Luxury Makeup Studio Section */}
        <SignatureBridal onBookClick={() => handleScrollToSection('booking_section')} />

        {/* Categorized Service Showcase & Interactive Package Planner */}
        <ServiceShowcase onBookWithServices={handleBookWithServices} />

        {/* Real-time Before/After Transformation Slider */}
        <TransformationGallery />

        {/* Social Proof & Stars Reviews Dashboard */}
        <ReviewsHub />

        {/* Booking Wizard Concierge & Printable Pass Ticket */}
        <BookingWizard
          preselectedServiceIds={preselectedServiceIds}
          onClearPreselections={handleClearPreselections}
        />

      </main>

      {/* Luxury Footer with Contact & Instagram Portfolio */}
      <EliteFooter />

      {/* Floating Action Bars */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Scroll To Top button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-3 bg-white hover:bg-brand-rose-light text-brand-rose hover:text-brand-rose-deep rounded-full shadow-lg border border-brand-rose-light transition-all cursor-pointer flex items-center justify-center"
              title="Return to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Easy Hotline Booking WhatsApp button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            const txt = encodeURIComponent("Hi Babli Shahnaz team, I am on your landing page and would love to lock in an appointment.");
            window.open(`https://wa.me/919934512345?text=${txt}`, '_blank');
          }}
          className="p-3.5 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl transition-colors cursor-pointer flex items-center justify-center"
          title="Direct WhatsApp Reservation hotline"
        >
          <MessageSquare className="w-5.5 h-5.5 stroke-[2.5]" />
        </motion.button>
      </div>

    </div>
  );
}
