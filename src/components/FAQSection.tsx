import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, MessageSquare, AlertCircle } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'billing' | 'account' | 'crypto' | 'features'>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1'); // open first by default

  const filteredFaqs = useMemo(() => {
    return FAQS.filter(faq => {
      if (activeCategory !== 'all' && faq.category !== activeCategory) {
        return false;
      }
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchQ = faq.question.toLowerCase().includes(query);
        const matchAns = faq.answer.toLowerCase().includes(query);
        if (!matchQ && !matchAns) return false;
      }
      return true;
    });
  }, [searchQuery, activeCategory]);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section className="py-20 px-6 bg-[#050505] border-t border-border-gray" id="faq-section">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-light text-white tracking-tight mb-2 italic">
            Frequently <span className="not-italic">asked questions</span>
          </h2>
          <p className="text-xs text-gray-400">
            Got queries? Find crystal clear answers about plans, trial parameters, and cryptocurrencies.
          </p>
        </div>

        {/* Search and Category filters */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search frequently asked questions..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0a0a0a] border border-border-gray rounded-none pl-10 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 justify-center">
            {(['all', 'billing', 'account', 'crypto', 'features'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`py-1.5 px-3.5 rounded-none text-xs font-bold uppercase tracking-wider transition-all ${activeCategory === cat ? 'bg-brand text-black font-extrabold' : 'bg-[#0a0a0a] border border-border-gray text-gray-400 hover:text-white'}`}
              >
                {cat === 'all' ? 'Show all' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordions */}
        <div className="space-y-3" id="faqs-accordion-container">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className={`bg-[#0a0a0a] border rounded-none overflow-hidden transition-all duration-200 ${isOpen ? 'border-brand' : 'border-border-gray hover:border-brand/20'}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between p-5 text-left cursor-pointer focus:outline-none select-none"
                  >
                    <span className="font-medium font-serif italic text-white text-base md:text-lg leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-brand transition-transform duration-200 shrink-0 ml-4 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-gray-300 text-xs md:text-sm leading-relaxed border-t border-border-gray/30 bg-black/10 animate-slide-down">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="bg-[#0a0a0a] p-8 rounded-none text-center border border-dashed border-border-gray text-gray-400 text-xs">
              <AlertCircle className="w-8 h-8 text-gray-500 mx-auto mb-2" />
              No FAQs matched your search term. Feel free to contact our priority support channels.
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-border-gray/40 text-center text-xs text-gray-500">
          Still puzzled? No problem! Contact our help desk directly at <span className="text-brand font-bold underline cursor-pointer hover:text-brand/80">billing@tradingview.com</span>
        </div>
      </div>
    </section>
  );
}
