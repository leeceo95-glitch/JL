import React, { useState } from 'react';
import { Heart, Twitter, Instagram, MessageSquare, Plus, Check } from 'lucide-react';
import { Review } from '../types';
import { INITIAL_REVIEWS } from '../data';

export default function SocialWall() {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [platformFilter, setPlatformFilter] = useState<'all' | 'twitter' | 'instagram'>('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  // Custom review form states
  const [handle, setHandle] = useState('');
  const [platform, setPlatform] = useState<'twitter' | 'instagram'>('twitter');
  const [content, setContent] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleLike = (id: string) => {
    setReviews(prev =>
      prev.map(rev => {
        if (rev.id === id) {
          const liked = !rev.likedByUser;
          return {
            ...rev,
            likedByUser: liked,
            likes: liked ? rev.likes + 1 : rev.likes - 1
          };
        }
        return rev;
      })
    );
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!handle.trim() || !content.trim()) return;

    // clean handle
    let formattedHandle = handle.trim();
    if (!formattedHandle.startsWith('@')) {
      formattedHandle = '@' + formattedHandle;
    }

    const newReview: Review = {
      id: `custom-${Date.now()}`,
      platform,
      handle: formattedHandle,
      content: content.trim(),
      likes: 1,
      likedByUser: true,
      timestamp: 'Just now'
    };

    setReviews([newReview, ...reviews]);
    setHandle('');
    setContent('');
    setSuccessMsg(true);

    setTimeout(() => {
      setSuccessMsg(false);
      setIsFormOpen(false);
    }, 2000);
  };

  const filteredReviews = reviews.filter(rev => {
    if (platformFilter === 'all') return true;
    return rev.platform === platformFilter;
  });

  return (
    <section className="py-20 bg-[#050505] border-t border-border-gray" id="social-proof-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-light text-white tracking-tight mb-2 italic">
              Love <span className="not-italic">in every screen</span>
            </h2>
            <p className="text-xs text-gray-400">
              Join 100 million active traders and quantitative analysts taking the markets into their own hands.
            </p>
          </div>

          {/* Platform Filters and Add Button */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex bg-[#0a0a0a] border border-border-gray p-1 rounded-none text-xs">
              {(['all', 'twitter', 'instagram'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setPlatformFilter(filter)}
                  className={`px-4 py-1.5 rounded-none capitalize font-bold tracking-wider transition-all ${platformFilter === filter ? 'bg-brand text-black font-extrabold' : 'text-gray-400 hover:text-white'}`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsFormOpen(!isFormOpen)}
              className="bg-brand hover:bg-brand-hover text-black font-bold py-2.5 px-5 rounded-none text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all"
              id="add-review-btn"
            >
              <Plus className="w-3.5 h-3.5" />
              Write review
            </button>
          </div>
        </div>

        {/* Form expanding panel */}
        {isFormOpen && (
          <div className="bg-[#0a0a0a] border border-brand/40 rounded-none p-6 mb-10 max-w-lg mx-auto animate-fade-in" id="review-form-panel">
            {successMsg ? (
              <div className="text-center py-6 text-green-400 font-bold flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-green-500/10 border border-green-500/20 text-green-500 rounded-full flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <span>Review appended to the wall!</span>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <h3 className="text-lg font-bold text-white mb-2">Share your charting experience</h3>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Your Handle</label>
                    <input 
                      type="text" 
                      placeholder="@trader_sam" 
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      className="w-full bg-black/60 border border-border-gray rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Platform</label>
                    <select
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value as 'twitter' | 'instagram')}
                      className="w-full bg-black/60 border border-border-gray rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand"
                    >
                      <option value="twitter">Twitter / X</option>
                      <option value="instagram">Instagram</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Your Review</label>
                  <textarea 
                    placeholder="How has TradingView changed your trading?" 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={3}
                    maxLength={280}
                    className="w-full bg-black/60 border border-border-gray rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand resize-none"
                    required
                  />
                  <div className="text-right text-[10px] text-gray-500">
                    {content.length}/280 chars
                  </div>
                </div>

                <div className="flex gap-2 justify-end">
                  <button 
                    type="button" 
                    onClick={() => setIsFormOpen(false)}
                    className="px-4 py-2 border border-border-gray hover:bg-border-gray/30 rounded-full text-xs text-gray-400 hover:text-white font-medium"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-5 py-2 bg-brand hover:bg-blue-600 rounded-full text-xs text-white font-bold"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Grid of scrolling review cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="reviews-grid">
          {filteredReviews.map((rev) => (
            <div 
              key={rev.id} 
              className="bg-[#0a0a0a] border border-border-gray hover:border-brand/40 p-8 rounded-none flex flex-col justify-between transition-all group"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-1.5">
                    {rev.platform === 'twitter' ? (
                      <Twitter className="w-4 h-4 text-sky-400" />
                    ) : (
                      <Instagram className="w-4 h-4 text-pink-400" />
                    )}
                    <span className="text-[11px] uppercase tracking-wider text-gray-500 font-bold">
                      {rev.platform}
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-600">{rev.timestamp}</span>
                </div>
                
                <p className="text-sm text-gray-200 leading-relaxed mb-6 font-medium">
                  "{rev.content}"
                </p>
              </div>

              <div className="flex justify-between items-center border-t border-border-gray/50 pt-4">
                <span className="font-bold text-white text-xs">{rev.handle}</span>
                
                <button
                  onClick={() => handleLike(rev.id)}
                  className={`flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full border transition-all ${rev.likedByUser ? 'bg-red-500/10 border-red-500/30 text-red-500 font-bold' : 'border-border-gray text-gray-500 hover:text-red-500 hover:bg-red-500/5'}`}
                >
                  <Heart className={`w-3.5 h-3.5 ${rev.likedByUser ? 'fill-red-500 text-red-500' : 'text-current'}`} />
                  <span>{rev.likes.toLocaleString()}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#recommendation-wizard" className="text-xs text-brand font-bold underline hover:text-blue-400 transition-colors">
            Explore more metrics below
          </a>
        </div>
      </div>
    </section>
  );
}
