import React, { useState, useMemo } from 'react';
import { Search, Info, Check, Minus, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import { COMPARISON_ROWS } from '../data';

export default function ComparePlansTable() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Charting' | 'Alerts' | 'Extras'>('All');
  const [showDifferencesOnly, setShowDifferencesOnly] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [hoveredRowIdx, setHoveredRowIdx] = useState<number | null>(null);

  // Filter logic
  const filteredRows = useMemo(() => {
    return COMPARISON_ROWS.filter(row => {
      // Category filter
      if (selectedCategory !== 'All' && row.category !== selectedCategory) {
        return false;
      }
      // Search filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesFeature = row.feature.toLowerCase().includes(query);
        const matchesCategory = row.category.toLowerCase().includes(query);
        if (!matchesFeature && !matchesCategory) return false;
      }
      // Differences only filter
      if (showDifferencesOnly) {
        // Check if all values are identical
        const values = [
          String(row.basic),
          String(row.essential),
          String(row.plus),
          String(row.premium)
        ];
        const allSame = values.every(val => val === values[0]);
        if (allSame) return false;
      }
      return true;
    });
  }, [searchQuery, selectedCategory, showDifferencesOnly]);

  // If collapsed, only show the first 4 rows
  const visibleRows = isExpanded ? filteredRows : filteredRows.slice(0, 4);

  const renderValue = (val: string | boolean) => {
    if (typeof val === 'boolean') {
      return val ? (
        <Check className="w-4 h-4 text-green-500 mx-auto" />
      ) : (
        <Minus className="w-4 h-4 text-gray-600 mx-auto" />
      );
    }
    return <span className="text-xs font-semibold text-gray-200">{val}</span>;
  };

  return (
    <section className="py-20 px-4 bg-[#050505] border-t border-border-gray" id="comparison-section">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-light text-white tracking-tight mb-3 italic">Compare <span className="not-italic">plans</span></h2>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            Deep-dive into every single parameter, indicator limit, and latency metrics across our tier matrix.
          </p>
        </div>

        {/* Search and Filters Controller */}
        <div className="bg-[#0a0a0a] border border-border-gray rounded-none p-4 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand w-4 h-4" />
            <input
              type="text"
              placeholder="Search features (e.g. alerts, bars)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/60 border border-border-gray rounded-none pl-9 pr-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand transition-colors"
            />
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-black/40 rounded-none border border-border-gray w-full md:w-auto overflow-x-auto">
            {(['All', 'Charting', 'Alerts', 'Extras'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`py-1.5 px-3 text-[11px] font-bold uppercase tracking-widest transition-all ${selectedCategory === cat ? 'bg-brand text-black' : 'text-gray-400 hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Toggle Switches */}
          <div className="flex items-center gap-3 self-stretch md:self-auto justify-end border-t border-border-gray md:border-t-0 pt-3 md:pt-0">
            <button
              onClick={() => setShowDifferencesOnly(!showDifferencesOnly)}
              className={`flex items-center gap-1.5 text-xs font-bold py-1.5 px-3 border transition-all uppercase tracking-wider ${showDifferencesOnly ? 'bg-brand/15 border-brand text-brand' : 'border-border-gray text-gray-400 hover:text-white'}`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Differences only
            </button>
          </div>
        </div>

        {/* Matrix Table */}
        <div className="overflow-x-auto border border-border-gray bg-black/40 backdrop-blur-sm">
          <table className="w-full text-xs text-left border-collapse min-w-[750px]">
            <thead>
              <tr className="text-[#ffffff99] border-b border-border-gray bg-black/85">
                <th className="py-4 px-6 font-bold uppercase tracking-widest text-[10px]">Feature Spec</th>
                <th className="py-4 px-2 font-bold text-center text-white/50 text-[10px] uppercase tracking-wider">Basic</th>
                <th className="py-4 px-2 font-bold text-center text-brand text-[10px] uppercase tracking-wider">Essential</th>
                <th className="py-4 px-2 font-bold text-center text-[#b08c46] text-[10px] uppercase tracking-wider">Plus</th>
                <th className="py-4 px-2 font-bold text-center text-[#e0c48f] text-[10px] uppercase tracking-wider">Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-gray/50">
              {visibleRows.length > 0 ? (
                visibleRows.map((row, idx) => (
                  <tr 
                    key={idx}
                    onMouseEnter={() => setHoveredRowIdx(idx)}
                    onMouseLeave={() => setHoveredRowIdx(null)}
                    className={`transition-colors duration-150 ${hoveredRowIdx === idx ? 'bg-border-gray/30' : 'bg-transparent'}`}
                  >
                    <td className="py-4 px-6 font-medium text-white flex items-center gap-2">
                      <span>{row.feature}</span>
                      {row.tooltip && (
                        <div className="group relative">
                          <Info className="w-3.5 h-3.5 text-gray-500 hover:text-brand cursor-help" />
                          <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-56 p-2 bg-black text-[10px] text-gray-300 rounded-lg shadow-xl border border-border-gray hidden group-hover:block z-20 leading-relaxed">
                            {row.tooltip}
                          </div>
                        </div>
                      )}
                      <span className="ml-auto text-[9px] text-gray-500 uppercase bg-black/40 px-1.5 py-0.5 rounded">
                        {row.category}
                      </span>
                    </td>
                    <td className="py-4 px-2 text-center text-gray-400">{renderValue(row.basic)}</td>
                    <td className="py-4 px-2 text-center text-white">{renderValue(row.essential)}</td>
                    <td className="py-4 px-2 text-center text-white">{renderValue(row.plus)}</td>
                    <td className="py-4 px-2 text-center text-white">{renderValue(row.premium)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-500">
                    No features match your current query or filter selections. Try resizing terms!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Toggle Accordion Action */}
        {filteredRows.length > 4 && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="bg-border-gray hover:bg-border-gray/80 border border-border-gray text-white text-xs font-bold py-2.5 px-6 rounded-full flex items-center justify-center gap-2 mx-auto transition-all"
              id="expand-compare-btn"
            >
              <span>{isExpanded ? 'Show key features only' : `Show all ${filteredRows.length} features`}</span>
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
