/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SERVICES } from '../data';
import { ServiceCategory, ServiceItem } from '../types';
import { Sparkles, Scissors, Heart, Calendar, Plus, Check, Trash2, Coins, Clock } from 'lucide-react';

interface ServiceShowcaseProps {
  onBookWithServices: (serviceIds: string[]) => void;
}

export default function ServiceShowcase({ onBookWithServices }: ServiceShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('makeup');
  
  // Bespoke package builder state
  const [selectedServices, setSelectedServices] = useState<ServiceItem[]>([]);

  const filteredServices = SERVICES.filter(service => service.category === activeCategory);

  const toggleService = (service: ServiceItem) => {
    if (selectedServices.some(s => s.id === service.id)) {
      setSelectedServices(selectedServices.filter(s => s.id !== service.id));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const removeService = (serviceId: string) => {
    setSelectedServices(selectedServices.filter(s => s.id !== serviceId));
  };

  const calculateTotal = () => {
    return selectedServices.reduce((acc, curr) => acc + curr.price, 0);
  };

  const handleBookPackage = () => {
    const ids = selectedServices.map(s => s.id);
    onBookWithServices(ids);
  };

  // Human-readable labels
  const getCategoryTitle = (cat: ServiceCategory) => {
    switch (cat) {
      case 'makeup': return 'Makeup Studio';
      case 'hair': return 'Advanced Hair & Nail Lab';
      case 'skin': return 'Skin & Wellness';
    }
  };

  return (
    <section id="services_section" className="bg-white py-20 lg:py-28 relative border-t border-brand-rose-light/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-brand-rose font-bold block">Exclusive Care Menu</span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-brand-dark tracking-tight">
            Premium Salon Services & Packages
          </h2>
          <p className="text-base text-brand-slate font-light leading-relaxed">
            Choose individual signature solutions or stack them to design your custom deluxe transformation package.
          </p>
          <div className="w-16 h-0.5 bg-brand-rose mx-auto"></div>
        </div>

        {/* Dual Layout: Left (Services selection), Right (Interactive Package Builder) */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Category tabs and list */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Category Tab Buttons */}
            <div className="grid grid-cols-3 gap-2 p-1.5 bg-brand-rose-light/40 rounded-2xl border border-brand-rose-light">
              <button
                onClick={() => setActiveCategory('makeup')}
                className={`py-3.5 px-2 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider flex flex-col sm:flex-row items-center justify-center gap-2 transition-all ${
                  activeCategory === 'makeup'
                    ? 'bg-brand-dark text-white shadow-md'
                    : 'text-brand-dark hover:bg-brand-rose-light hover:text-brand-rose-deep'
                }`}
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span className="text-center">Makeup Studio</span>
              </button>

              <button
                onClick={() => setActiveCategory('hair')}
                className={`py-3.5 px-2 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider flex flex-col sm:flex-row items-center justify-center gap-2 transition-all ${
                  activeCategory === 'hair'
                    ? 'bg-brand-dark text-white shadow-md'
                    : 'text-brand-dark hover:bg-brand-rose-light hover:text-brand-rose-deep'
                }`}
              >
                <Scissors className="w-4 h-4 shrink-0" />
                <span className="text-center">Hair & Nail Lab</span>
              </button>

              <button
                onClick={() => setActiveCategory('skin')}
                className={`py-3.5 px-2 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider flex flex-col sm:flex-row items-center justify-center gap-2 transition-all ${
                  activeCategory === 'skin'
                    ? 'bg-brand-dark text-white shadow-md'
                    : 'text-brand-dark hover:bg-brand-rose-light hover:text-brand-rose-deep'
                }`}
              >
                <Heart className="w-4 h-4 shrink-0" />
                <span className="text-center">Skin & Wellness</span>
              </button>
            </div>

            {/* List of services in active category */}
            <div className="grid gap-4">
              {filteredServices.map(service => {
                const isSelected = selectedServices.some(s => s.id === service.id);
                return (
                  <div
                    key={service.id}
                    className={`p-5 sm:p-6 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isSelected
                        ? 'border-brand-rose bg-brand-rose-light/20 shadow-sm'
                        : 'border-brand-rose-light hover:border-brand-rose/40 bg-white'
                    }`}
                  >
                    <div className="space-y-1.5 max-w-xl">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-bold text-base sm:text-lg text-brand-dark font-sans leading-tight">
                          {service.name}
                        </h4>
                        {service.popular && (
                          <span className="px-2 py-0.5 bg-brand-rose text-white text-[9px] font-bold tracking-widest uppercase rounded">
                            Popular
                          </span>
                        )}
                        {isSelected && (
                          <span className="px-2 py-0.5 bg-green-100 text-green-800 text-[9px] font-bold tracking-widest uppercase rounded flex items-center gap-1">
                            <Check className="w-2.5 h-2.5" /> Added
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-brand-slate font-light leading-relaxed">
                        {service.description}
                      </p>
                      <div className="flex gap-4 text-[11px] text-brand-slate">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-brand-rose" /> {service.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Coins className="w-3.5 h-3.5 text-brand-rose" /> Consultation Included
                        </span>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-baseline sm:items-end justify-between sm:justify-center gap-4 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-solid border-brand-rose-light/50">
                      <div>
                        <span className="text-xs text-brand-slate uppercase tracking-wider block font-medium">Price</span>
                        <span className="text-lg sm:text-xl font-bold text-brand-dark font-sans">
                          ₹{service.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                      
                      <button
                        onClick={() => toggleService(service)}
                        className={`text-xs px-4 py-2.5 rounded-full font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-brand-rose text-white hover:bg-brand-rose-deep'
                            : 'bg-brand-rose-light text-brand-rose-deep hover:bg-brand-rose hover:text-white'
                        }`}
                      >
                        {isSelected ? 'Remove' : '+ Add to Package'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Sticky Package Designer / Receipt estimate */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 bg-white rounded-3xl p-6 border-2 border-brand-rose-light/80 shadow-lg space-y-6">
            <div className="border-b border-brand-rose-light/50 pb-4">
              <h3 className="text-lg font-bold font-sans text-brand-dark flex items-center gap-2">
                <Coins className="w-5 h-5 text-brand-gold" />
                Bespoke Package Planner
              </h3>
              <p className="text-xs text-brand-slate mt-1 leading-relaxed">
                Click any service to plan your custom salon visit. Real-time estimate calculated below.
              </p>
            </div>

            {selectedServices.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-brand-rose-light flex items-center justify-center mx-auto text-brand-rose">
                  <Plus className="w-6 h-6" />
                </div>
                <p className="text-xs text-brand-slate font-medium max-w-[200px] mx-auto">
                  No services selected. Tap any '+ Add to Package' button left to construct custom session pricing.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* List of currently selected services */}
                <div className="max-h-[220px] overflow-y-auto space-y-2 pr-1">
                  {selectedServices.map(service => (
                    <div key={service.id} className="flex justify-between items-center gap-1.5 p-2 bg-brand-rose-light/20 rounded-lg border border-brand-rose-light">
                      <div className="text-xs truncate max-w-[160px] sm:max-w-none">
                        <span className="font-semibold block truncate leading-tight text-brand-dark">{service.name}</span>
                        <span className="text-[10px] text-brand-slate font-sans">{service.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-bold text-brand-dark font-sans">
                          ₹{service.price.toLocaleString('en-IN')}
                        </span>
                        <button
                          onClick={() => removeService(service.id)}
                          className="p-1 hover:text-red-500 text-brand-slate transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Sub-totals info */}
                <div className="border-t border-brand-rose-light/60 pt-4 space-y-2">
                  <div className="flex justify-between text-xs text-brand-slate">
                    <span>Selected Treatments</span>
                    <span>{selectedServices.length} Items</span>
                  </div>
                  <div className="flex justify-between text-xs text-brand-slate">
                    <span>Taxes & Consultations</span>
                    <span className="text-green-600 font-semibold">Included</span>
                  </div>
                  
                  {/* grand total */}
                  <div className="flex justify-between items-baseline pt-2 border-t border-brand-rose-light/40">
                    <span className="text-sm font-bold text-brand-dark">Grand Est.</span>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-brand-rose-deep font-sans">
                        ₹{calculateTotal().toLocaleString('en-IN')}
                      </span>
                      <p className="text-[9px] text-brand-slate">(Booking deposit not required)</p>
                    </div>
                  </div>
                </div>

                {/* Package Call-To-Action */}
                <button
                  id="book_handpicked_package"
                  onClick={handleBookPackage}
                  className="w-full py-3 bg-brand-dark text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-brand-rose transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Handpicked Care Package</span>
                </button>

                <p className="text-[10px] text-brand-slate text-center leading-normal">
                  *This selects these services directly inside our booking desk next where you can secure your perfect date.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
