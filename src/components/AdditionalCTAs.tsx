import React, { useState } from 'react';
import { Gift, BookOpen, Rocket, X, Check, Mail, Send, Sparkles, Plus } from 'lucide-react';
import { PLANS } from '../data';

export default function AdditionalCTAs() {
  const [activeModal, setActiveModal] = useState<'gift' | 'edu' | 'features' | null>(null);

  // Gift Form States
  const [recipientEmail, setRecipientEmail] = useState('');
  const [giftPlanId, setGiftPlanId] = useState('essential');
  const [giftNote, setGiftNote] = useState('');
  const [giftSuccess, setGiftSuccess] = useState(false);

  // Edu Form States
  const [eduName, setEduName] = useState('');
  const [eduRole, setEduRole] = useState('student');
  const [eduEmail, setEduEmail] = useState('');
  const [eduInstitution, setEduInstitution] = useState('');
  const [eduSuccess, setEduSuccess] = useState(false);

  // Feature Explorer Tab
  const [featureTab, setFeatureTab] = useState<'volume' | 'pattern' | 'seconds'>('volume');

  const selectedGiftPlan = PLANS.find(p => p.id === giftPlanId) || PLANS[1];

  const handleSendGift = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientEmail) return;
    setGiftSuccess(true);
    setTimeout(() => {
      setGiftSuccess(false);
      setRecipientEmail('');
      setGiftNote('');
      setActiveModal(null);
    }, 2500);
  };

  const handleSendEdu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eduName || !eduEmail || !eduInstitution) return;
    setEduSuccess(true);
    setTimeout(() => {
      setEduSuccess(false);
      setEduName('');
      setEduEmail('');
      setEduInstitution('');
      setActiveModal(null);
    }, 2500);
  };

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto" id="call-to-actions">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card: Gift Subscription */}
        <div className="bg-card-bg p-8 rounded-3xl border border-border-gray text-center flex flex-col items-center group hover:border-gray-700 transition-all">
          <div className="w-12 h-12 bg-pink-500/20 text-pink-500 rounded-full flex items-center justify-center mb-6">
            <Gift className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-white">Gift a subscription</h3>
          <p className="text-gray-400 text-xs mb-6 max-w-xs">
            The easiest way to give something truly useful. Send a paid subscription to friends, family, or colleagues.
          </p>
          <button 
            onClick={() => setActiveModal('gift')}
            className="text-brand font-bold mt-auto hover:text-blue-400 transition-colors inline-flex items-center gap-1 text-xs"
            id="gift-subscription-trigger"
          >
            Gift now →
          </button>
        </div>

        {/* Card: Educational Partner */}
        <div className="bg-card-bg p-8 rounded-3xl border border-border-gray text-center flex flex-col items-center group hover:border-gray-700 transition-all">
          <div className="w-12 h-12 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-white">Educational partner</h3>
          <p className="text-gray-400 text-xs mb-6 max-w-xs">
            Bring advanced research tools and quantitative simulation directly to your university classroom.
          </p>
          <button 
            onClick={() => setActiveModal('edu')}
            className="text-brand font-bold mt-auto hover:text-blue-400 transition-colors inline-flex items-center gap-1 text-xs"
            id="educational-partner-trigger"
          >
            Learn more →
          </button>
        </div>

        {/* Card: Discover our features */}
        <div className="bg-card-bg p-8 rounded-3xl border border-border-gray text-center flex flex-col items-center group hover:border-gray-700 transition-all">
          <div className="w-12 h-12 bg-blue-500/20 text-blue-500 rounded-full flex items-center justify-center mb-6">
            <Rocket className="w-6 h-6 animate-pulse" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-white">Discover our features</h3>
          <p className="text-gray-400 text-xs mb-6 max-w-xs">
            Explore the full spectrum of our powerful indicators, algorithmic alerts, and second-based timeframes.
          </p>
          <button 
            onClick={() => setActiveModal('features')}
            className="text-brand font-bold mt-auto hover:text-blue-400 transition-colors inline-flex items-center gap-1 text-xs"
            id="discover-features-trigger"
          >
            Explore features →
          </button>
        </div>
      </div>

      {/* --- MODALS FOR INTERACTIONS --- */}

      {/* 1. GIFT SUB MODAL */}
      {activeModal === 'gift' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm" id="gift-modal">
          <div className="relative w-full max-w-xl bg-card-bg border border-border-gray rounded-3xl p-6 md:p-8 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute right-4 top-4 text-gray-500 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {giftSuccess ? (
              <div className="text-center py-8 text-green-400 font-bold flex flex-col items-center gap-2">
                <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-2">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl text-white">Gift dispatched!</h3>
                <p className="text-xs text-gray-400 max-w-xs mx-auto">
                  An invitation has been emailed to {recipientEmail} containing the pre-paid activation voucher.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendGift} className="space-y-4">
                <div className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-pink-500" />
                  <h3 className="text-xl font-bold text-white">Purchase a subscription gift</h3>
                </div>
                <p className="text-xs text-gray-400">
                  Buy a subscription voucher for another trader. They can redeem it at any time.
                </p>

                <div>
                  <label className="block text-[10px] font-bold text-gray-300 uppercase mb-1">Recipient Email</label>
                  <input 
                    type="email" 
                    placeholder="trader-friend@gmail.com" 
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    className="w-full bg-black/60 border border-border-gray rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand"
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {PLANS.filter(p => p.id !== 'free').map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setGiftPlanId(p.id)}
                      className={`p-3 rounded-xl border text-center transition-all ${giftPlanId === p.id ? 'bg-brand/10 border-brand text-white' : 'border-border-gray bg-black/40 text-gray-400 hover:text-white'}`}
                    >
                      <p className="text-[10px] font-bold uppercase">{p.name}</p>
                      <p className="text-xs font-extrabold mt-1 text-white">${p.annualPriceUSD}/mo</p>
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-300 uppercase mb-1">Personal Message</label>
                  <textarea 
                    placeholder="Happy trading! Hope this unlocks your technical potential." 
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    rows={2}
                    className="w-full bg-black/60 border border-border-gray rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand"
                  />
                </div>

                {/* Virtual Card Preview */}
                <div className="p-4 rounded-2xl bg-gradient-to-tr from-indigo-900 to-pink-900 border border-white/10 text-white shadow-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <Sparkles className="w-5 h-5 text-yellow-300" />
                    <span className="text-[10px] uppercase font-mono tracking-widest bg-white/20 px-2 py-0.5 rounded">GIFT VOUCHER</span>
                  </div>
                  <div>
                    <p className="text-[9px] text-white/50 uppercase tracking-widest">Plan Included</p>
                    <p className="text-lg font-black">{selectedGiftPlan.name} (1 Year Prepaid)</p>
                  </div>
                  <div className="flex justify-between items-end border-t border-white/10 pt-3">
                    <div>
                      <p className="text-[8px] text-white/40 uppercase">Recipient</p>
                      <p className="text-[11px] font-mono">{recipientEmail || 'friend@example.com'}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[8px] text-white/40">Total Value</p>
                      <p className="text-xs font-bold font-mono">${(selectedGiftPlan.annualPriceUSD * 12).toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Gift Code ($${(selectedGiftPlan.annualPriceUSD * 12).toFixed(2)})</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 2. EDU PARTNER MODAL */}
      {activeModal === 'edu' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm" id="edu-modal">
          <div className="relative w-full max-w-xl bg-card-bg border border-border-gray rounded-3xl p-6 md:p-8 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute right-4 top-4 text-gray-500 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {eduSuccess ? (
              <div className="text-center py-8 text-green-400 font-bold flex flex-col items-center gap-2">
                <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-2">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl text-white">Application Received</h3>
                <p className="text-xs text-gray-400 max-w-xs mx-auto">
                  Our academic relations board will verify {eduInstitution} status within 48 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendEdu} className="space-y-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-green-500" />
                  <h3 className="text-xl font-bold text-white">Apply as Educational Partner</h3>
                </div>
                <p className="text-xs text-gray-400">
                  Accredited schools, professors, and active students receive up to 50% discount or free licenses for classroom lectures.
                </p>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase mb-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Professor Sarah Connor" 
                      value={eduName}
                      onChange={(e) => setEduName(e.target.value)}
                      className="w-full bg-black/60 border border-border-gray rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase mb-1">Your Role</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['student', 'professor'] as const).map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setEduRole(role)}
                          className={`py-2 px-3 rounded-xl border text-center text-xs font-semibold capitalize transition-all ${eduRole === role ? 'bg-brand/10 border-brand text-white' : 'border-border-gray bg-black/40 text-gray-400 hover:text-white'}`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase mb-1">Institutional Email (.edu or similar)</label>
                    <input 
                      type="email" 
                      placeholder="s.connor@harvard.edu" 
                      value={eduEmail}
                      onChange={(e) => setEduEmail(e.target.value)}
                      className="w-full bg-black/60 border border-border-gray rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase mb-1">University / College Name</label>
                    <input 
                      type="text" 
                      placeholder="Harvard University" 
                      value={eduInstitution}
                      onChange={(e) => setEduInstitution(e.target.value)}
                      className="w-full bg-black/60 border border-border-gray rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand"
                      required
                    />
                  </div>
                </div>

                <div className="p-3 bg-green-500/5 rounded-2xl border border-green-500/10 text-[11px] text-gray-400">
                  💡 After form submission, a brief validation link will be dispatched to your university inbox to authenticate status.
                </div>

                <button 
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 rounded-xl text-xs"
                >
                  Apply Academic Access
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 3. FEATURE EXPLORER MODAL */}
      {activeModal === 'features' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm" id="features-explorer-modal">
          <div className="relative w-full max-w-2xl bg-card-bg border border-border-gray rounded-3xl p-6 md:p-8 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute right-4 top-4 text-gray-500 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-brand" />
                <h3 className="text-xl font-bold text-white">Discover our specialized charting engine</h3>
              </div>
              <p className="text-xs text-gray-400">
                Take a virtual look inside some of the premium charting widgets configured inside the paid plans.
              </p>

              {/* TABS */}
              <div className="grid grid-cols-3 gap-2 p-1 bg-black/30 border border-border-gray rounded-xl">
                <button
                  type="button"
                  onClick={() => setFeatureTab('volume')}
                  className={`py-2 px-1 text-center rounded-lg text-[10px] font-bold transition-all ${featureTab === 'volume' ? 'bg-border-gray text-white' : 'text-gray-500 hover:text-white'}`}
                >
                  Volume Profile
                </button>
                <button
                  type="button"
                  onClick={() => setFeatureTab('pattern')}
                  className={`py-2 px-1 text-center rounded-lg text-[10px] font-bold transition-all ${featureTab === 'pattern' ? 'bg-border-gray text-white' : 'text-gray-500 hover:text-white'}`}
                >
                  Auto-Pattern Recognizer
                </button>
                <button
                  type="button"
                  onClick={() => setFeatureTab('seconds')}
                  className={`py-2 px-1 text-center rounded-lg text-[10px] font-bold transition-all ${featureTab === 'seconds' ? 'bg-border-gray text-white' : 'text-gray-500 hover:text-white'}`}
                >
                  Sub-second Timeframes
                </button>
              </div>

              {/* TAB CONTAINER */}
              <div className="p-4 bg-black/40 border border-border-gray rounded-2xl space-y-4">
                {featureTab === 'volume' && (
                  <div className="space-y-3 animate-fade-in">
                    <h4 className="text-sm font-bold text-white">Session Volume Profile Suite</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Visualize the distribution of buying/selling activity across specific price levels instead of generic dates. Pinpoints exact Support & Resistance clusters where institutional blocks are waiting.
                    </p>
                    <div className="h-28 bg-[#131722] rounded-xl flex items-end gap-1 p-3 border border-border-gray overflow-hidden relative">
                      {/* Simulating a stock chart with volume bars on side */}
                      <div className="absolute inset-x-0 top-1/2 h-0.5 border-t border-dashed border-red-500/50 flex justify-between px-2 text-[8px] text-red-500">
                        <span>POINT OF CONTROL (POC)</span>
                        <span>$142.50</span>
                      </div>
                      {/* Mock Chart Candle Line */}
                      <svg className="absolute inset-0 w-full h-full text-brand/10" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M 0 60 L 20 45 L 40 55 L 60 30 L 80 50 L 100 35" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                      {/* Left Side Volume profile bars */}
                      <div className="absolute left-0 top-2 bottom-2 w-1/3 flex flex-col justify-between items-start opacity-75">
                        <div className="bg-blue-500/30 h-3 w-1/2 rounded-r"></div>
                        <div className="bg-blue-500/30 h-3 w-2/3 rounded-r"></div>
                        <div className="bg-yellow-500/40 h-3 w-11/12 rounded-r border-r border-yellow-500"></div>
                        <div className="bg-blue-500/30 h-3 w-3/4 rounded-r"></div>
                        <div className="bg-blue-500/30 h-3 w-2/5 rounded-r"></div>
                      </div>
                    </div>
                    <span className="text-[10px] text-brand font-bold bg-brand/10 py-1 px-2.5 rounded-full uppercase">Included on Essential, Plus, Premium</span>
                  </div>
                )}

                {featureTab === 'pattern' && (
                  <div className="space-y-3 animate-fade-in">
                    <h4 className="text-sm font-bold text-white">Algorithmic Auto-Chart Pattern Recognizer</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Our system scans active candle arrays in real-time to highlight classic formations such as Head & Shoulders, Double Bottoms, Falling Wedges, or Pennants automatically. Saves hours of screen fatigue.
                    </p>
                    <div className="h-28 bg-[#131722] rounded-xl flex items-center justify-center border border-border-gray p-3 relative">
                      <div className="absolute inset-0 border border-brand/20 rounded-xl m-2 bg-brand/5 flex flex-col justify-center items-center">
                        <p className="text-xs text-brand font-bold tracking-widest uppercase">Formation Identified</p>
                        <p className="text-lg font-black text-white">Double Bottom Pattern (Bullish Reversal)</p>
                        <span className="text-[9px] text-gray-500 mt-1">Accuracy Factor: 94.2%</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-pink-400 font-bold bg-pink-400/10 py-1 px-2.5 rounded-full uppercase">Premium exclusive capability</span>
                  </div>
                )}

                {featureTab === 'seconds' && (
                  <div className="space-y-3 animate-fade-in">
                    <h4 className="text-sm font-bold text-white">Sub-second Candlestick Intervals</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Perfect for momentum scalpers and execution programmers. Unlocked sub-minute precision including 1-second, 5-second, 15-second, and 30-second candle metrics for microstructural trend analysis.
                    </p>
                    <div className="p-3 bg-black rounded-xl border border-border-gray text-xs space-y-2">
                      <div className="flex justify-between text-[10px] text-gray-500 font-bold uppercase pb-1 border-b border-border-gray">
                        <span>Timeframe Width</span>
                        <span>Update Speed</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white">1 Second Candles</span>
                        <span className="text-green-400 font-mono">Real-time tick</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white">5 Second Candles</span>
                        <span className="text-green-400 font-mono">Real-time tick</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-pink-400 font-bold bg-pink-400/10 py-1 px-2.5 rounded-full uppercase">Premium exclusive capability</span>
                  </div>
                )}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="bg-brand hover:bg-blue-600 text-white text-xs font-bold py-2 px-6 rounded-full"
                >
                  Dismiss Explorer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
