/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SERVICES } from '../data';
import { ServiceCategory, ConsultationResponse } from '../types';
import { Calendar, Clock, Smile, User, Phone, CheckCircle, ClipboardList, Info, Ticket, Eye, Trash2 } from 'lucide-react';

interface BookingWizardProps {
  preselectedServiceIds: string[];
  onClearPreselections: () => void;
}

export default function BookingWizard({ preselectedServiceIds, onClearPreselections }: BookingWizardProps) {
  // Booking Form State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('11:00 AM - 01:00 PM');
  const [category, setCategory] = useState<ServiceCategory>('makeup');
  const [chosenServiceIds, setChosenServiceIds] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  // Appt lists from local state
  const [savedAppointments, setSavedAppointments] = useState<ConsultationResponse[]>([]);
  const [successReceipt, setSuccessReceipt] = useState<ConsultationResponse | null>(null);
  const [activeTab, setActiveTab] = useState<'form' | 'history'>('form');

  // Load appointment history
  useEffect(() => {
    const saved = localStorage.getItem('babli_appointments');
    if (saved) {
      try {
        setSavedAppointments(JSON.parse(saved) as ConsultationResponse[]);
      } catch (e) {
        setSavedAppointments([]);
      }
    }
  }, []);

  // Sync preselectedServiceIds when props change
  useEffect(() => {
    if (preselectedServiceIds.length > 0) {
      // Find category of first preselected service to update form fields
      const firstService = SERVICES.find(s => s.id === preselectedServiceIds[0]);
      if (firstService) {
        setCategory(firstService.category);
      }
      setChosenServiceIds(preselectedServiceIds);
      // scroll to section
      const wizard = document.getElementById('booking_section');
      if (wizard) {
        wizard.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [preselectedServiceIds]);

  const activeServicesList = SERVICES.filter(s => s.category === category);

  const handleToggleServiceId = (id: string) => {
    if (chosenServiceIds.includes(id)) {
      setChosenServiceIds(chosenServiceIds.filter(item => item !== id));
    } else {
      setChosenServiceIds([...chosenServiceIds, id]);
    }
  };

  const calculateTotalPrice = () => {
    return SERVICES
      .filter(s => chosenServiceIds.includes(s.id))
      .reduce((acc, curr) => acc + curr.price, 0);
  };

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !preferredDate || chosenServiceIds.length === 0) {
      alert('Please select at least one luxury service and fill in your contact information.');
      return;
    }

    const newAppt: ConsultationResponse = {
      id: `BST-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName,
      customerPhone,
      preferredDate,
      preferredTimeSlot: preferredSlot,
      category,
      selectedServices: SERVICES.filter(s => chosenServiceIds.includes(s.id)).map(s => s.name),
      totalPriceEstimate: calculateTotalPrice(),
      notes,
      timestamp: new Date().toLocaleDateString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [newAppt, ...savedAppointments];
    localStorage.setItem('babli_appointments', JSON.stringify(updated));
    setSavedAppointments(updated);
    setSuccessReceipt(newAppt);

    // reset fields
    setCustomerName('');
    setCustomerPhone('');
    setNotes('');
    setChosenServiceIds([]);
    onClearPreselections();
  };

  const deleteAppointment = (id: string) => {
    const filtered = savedAppointments.filter(appt => appt.id !== id);
    localStorage.setItem('babli_appointments', JSON.stringify(filtered));
    setSavedAppointments(filtered);
    if (successReceipt?.id === id) {
      setSuccessReceipt(null);
    }
  };

  const timeSlots = [
    '09:00 AM - 11:00 AM (Early Glow)',
    '11:00 AM - 01:00 PM (Premium Midday)',
    '01:00 PM - 03:00 PM (Bridal Prep Hub)',
    '03:00 PM - 05:00 PM (Evening Sunset Slates)',
    '05:00 PM - 07:00 PM (High Tea Glow)'
  ];

  return (
    <section id="booking_section" className="bg-brand-champagne py-20 lg:py-28 relative border-t border-brand-rose-light/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Toggle header between Booking Wizard and History */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-4">
          <div className="text-center sm:text-left space-y-1">
            <span className="text-xs uppercase tracking-widest text-brand-rose font-bold block">Reserve Your Transformation</span>
            <h2 className="text-3xl font-sans font-bold text-brand-dark tracking-tight">
              VIP Glamour Salon Booking Concierge
            </h2>
          </div>

          <div className="flex bg-white p-1 rounded-full border border-brand-rose-light">
            <button
              onClick={() => setActiveTab('form')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'form' 
                  ? 'bg-brand-dark text-white' 
                  : 'text-brand-dark hover:bg-brand-rose-light'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>New Appointment</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase transition-all flex items-center gap-1.5 relative cursor-pointer ${
                activeTab === 'history' 
                  ? 'bg-brand-dark text-white' 
                  : 'text-brand-dark hover:bg-brand-rose-light'
              }`}
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>My Passes</span>
              {savedAppointments.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-brand-rose text-white text-[10px] rounded-full font-bold">
                  {savedAppointments.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {activeTab === 'form' ? (
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Form Column */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-brand-rose-light/60 shadow-lg space-y-6">
              
              <div className="flex gap-2 p-3 bg-brand-champagne rounded-xl text-xs text-brand-rose-deep border border-dashed border-brand-rose/40">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <p>
                  Fill out your desired date and local details. Our concierge will contact you on WhatsApp/Call immediately to coordinate outfit accents.
                </p>
              </div>

              <form onSubmit={handleCreateAppointment} className="space-y-6">
                
                {/* 1. Contact details */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-brand-dark font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-brand-rose" /> Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                      placeholder="e.g. Rashmi Sharma"
                      className="w-full p-3 font-sans text-xs rounded-xl border border-brand-rose-light focus:outline-none focus:ring-1 focus:ring-brand-rose"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-brand-dark font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-brand-rose" /> Phone (WhatsApp preferred)
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={e => setCustomerPhone(e.target.value)}
                      placeholder="e.g. +91 99345 XXXXX"
                      className="w-full p-3 font-sans text-xs rounded-xl border border-brand-rose-light focus:outline-none focus:ring-1 focus:ring-brand-rose"
                    />
                  </div>
                </div>

                {/* 2. Timing Selection */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-brand-dark font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-brand-rose" /> Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={e => setPreferredDate(e.target.value)}
                      className="w-full p-3 font-sans text-xs rounded-xl border border-brand-rose-light focus:outline-none focus:ring-1 focus:ring-brand-rose"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-brand-dark font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-brand-rose" /> Preferred Slot
                    </label>
                    <select
                      value={preferredSlot}
                      onChange={e => setPreferredSlot(e.target.value)}
                      className="w-full p-3 font-sans text-xs rounded-xl border border-brand-rose-light focus:outline-none"
                    >
                      {timeSlots.map((slot, index) => (
                        <option key={index} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 3. Category selector */}
                <div>
                  <label className="block text-xs text-brand-dark font-bold uppercase tracking-wider mb-2">
                    Step 1: Focus Category
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['makeup', 'hair', 'skin'] as ServiceCategory[]).map(cat => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setCategory(cat);
                          setChosenServiceIds([]); // reset chosen to prevent mismatch
                        }}
                        className={`py-2 px-1 rounded-lg text-xs font-semibold tracking-wider uppercase border text-center transition-all ${
                          category === cat
                            ? 'bg-brand-rose-light text-brand-rose-deep border-brand-rose'
                            : 'bg-white text-brand-slate border-brand-rose-light'
                        }`}
                      >
                        {cat === 'makeup' ? 'Makeup' : cat === 'hair' ? 'Hair & Nails' : 'Skincare'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Service Multi-Selection check cards */}
                <div>
                  <label className="block text-xs text-brand-dark font-bold uppercase tracking-wider mb-3 flex items-center justify-between">
                    <span>Step 2: Select Services ({chosenServiceIds.length} Added)</span>
                    <span className="text-[10px] text-brand-rose font-semibold lowercase">Select all matching treatments</span>
                  </label>

                  <div className="grid sm:grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1">
                    {activeServicesList.map(ser => {
                      const isSelected = chosenServiceIds.includes(ser.id);
                      return (
                        <button
                          key={ser.id}
                          type="button"
                          onClick={() => handleToggleServiceId(ser.id)}
                          className={`p-3 rounded-xl border transition-all text-left flex items-start gap-3 ${
                            isSelected
                              ? 'bg-brand-rose-light/20 border-brand-rose'
                              : 'bg-white border-brand-rose-light/50 hover:border-brand-rose-light'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            readOnly
                            className="mt-0.5 rounded border-brand-rose-light text-brand-rose focus:ring-brand-rose shrink-0"
                          />
                          <div className="text-xs truncate">
                            <span className="font-bold text-brand-dark block truncate">{ser.name}</span>
                            <span className="text-[10px] text-brand-slate">₹{ser.price.toLocaleString('en-IN')}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. Custom requests */}
                <div>
                  <label className="block text-xs text-brand-dark font-bold uppercase tracking-wider mb-2">
                    Pre-styling Notes or Requests
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="Mention skin goals, outfit color highlights, and if you want Babli Shahnaz personally..."
                    className="w-full p-3 font-sans text-xs rounded-xl border border-brand-rose-light focus:outline-none focus:ring-1 focus:ring-brand-rose"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-brand-dark text-white rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-brand-rose transition-colors active:scale-[0.99] shadow"
                >
                  Confirm Transformation Booking
                </button>

              </form>
            </div>

            {/* Quick Live Bill / Success Receipt column */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* If newly created booking is shown */}
              {successReceipt ? (
                <div className="bg-white p-6 rounded-3xl border-2 border-brand-rose shadow-xl space-y-6 relative overflow-hidden animate-fade-in-up">
                  {/* Decorative ribbon */}
                  <div className="absolute top-0 right-0 bg-brand-gold text-brand-dark font-bold text-[9px] tracking-widest uppercase py-1 px-4 rounded-bl-lg">
                    Approved
                  </div>

                  <div className="text-center border-b border-brand-rose-light/50 pb-4 space-y-1">
                    <div className="w-12 h-12 bg-brand-rose-light rounded-full flex items-center justify-center mx-auto text-brand-rose-deep mb-2">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold font-sans text-brand-dark uppercase">Transformation Pass</h3>
                    <p className="text-[10px] text-brand-slate uppercase tracking-wider">Babli Shahnaz Salon Booking</p>
                  </div>

                  <div className="space-y-3.5 text-xs">
                    <div className="flex justify-between border-b border-brand-champagne pb-1">
                      <span className="text-brand-slate">Receipt ID</span>
                      <span className="font-bold text-brand-dark">{successReceipt.id}</span>
                    </div>
                    <div className="flex justify-between border-b border-brand-champagne pb-1">
                      <span className="text-brand-slate">Client</span>
                      <span className="font-bold text-brand-dark">{successReceipt.customerName}</span>
                    </div>
                    <div className="flex justify-between border-b border-brand-champagne pb-1">
                      <span className="text-brand-slate">Phone Contact</span>
                      <span className="font-bold text-brand-dark">{successReceipt.customerPhone}</span>
                    </div>
                    <div className="flex justify-between border-b border-brand-champagne pb-1">
                      <span className="text-brand-slate">Date Requested</span>
                      <span className="font-bold text-brand-dark">{successReceipt.preferredDate}</span>
                    </div>
                    <div className="flex justify-between border-b border-brand-champagne pb-1">
                      <span className="text-brand-slate">Preferred Slot</span>
                      <span className="font-bold text-brand-dark truncate max-w-[200px]">{successReceipt.preferredTimeSlot}</span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-brand-slate block">Treatments selected:</span>
                      <div className="bg-brand-rose-light/20 p-2.5 rounded-lg border border-brand-rose-light space-y-1">
                        {successReceipt.selectedServices.map((name, i) => (
                          <div key={i} className="flex justify-between text-[11px] text-brand-dark">
                            <span>• {name}</span>
                            <span className="text-brand-rose-deep">Active</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {successReceipt.notes && (
                      <div className="space-y-1">
                        <span className="text-brand-slate block">Notes:</span>
                        <p className="text-[11px] text-brand-dark bg-brand-champagne p-2 rounded italic font-light">
                          "{successReceipt.notes}"
                        </p>
                      </div>
                    )}

                    <div className="flex justify-between items-baseline pt-4 border-t border-brand-rose-light/50">
                      <span className="text-sm font-bold text-brand-dark">Grand Est.</span>
                      <span className="text-xl font-bold text-brand-rose-deep font-sans">
                        ₹{successReceipt.totalPriceEstimate.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 flex gap-4">
                    <button
                      onClick={() => {
                        window.print();
                      }}
                      className="flex-1 py-2 bg-brand-rose-light text-brand-rose-deep rounded-xl text-[11px] font-bold uppercase tracking-wider text-center"
                    >
                      Print Receipt
                    </button>
                    <button
                      onClick={() => setSuccessReceipt(null)}
                      className="flex-1 py-2 border border-brand-rose-light text-brand-slate rounded-xl text-[11px] font-bold uppercase tracking-wider text-center"
                    >
                      Close Receipt
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-brand-rose-light/35 p-6 rounded-3xl border border-brand-rose-light/50 space-y-6">
                  <h3 className="text-base font-bold font-sans text-brand-dark flex items-center gap-2">
                    <Smile className="w-5 h-5 text-brand-rose" />
                    Our Booking Guidelines
                  </h3>

                  <ul className="space-y-4 text-xs text-brand-slate leading-relaxed">
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-brand-rose text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">1</span>
                      <p>
                        <strong>No Pre-Payment:</strong> Complete payment is only generated during styling sessions at our Gaya saloon desk.
                      </p>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-brand-rose text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">2</span>
                      <p>
                        <strong>Free Trial Adjustments:</strong> Bridal packages include free virtual pre-consultation mapping with Babli or senior stylists.
                      </p>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-brand-rose text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">3</span>
                      <p>
                        <strong>Rescheduling Policy:</strong> Free rescheduling is supported via direct Call or WhatsApp up to 24 hours prior to slot.
                      </p>
                    </li>
                  </ul>

                  <div className="pt-2">
                    <img 
                      src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=400"
                      alt="Premium Salon Interior"
                      className="w-full h-32 object-cover rounded-2xl shadow border border-white"
                    />
                  </div>
                </div>
              )}
            </div>

          </div>
        ) : (
          /* Client Passes History */
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-brand-rose-light shadow-lg">
            {savedAppointments.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <div className="w-16 h-16 bg-brand-champagne rounded-full flex items-center justify-center mx-auto text-brand-rose">
                  <Ticket className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold font-sans text-brand-dark">No Active booking passes found</h3>
                  <p className="text-xs text-brand-slate font-light max-w-sm mx-auto">
                    Any digital passes you book in this session are tracked and saved in this offline terminal browser cache.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('form')}
                  className="px-6 py-2.5 bg-brand-dark hover:bg-brand-rose text-white rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  Create New Reservation Pass
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-brand-rose-light pb-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-brand-slate">Active Passes ({savedAppointments.length})</h3>
                  <button
                    onClick={() => {
                      if (confirm('Verify: Would you like to clear your active local reservation passes?')) {
                        localStorage.removeItem('babli_appointments');
                        setSavedAppointments([]);
                      }
                    }}
                    className="text-xs text-red-500 font-semibold hover:underline"
                  >
                    Clear history
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedAppointments.map(appt => (
                    <div key={appt.id} className="p-5 bg-brand-champagne/45 rounded-2xl border border-brand-rose-light relative flex flex-col justify-between">
                      <div className="space-y-3.5">
                        <div className="flex justify-between items-center border-b border-brand-rose-light/40 pb-2">
                          <span className="font-bold text-xs bg-brand-rose-light text-brand-rose-deep px-2.5 py-0.5 rounded uppercase">{appt.id}</span>
                          <span className="text-[10px] text-brand-slate">{appt.timestamp}</span>
                        </div>

                        <div className="text-xs space-y-1.5 text-brand-dark">
                          <p><strong>Client name:</strong> {appt.customerName}</p>
                          <p><strong>Contact phone:</strong> {appt.customerPhone}</p>
                          <p><strong>Date slot:</strong> {appt.preferredDate} ({appt.preferredTimeSlot.split(' ')[0]})</p>
                          <div>
                            <span className="text-brand-slate text-[10px] uppercase font-bold block mb-1">Services secured:</span>
                            <div className="flex flex-wrap gap-1">
                              {appt.selectedServices.map((name, i) => (
                                <span key={i} className="bg-white px-2 py-0.5 border border-brand-rose-light rounded text-[9px] text-brand-dark truncate max-w-[160px]" title={name}>
                                  {name}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 mt-4 border-t border-brand-rose-light/40 flex justify-between items-center bg-transparent">
                        <span className="text-sm font-bold text-brand-rose-deep font-sans">₹{appt.totalPriceEstimate.toLocaleString('en-IN')}</span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSuccessReceipt(appt)}
                            className="p-1.5 bg-white text-brand-slate hover:text-brand-rose hover:bg-brand-rose-light rounded border border-brand-rose-light inline-flex items-center"
                            title="Inspect ticket details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteAppointment(appt.id)}
                            className="p-1.5 bg-white text-brand-slate hover:text-red-500 hover:bg-red-50 rounded border border-brand-rose-light inline-flex items-center"
                            title="Cancel Appointment pass"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
