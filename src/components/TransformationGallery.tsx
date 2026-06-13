/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { TRANSFORMATIONS } from '../data';
import { Sparkles, ArrowLeft, ArrowRight, UserCheck } from 'lucide-react';

export default function TransformationGallery() {
  const [activeId, setActiveId] = useState(TRANSFORMATIONS[0].id);
  const activeTransform = TRANSFORMATIONS.find(t => t.id === activeId) || TRANSFORMATIONS[0];

  // Slider position state (0 to 100)
  const [sliderPosition, setSliderPosition] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleStart = () => {
    isDragging.current = true;
  };

  const handleEnd = () => {
    isDragging.current = false;
  };

  // Switch between looks and reset slider
  const handleSelectLook = (id: string) => {
    setActiveId(id);
    setSliderPosition(50);
  };

  return (
    <section id="gallery_section" className="bg-brand-rose-light/20 py-20 lg:py-28 relative border-t border-brand-rose-light/40">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-brand-rose font-bold block">Seeing Is Believing</span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-brand-dark tracking-tight">
            Gaya’s Bridal Makover Portfolio
          </h2>
          <p className="text-base text-brand-slate font-light leading-relaxed">
            Drag the gold center bar left and right to inspect the flawless coverage, immaculate hair draping, and sparkling radiance.
          </p>
          <div className="w-16 h-0.5 bg-brand-rose mx-auto"></div>
        </div>

        {/* Content Box */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Panel: Description and Selector */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="p-1.5 bg-brand-rose-light rounded text-[10px] text-brand-rose-deep font-bold uppercase tracking-widest">
                Portraits of Excellence
              </span>
              <h3 className="text-2xl font-bold font-sans text-brand-dark">
                {activeTransform.title}
              </h3>
              <p className="text-sm text-brand-slate font-light leading-relaxed">
                {activeTransform.description}
              </p>
              <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-brand-rose-light text-xs font-semibold text-brand-dark">
                <UserCheck className="w-4 h-4 text-brand-rose" />
                <span>Creative Director: {activeTransform.artist}</span>
              </div>
            </div>

            {/* Selection list */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-brand-dark uppercase tracking-wider">Select Makeover Style:</p>
              
              <div className="grid gap-3">
                {TRANSFORMATIONS.map(look => {
                  const isActive = look.id === activeId;
                  return (
                    <button
                      key={look.id}
                      onClick={() => handleSelectLook(look.id)}
                      className={`p-4 rounded-xl text-left border transition-all flex items-center justify-between gap-4 ${
                        isActive
                          ? 'border-brand-rose bg-white shadow-sm font-semibold'
                          : 'border-brand-rose-light hover:border-brand-rose/40 bg-white/60 text-brand-slate'
                      }`}
                    >
                      <div>
                        <span className="text-xs block font-bold text-brand-dark">{look.title}</span>
                        <span className="text-[10px] text-brand-slate font-normal">{look.clientName}</span>
                      </div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-brand-rose-deep' : 'text-brand-slate'}`}>
                        {isActive ? 'Showing' : 'View Look'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 bg-brand-dark text-brand-champagne rounded-2xl flex items-center gap-3">
              <div className="p-2 bg-brand-rose rounded-full text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <p className="text-xs leading-normal">
                Want a custom preview? We host premium offline makeup trials starting at minor rates, deductible upon wedding day booking.
              </p>
            </div>
          </div>

          {/* Right Panel: The Interactive Slider */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            <div 
              ref={containerRef}
              className="relative w-full max-w-lg aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white select-none cursor-ew-resize bg-brand-rose-light/20"
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onMouseDown={handleStart}
              onTouchStart={handleStart}
              onMouseUp={handleEnd}
              onMouseLeave={handleEnd}
              onTouchEnd={handleEnd}
            >
              {/* After image is the base */}
              <img
                src={activeTransform.afterUrl}
                alt="After Transformation"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              
              {/* Labels */}
              <div className="absolute bottom-4 right-4 bg-brand-dark/80 backdrop-blur-sm text-brand-gold text-[10px] tracking-widest uppercase py-1 px-2.5 rounded font-bold z-20">
                After (Signature Glow)
              </div>

              {/* Before image is on top, width controlled by slider percentage */}
              <div 
                className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
              >
                {/* The before image has a fixed width of the container to prevent squishing */}
                <div className="absolute inset-0 w-[500px] h-full sm:w-[500px]" style={{ width: containerRef.current?.getBoundingClientRect().width }}>
                  <img
                    src={activeTransform.beforeUrl}
                    alt="Before Transformation"
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="absolute bottom-4 left-4 bg-white/90 text-brand-dark text-[10px] tracking-widest uppercase py-1 px-2.5 rounded font-bold z-20">
                Before
              </div>

              {/* Dividing Bar handle */}
              <div 
                className="absolute inset-y-0 w-1 bg-brand-gold z-30 cursor-ew-resize"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -left-4 w-9 h-9 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center shadow-lg border-2 border-white">
                  <div className="flex gap-0.5">
                    <ArrowLeft className="w-2.5 h-2.5 shrink-0" />
                    <ArrowRight className="w-2.5 h-2.5 shrink-0" />
                  </div>
                </div>
              </div>

            </div>

            <p className="text-xs text-brand-slate hover:text-brand-rose transition-colors mt-4 text-center italic">
              *Interactive portfolio slider. Tap and slide across the picture to see coverage.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}
