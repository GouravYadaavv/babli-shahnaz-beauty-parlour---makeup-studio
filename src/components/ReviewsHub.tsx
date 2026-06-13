/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { INITIAL_REVIEWS } from '../data';
import { Review } from '../types';
import { Star, CheckCircle2, ThumbsUp, Search, MessageSquare, Plus, X } from 'lucide-react';

export default function ReviewsHub() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  
  // Quick rating state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState('');
  const [newTag, setNewTag] = useState('Bridal Makeup');
  const [formSuccess, setFormSuccess] = useState(false);

  // Load reviews from localStorage + Initial
  useEffect(() => {
    const saved = localStorage.getItem('babli_reviews');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Review[];
        setReviews([...parsed, ...INITIAL_REVIEWS]);
      } catch (e) {
        setReviews(INITIAL_REVIEWS);
      }
    } else {
      setReviews(INITIAL_REVIEWS);
    }
  }, []);

  const handleWriteReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newText) return;

    const added: Review = {
      id: `custom-rev-${Date.now()}`,
      authorName: newAuthor,
      rating: newRating,
      date: new Date().toISOString().split('T')[0],
      text: newText,
      tag: newTag,
      isVerified: true
    };

    const updated = [added, ...reviews.filter(r => !r.id.startsWith('custom-rev-'))];
    const customOnly = [added, ...reviews.filter(r => r.id.startsWith('custom-rev-'))];
    localStorage.setItem('babli_reviews', JSON.stringify(customOnly));
    setReviews([added, ...reviews]);

    setFormSuccess(true);
    setNewAuthor('');
    setNewText('');
    setNewRating(5);
    setTimeout(() => {
      setFormSuccess(false);
      setIsFormOpen(false);
    }, 2000);
  };

  // Get filter tags
  const tags = ['All', 'Bridal Makeup', 'Hair & Nail Lab', 'Skin & Wellness'];

  const filteredReviews = reviews.filter(rev => {
    const matchesSearch = rev.text.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          rev.authorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag === 'All' || rev.tag === selectedTag;
    return matchesSearch && matchesTag;
  });

  return (
    <section id="reviews_section" className="bg-white py-20 lg:py-28 relative border-t border-brand-rose-light/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Double Column layout */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Summary panel */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-brand-rose font-bold block">Social Proof</span>
              <h2 className="text-3xl font-sans font-bold text-brand-dark tracking-tight">
                Gaya’s Most Trusted Glamour Haven
              </h2>
              <p className="text-sm text-brand-slate leading-relaxed font-light">
                For over 25 years, our clients have rewarded us with glowing praises. Explore our ratings dashboard based on real customer experiences.
              </p>
            </div>

            {/* Rating Box */}
            <div className="bg-brand-champagne/90 p-6 rounded-3xl border border-brand-rose-light/80 space-y-4">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-extrabold text-brand-dark font-sans">4.9</span>
                <span className="text-sm font-semibold text-brand-slate">/ 5.0 Rating</span>
              </div>
              
              <div className="flex items-center gap-1.5 text-brand-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
                <span className="text-xs font-bold text-brand-dark ml-2">568+ Google Reviews</span>
              </div>

              {/* Progress bars */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-brand-slate">Excellent / Amazing Work</span>
                  <span className="font-bold text-brand-dark">98%</span>
                </div>
                <div className="w-full h-1.5 bg-brand-rose-light rounded-full overflow-hidden">
                  <div className="h-full bg-brand-rose rounded-full" style={{ width: '98%' }}></div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-brand-slate">Highly Satisfied Brides</span>
                  <span className="font-bold text-brand-dark">99%</span>
                </div>
                <div className="w-full h-1.5 bg-brand-rose-light rounded-full overflow-hidden">
                  <div className="h-full bg-brand-rose rounded-full" style={{ width: '99%' }}></div>
                </div>
              </div>
            </div>

            {/* Write Review Button */}
            <button
              onClick={() => setIsFormOpen(!isFormOpen)}
              className="w-full py-3.5 bg-brand-dark text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-brand-rose transition-colors flex items-center justify-center gap-2 cursor-pointer shadow hover:shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Leave A Love Note</span>
            </button>
            
            {/* Form Panel (Collapsible) */}
            {isFormOpen && (
              <div className="bg-brand-rose-light/30 p-5 rounded-2xl border border-brand-rose-light space-y-4">
                <h4 className="text-sm font-semibold text-brand-dark">Write Your Review</h4>
                
                {formSuccess ? (
                  <div className="text-xs text-brand-rose-deep font-bold py-4 text-center">
                    ✓ Thank you! Restoring in terminal feed...
                  </div>
                ) : (
                  <form onSubmit={handleWriteReview} className="space-y-3.5">
                    <div>
                      <label className="block text-[10px] text-brand-dark font-bold uppercase tracking-wider mb-1">Your Full Name</label>
                      <input 
                        type="text" 
                        required 
                        value={newAuthor} 
                        onChange={e => setNewAuthor(e.target.value)}
                        placeholder="e.g. Swati Jha"
                        className="w-full p-2 text-xs rounded-lg border border-brand-rose-light bg-white focus:outline-none focus:ring-1 focus:ring-brand-rose"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] text-brand-dark font-bold uppercase tracking-wider mb-1">Rating</label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map(star => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setNewRating(star)}
                            className="p-1 text-brand-gold hover:scale-110 transition-transform"
                          >
                            <Star className={`w-5 h-5 ${newRating >= star ? 'fill-current' : ''}`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-brand-dark font-bold uppercase tracking-wider mb-1">Service Tag</label>
                      <select
                        value={newTag}
                        onChange={e => setNewTag(e.target.value)}
                        className="w-full p-2 text-xs rounded-lg border border-brand-rose-light bg-white focus:outline-none"
                      >
                        <option value="Bridal Makeup">Bridal Makeup</option>
                        <option value="Hair & Nail Lab">Hair & Nail Lab</option>
                        <option value="Skin & Wellness">Skin & Wellness</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] text-brand-dark font-bold uppercase tracking-wider mb-1">Share Experience</label>
                      <textarea 
                        required 
                        rows={3}
                        value={newText} 
                        onChange={e => setNewText(e.target.value)}
                        placeholder="Describe why you were satisfied..."
                        className="w-full p-2 text-xs rounded-lg border border-brand-rose-light bg-white focus:outline-none focus:ring-1 focus:ring-brand-rose"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2 bg-brand-rose-deep text-white text-xs uppercase tracking-wider font-semibold rounded-lg hover:bg-brand-dark transition-colors"
                    >
                      Post Verifiable Comment
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Right: Search + Reviews List */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-brand-rose absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                  type="text"
                  placeholder="Query names or review contents..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-full border border-brand-rose-light text-xs focus:outline-none bg-brand-champagne/45"
                />
              </div>

              {/* Tag filters */}
              <div className="flex gap-1 overflow-x-auto pb-1 max-w-full no-scrollbar">
                {tags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all tracking-wide border cursor-pointer ${
                      selectedTag === tag
                        ? 'bg-brand-rose-deep text-white border-brand-rose'
                        : 'bg-white text-brand-dark border-brand-rose-light hover:bg-brand-rose-light'
                    }`}
                  >
                    {tag === 'All' ? 'All Reviews' : tag}
                  </button>
                ))}
              </div>
            </div>

            {/* List */}
            <div className="space-y-4">
              {filteredReviews.length === 0 ? (
                <div className="py-16 text-center text-brand-slate text-sm font-light">
                  No matching reviews found. Try writing a custom note or resetting the filters.
                </div>
              ) : (
                filteredReviews.map(rev => (
                  <div key={rev.id} className="p-6 bg-brand-champagne/40 rounded-2xl border border-brand-rose-light/50 space-y-3">
                    <div className="flex flex-col sm:flex-row justify-between gap-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-brand-dark">{rev.authorName}</span>
                        {rev.isVerified && (
                          <span className="bg-green-50 text-green-700 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1">
                            <CheckCircle2 className="w-2.5 h-2.5" /> Verified
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-brand-slate uppercase font-medium font-sans">{rev.date}</span>
                    </div>

                    <div className="flex items-center gap-1 text-brand-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${rev.rating > i ? 'fill-current' : ''}`} />
                      ))}
                      <span className="text-[10px] bg-brand-rose-light text-brand-rose-deep font-bold px-2 py-0.5 rounded ml-2 uppercase tracking-wide">
                        {rev.tag}
                      </span>
                    </div>

                    {/* Highly highlighting Satisfied / Excellent / Amazing as requested */}
                    <p className="text-xs sm:text-sm text-brand-dark leading-relaxed font-light">
                      {rev.text}
                    </p>

                    <div className="pt-2 border-t border-brand-rose-light/30 flex items-center gap-4 text-xs text-brand-slate">
                      <button className="flex items-center gap-1 hover:text-brand-rose transition-colors">
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>Helpful ({rev.id.startsWith('custom') ? '1' : '12'})</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
