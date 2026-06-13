/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, Review, Transformation } from './types';

export const SERVICES: ServiceItem[] = [
  // Makeup Studio
  {
    id: 'm-hd-bridal',
    name: 'Royal HD Bridal Makeover',
    price: 18000,
    duration: '3 hours',
    category: 'makeup',
    description: 'Flawless camera-ready Indian traditional high-definition makeup with premium draping, hair-styling, and luxury lash work.',
    popular: true,
  },
  {
    id: 'm-airbrush',
    name: 'Elite Airbrush Bridal Makeover',
    price: 25000,
    duration: '3.5 hours',
    category: 'makeup',
    description: 'State-of-the-art silicon airbrush technique for premium longevity, sweat resistance, and a feather-light skin-like porcelain finish.',
    popular: true,
  },
  {
    id: 'm-guest-party',
    name: 'Celebration & Party Makeup',
    price: 65000,
    duration: '1.5 hours',
    category: 'makeup',
    description: 'Elegant makeup custom-tailored for wedding guests, sangeet, or corporate celebrations including standard hairdo and simple draping. (Value Pricing for Groups Available)',
  },
  {
    id: 'm-engagement',
    name: 'Sagai (Engagement) & Roka Glam',
    price: 12000,
    duration: '2 hours',
    category: 'makeup',
    description: 'Soft glowing, semi-dewy romantic makeup emphasizing features without overpowering, suited for cozy engagement lighting.',
  },

  // Advanced Hair & Nail Lab
  {
    id: 'h-smoothing',
    name: 'Keratin & Botox Infusion Therapy',
    price: 6500,
    duration: '3 hours',
    category: 'hair',
    description: 'Anti-frizz luxury amino treatment targeting porous cuticles for high gloss, intense hydration, and silky flow.',
    popular: true,
  },
  {
    id: 'h-styling',
    name: 'Bridal Couture Hair Styling',
    price: 2500,
    duration: '1 hour',
    category: 'hair',
    description: 'Avant-garde bun styles, traditional braids decorated with flowers (gajras), or glamorous Hollywood wave creations.',
  },
  {
    id: 'h-nails-full',
    name: 'Premium Gel & Acrylic Nail Extensions',
    price: 2200,
    duration: '1.5 hours',
    category: 'hair',
    description: 'Elegantly sculpted crystal tips with custom gel overlay, chrome-plated details, or personalized hand-painted bridal nail art.',
  },
  {
    id: 'h-balayage',
    name: 'Parisian Balayage & French Gloss',
    price: 7500,
    duration: '2.5 hours',
    category: 'hair',
    description: 'Free-hand high-end custom handpainted highlights sealed with acid-balanced nourishing gold glaze for ultimate shine.',
  },

  // Skin & Wellness
  {
    id: 's-anti-acne',
    name: 'Clinical Anti-Acne & Refining Facial',
    price: 3500,
    duration: '1.5 hours',
    category: 'skin',
    description: 'Double extraction luxury facial boosted with salicylic acid peeling and soothing blue LED therapy to control oils and heal skin.',
  },
  {
    id: 's-gold',
    name: '24K Aurum Luxury Glow Facial',
    price: 5500,
    duration: '1.5 hours',
    category: 'skin',
    description: 'The ultimate prep for brides. Pure 24-karat gold dust massage and premium botanical collagen masks to revive dull, stressed skin.',
    popular: true,
  },
  {
    id: 's-hydra',
    name: 'Dermal Hydra-Facial & Skin Infusion',
    price: 4500,
    duration: '1.25 hours',
    category: 'skin',
    description: 'Multi-stage vortex deep exfoliation, instant vacuum blackhead extraction, and nourishing serum jet-peeling for crystal clear glass skin.',
  },
  {
    id: 's-detox',
    name: 'Oxygenate Marine Skin Detoxing',
    price: 2800,
    duration: '1 hour',
    category: 'skin',
    description: 'Premium red-algae wrap and carbon dioxide bubbling foam technique to flush lifestyle toxins and brighten environmental fatigue.',
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    authorName: 'Priyamvada Singh',
    rating: 5,
    date: '2026-05-24',
    text: 'Amazing experience! I booked Babli Shahnaz for my Bridal Makeup (their HD Bridal package) and it was absolute perfection! Everyone in Gaya was complementing my look. They made me feel so calm and handled my hair draping flawlessly. Truly Gaya’s finest bridal parlor for more than 25 years!',
    tag: 'Bridal Makeup',
    isVerified: true,
  },
  {
    id: 'rev-2',
    authorName: 'Anjali Gupta',
    rating: 5,
    date: '2026-06-02',
    text: 'Excellent work by the hair team. Got my Balayage and a special Keratin hair treatment. The results are amazing, hair feels super soft and shiny! Satisfied with the cleanliness, the luxury pink ambiance, and the prime location near Tanishq.',
    tag: 'Hair & Nail Lab',
    isVerified: true,
  },
  {
    id: 'rev-3',
    authorName: 'Suman Shaurya',
    rating: 5,
    date: '2026-06-10',
    text: 'If you want advanced skincare, do not go anywhere else in Gaya. Their Hydra-Facial did absolute wonders for my acne-prone skin. Very professional crew, premium high-end equipment, and absolutely worth every rupee. Super satisfied!',
    tag: 'Skin & Wellness',
    isVerified: true,
  },
  {
    id: 'rev-4',
    authorName: 'Megha Sen',
    rating: 5,
    date: '2026-05-18',
    text: 'The best makeup artist family in Bihar! They did airbrush makeup for my sister and engagement glam for me. Absolutely amazed by their hand coordination and quick styling. Clean, beautiful, gold and pink decorations. 10/10 recommend!',
    tag: 'Bridal Makeup',
    isVerified: true,
  }
];

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: 'trans-1',
    title: 'Bridal Royal Rose Transformation',
    clientName: 'Sanjana (Royal Gaya Bride)',
    description: 'Transitioned from a tired skin base to a mesmerizing Rose Gold Traditional Bridal look using HD Micro-pigmentation and a custom rose bouquet bun.',
    beforeUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600',
    afterUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600',
    artist: 'Babli Shahnaz (Senior Artist)'
  },
  {
    id: 'trans-2',
    title: 'Modern Reception Airbrush Look',
    clientName: 'Ritika (Modern Glam Bride)',
    description: 'An elegant subtle smoky eye, contoured jawline, and modern beach-wave crown styling for a high-society luxury reception ceremony.',
    beforeUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=600',
    afterUrl: 'https://images.unsplash.com/photo-1612601018236-ef3b3a0a225c?auto=format&fit=crop&q=80&w=600',
    artist: 'Shahnaz Salon Expert'
  }
];
