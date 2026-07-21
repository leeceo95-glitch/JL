import React, { useState } from 'react';
import { Menu, LogIn, LogOut, Shield, ChevronDown, Globe, Sparkles, Check, Info, Coins, Smile, Award } from 'lucide-react';
import { PLANS } from './data';
import { Currency, CurrencyMap, Plan } from './types';
import CheckoutModal from './components/CheckoutModal';
import PlanRecommendationWizard from './components/PlanRecommendationWizard';
import ComparePlansTable from './components/ComparePlansTable';
import SocialWall from './components/SocialWall';
import FAQSection from './components/FAQSection';
import AdditionalCTAs from './components/AdditionalCTAs';

export default function App() {
  const [currency, setCurrency] = useState<Currency>(Currency.USD);
  const [isAnnual, setIsAnnual] = useState(true);
  const [currentUserEmail, setCurrentUserEmail] = useState('leeceo95@gmail.com');
  const [activePlanId, setActivePlanId] = useState<string>('free');
  
  // Checkout States
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<Plan | null>(null);

  // Accordion details for inside plan cards
  const [expandedPlanId, setExpandedPlanId] = useState<string | null>(null);

  // Login simulation states
  const [isLoginBoxOpen, setIsLoginBoxOpen] = useState(false);
  const [tempEmail, setTempEmail] = useState('');

  const curr = CurrencyMap[currency];

  const convertPrice = (priceUSD: number) => {
    return priceUSD * curr.rate;
  };

  const formatPrice = (amount: number) => {
    return `${curr.symbol}${amount.toLocaleString(undefined, {
      minimumFractionDigits: amount === 0 ? 0 : 2,
      maximumFractionDigits: 2
    })}${curr.suffix ?? ''}`;
  };

  const handleCheckoutTrigger = (plan: Plan) => {
    setSelectedPlanForCheckout(plan);
    setIsCheckoutOpen(true);
  };

  const handleCheckoutSuccess = (planId: string) => {
    setActivePlanId(planId);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempEmail.trim()) {
      setCurrentUserEmail(tempEmail.trim());
      setIsLoginBoxOpen(false);
    }
  };

  const handleLogout = () => {
    setCurrentUserEmail('');
    setActivePlanId('free');
  };

  const handleSelectRecommendedPlan = (planId: 'free' | 'essential' | 'plus' | 'premium') => {
    const target = PLANS.find(p => p.id === planId);
    if (target) {
      if (planId === 'free') {
        // Automatically activate free
        setActivePlanId('free');
        alert('Your account is set to the Free Starter plan.');
      } else {
        handleCheckoutTrigger(target);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#f5f2ed] selection:bg-brand selection:text-black font-sans antialiased">
      
      {/* 1. INTERACTIVE HEADER */}
      <header className="sticky top-0 z-40 bg-[#050505]/90 backdrop-blur-md border-b border-border-gray px-4 lg:px-8">
        <div className="max-w-7xl mx-auto h-20 flex items-center justify-between">
          
          <div className="flex items-center gap-8">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-10 h-10 border border-brand flex items-center justify-center transition-transform group-hover:scale-105 bg-black">
                <span className="text-brand font-serif text-xl italic font-bold">TV</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-[0.3em] font-semibold text-gray-500">Premium Terminal</span>
                <span className="text-sm font-medium tracking-tight font-serif text-white">TradingView Elite</span>
              </div>
            </div>

            {/* Navigation links */}
            <nav className="hidden lg:flex items-center gap-6 text-[10px] uppercase tracking-widest text-gray-400 font-semibold">
              <a href="#recommendation-wizard" className="hover:text-brand transition-colors">Smart Configurator</a>
              <a href="#comparison-section" className="hover:text-brand transition-colors">Compare Matrix</a>
              <a href="#social-proof-section" className="hover:text-brand transition-colors">Wall of Love</a>
              <a href="#faq-section" className="hover:text-brand transition-colors">FAQs</a>
              <a href="#call-to-actions" className="hover:text-brand transition-colors">Gifts & Edu</a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {/* Currency switcher dropdown */}
            <div className="flex items-center gap-1.5 bg-[#0a0a0a] border border-border-gray px-3.5 py-2 text-xs text-gray-300 hover:border-brand/30 transition-colors">
              <Globe className="w-3.5 h-3.5 text-brand" />
              <select 
                value={currency} 
                onChange={(e) => setCurrency(e.target.value as Currency)}
                className="bg-transparent border-none p-0 outline-none focus:ring-0 text-xs font-bold text-white cursor-pointer"
                id="currency-selector"
              >
                <option value={Currency.USD}>USD ($)</option>
                <option value={Currency.EUR}>EUR (€)</option>
                <option value={Currency.KRW}>KRW (₩)</option>
                <option value={Currency.JPY}>JPY (¥)</option>
              </select>
            </div>

            {/* Current Active Plan Badge */}
            <div className="hidden sm:flex flex-col items-end gap-0.5 border-r border-border-gray pr-4 py-1">
              <span className="text-[9px] uppercase tracking-[0.3em] text-brand font-bold">Current Access</span>
              <span className="text-xs font-light font-serif tracking-wide text-gray-200">Level: {activePlanId.toUpperCase()}</span>
            </div>

            {/* User Session Simulation */}
            {currentUserEmail ? (
              <div className="flex items-center gap-2">
                <div className="hidden md:flex flex-col text-right">
                  <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">LOGGED IN</span>
                  <span className="text-xs text-[#f5f2ed] max-w-[120px] truncate font-medium">{currentUserEmail}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 hover:bg-border-gray/50 rounded-full text-gray-400 hover:text-red-400 transition-colors"
                  title="Logout"
                  id="logout-btn"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsLoginBoxOpen(true)}
                className="bg-brand hover:bg-brand-hover text-black px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5"
                id="header-signin-btn"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign in</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Login simulation dialog */}
      {isLoginBoxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" id="login-modal">
          <form onSubmit={handleLoginSubmit} className="bg-card-bg border border-border-gray p-6 rounded-3xl w-full max-w-sm space-y-4 shadow-2xl relative">
            <button 
              type="button"
              onClick={() => setIsLoginBoxOpen(false)}
              className="absolute right-4 top-4 text-gray-500 hover:text-white"
            >
              Menu
            </button>
            <h3 className="text-lg font-black text-white">Simulate Account Log In</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Enter any mockup email address to simulate a synced account on the platform.
            </p>
            <div>
              <label className="block text-[10px] font-bold text-gray-300 uppercase mb-1">Email address</label>
              <input 
                type="email" 
                placeholder="yourname@gmail.com"
                value={tempEmail}
                onChange={(e) => setTempEmail(e.target.value)}
                className="w-full bg-black border border-border-gray rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-brand"
                required
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-brand hover:bg-blue-600 py-2.5 rounded-xl text-xs font-bold"
            >
              Confirm Log In
            </button>
          </form>
        </div>
      )}

      {/* Main Body */}
      <main>
        
        {/* 2. HERO SECTION */}
        <section className="pt-24 pb-16 px-6 text-center max-w-5xl mx-auto" data-purpose="hero-section">
          
          {/* Visual Spark */}
          <div className="inline-flex items-center gap-1.5 bg-brand/10 border border-brand/20 px-4 py-2 text-brand text-[10px] uppercase tracking-widest font-bold mb-8">
            <Sparkles className="w-3.5 h-3.5" />
            Over 100,000,000 traders active globally
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-light leading-[1.05] tracking-tight mb-6 italic text-[#f5f2ed]">
            Free, <span className="not-italic font-light">until you’re ready.</span>
          </h1>
          <p className="text-[#ffffff80] text-sm md:text-base mb-2 max-w-md mx-auto font-light leading-relaxed">
            Look first at how all the markets are performing.
          </p>
          <p className="text-[#ffffff80] text-sm md:text-base mb-12 max-w-md mx-auto font-light leading-relaxed">
            Then leap into them with Level IV institutional access.
          </p>

          {/* Free Starter Plan Box */}
          <div 
            className={`bg-[#0a0a0a] border border-border-gray hover:border-brand/30 p-8 max-w-md mx-auto shadow-2xl transition-all relative ${activePlanId === 'free' ? 'ring-1 ring-brand ring-offset-4 ring-offset-black' : ''}`}
            id="free-starter-panel"
          >
            {activePlanId === 'free' && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand text-black text-[9px] font-bold uppercase tracking-widest px-4 py-1">
                Active Plan
              </span>
            )}

            <div className="flex items-baseline justify-center mb-4">
              <span className="text-2xl font-light font-serif align-top mr-1 text-[#ffffff44]">$</span>
              <span className="text-7xl font-light font-serif text-white tracking-tighter">0</span>
              <span className="text-gray-500 text-xs uppercase tracking-widest ml-2">forever</span>
            </div>

            <p className="text-xs text-[#ffffff80] max-w-xs mx-auto mb-6 leading-relaxed">
              Full access to basic stock, crypto, and forex charts, with standard metrics, 1 saved indicator configuration, and community scripting.
            </p>

            {currentUserEmail ? (
              <div className="bg-brand/10 border border-brand/20 py-3.5 px-4 text-brand text-xs font-bold uppercase tracking-wider">
                ✓ Currently linked to your account
              </div>
            ) : (
              <button 
                onClick={() => setIsLoginBoxOpen(true)}
                className="w-full bg-brand hover:bg-brand-hover py-4 text-black font-bold text-xs uppercase tracking-widest transition-all"
              >
                Sign up for free
              </button>
            )}
            
            <p className="text-gray-500 text-[10px] uppercase tracking-wider mt-4">No credit card required to begin</p>
          </div>
        </section>

        {/* 3. SUBSCRIPTION TIERS SECTION */}
        <section className="py-20 px-6 max-w-7xl mx-auto" id="pricing-plans-section">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-light text-white tracking-tight mb-4 italic">
              Bespoke Plans <span className="not-italic">for every ambition</span>
            </h2>
            <p className="text-xs text-gray-400 max-w-md mx-auto leading-relaxed">
              Unlock unlimited layout charts, faster custom backtesting, deeper historical candle records, and live customer support.
            </p>

            {/* Toggle Switch */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <div className="flex bg-[#0a0a0a] p-1 border border-border-gray">
                <button 
                  onClick={() => setIsAnnual(false)}
                  className={`px-5 py-2 text-xs uppercase tracking-widest font-bold transition-all ${!isAnnual ? 'bg-brand text-black' : 'text-gray-500 hover:text-white'}`}
                  id="monthly-toggle-btn"
                >
                  Monthly
                </button>
                <button 
                  onClick={() => setIsAnnual(true)}
                  className={`px-5 py-2 text-xs uppercase tracking-widest font-bold transition-all ${isAnnual ? 'bg-brand text-black' : 'text-gray-500 hover:text-white'}`}
                  id="annually-toggle-btn"
                >
                  Annually
                </button>
              </div>

              {/* Discount Badge */}
              <div className="bg-[#0a0a0a] border border-brand/20 text-brand px-4 py-2 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                Save up to 17% <span className="text-xs">✦</span>
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PLANS.filter(p => p.id !== 'free').map((plan) => {
              const basePriceUSD = isAnnual ? plan.annualPriceUSD : plan.monthlyPriceUSD;
              const convertedPrice = convertPrice(basePriceUSD);
              const isActive = activePlanId === plan.id;

              return (
                <div 
                  key={plan.id}
                  className={`bg-[#0a0a0a] border p-8 relative flex flex-col justify-between transition-all group ${plan.popular ? 'border-brand shadow-xl' : 'border-border-gray hover:border-brand/20'} ${isActive ? 'ring-1 ring-brand ring-offset-4 ring-offset-black' : ''}`}
                  id={`plan-${plan.id}-card`}
                >
                  {/* Badge */}
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand text-black text-[9px] font-bold uppercase py-1 px-4 tracking-widest shadow-md">
                      {plan.badge}
                    </div>
                  )}

                  {isActive && (
                    <div className="absolute -top-3 left-4 bg-brand text-black text-[9px] font-bold uppercase py-1 px-3 tracking-wider">
                      ACTIVE ACCESS
                    </div>
                  )}

                  <div>
                    <h3 className="text-2xl font-serif font-light italic text-white mb-2">{plan.name}</h3>
                    
                    {/* Price Area */}
                    <div className="mt-4 pb-4 border-b border-border-gray/50">
                      <p className="text-[9px] text-brand font-bold uppercase tracking-widest mb-1">
                        Special trial pricing
                      </p>
                      
                      <div className="flex items-baseline mb-1">
                        <span className="text-5xl font-light font-serif text-white tracking-tight">
                          {formatPrice(convertedPrice)}
                        </span>
                        <span className="text-[#ffffff66] text-xs uppercase tracking-wider ml-1.5">/ mo</span>
                      </div>

                      <p className="text-[11px] text-gray-400">
                        {isAnnual ? 'billed annually' : 'billed monthly'}{' '}
                        {isAnnual && (
                          <span className="text-brand font-bold block mt-0.5">
                            {plan.savingTextUSD}
                          </span>
                        )}
                      </p>
                    </div>

                    {/* CTA Button */}
                    <div className="my-6">
                      <button 
                        onClick={() => handleCheckoutTrigger(plan)}
                        className={`w-full py-4 text-xs font-bold tracking-widest transition-all uppercase ${plan.popular ? 'bg-brand hover:bg-brand-hover text-black' : 'border border-brand text-brand hover:bg-brand hover:text-black'}`}
                      >
                        Try free for 30 days
                      </button>
                      <p className="text-center text-[10px] text-gray-500 mt-2.5">
                        or skip trial and <span className="text-brand font-bold cursor-pointer hover:underline" onClick={() => handleCheckoutTrigger(plan)}>pay now</span>
                      </p>
                    </div>

                    {/* Feature Lists */}
                    <div className="space-y-4">
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                        Core highlights:
                      </p>
                      <ul className="space-y-3">
                        {plan.keyFeatures.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                            <Check className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                            <span className="leading-snug">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Internal Card Accordion/Dropdown Specs */}
                  <div className="mt-6 pt-4 border-t border-border-gray/50">
                    <button
                      onClick={() => setExpandedPlanId(expandedPlanId === plan.id ? null : plan.id)}
                      className="w-full flex items-center justify-between text-xs text-gray-500 font-bold hover:text-white transition-colors"
                    >
                      <span>Show key metrics breakdown</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${expandedPlanId === plan.id ? 'rotate-180 text-brand' : ''}`} />
                    </button>

                    {expandedPlanId === plan.id && (
                      <div className="mt-3 space-y-2 bg-black/30 p-3 rounded-xl border border-border-gray text-[11px] text-gray-400 animate-slide-down">
                        {plan.features.slice(2).map((fullFeat, idx) => (
                          <div key={idx} className="flex items-start gap-1.5">
                            <span className="text-brand font-bold shrink-0">•</span>
                            <span>{fullFeat}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        </section>

        {/* 4. PLAN CONFIGURATOR WIZARD */}
        <PlanRecommendationWizard onSelectPlan={handleSelectRecommendedPlan} />

        {/* 5. DETAILED COMPARISON TABLE */}
        <ComparePlansTable />

        {/* 6. SOCIAL PROOF (WALL OF LOVE) */}
        <SocialWall />

        {/* 7. FAQS ACCORDION SECTION */}
        <FAQSection />

        {/* 8. ADDITIONAL CTAS PANEL */}
        <AdditionalCTAs />

      </main>

      {/* 9. FOOTER */}
      <footer className="bg-[#080808] border-t border-border-gray py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          
          {/* Logo & Credits */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 border border-brand flex items-center justify-center bg-black">
                <span className="text-brand font-serif text-lg italic font-bold">TV</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-[0.25em] font-semibold text-gray-500">Premium Terminal</span>
                <span className="text-xs font-serif font-light text-white">TradingView Elite</span>
              </div>
            </div>
            <p className="text-[#ffffff66] text-[11px] leading-relaxed mb-6 font-light">
              Simulated pricing suite. Fully responsive premium architecture.
            </p>
            <div className="flex gap-3">
              <div className="w-7 h-7 border border-border-gray hover:border-brand/50 flex items-center justify-center cursor-pointer transition-colors text-[10px] text-gray-500 hover:text-brand font-serif italic">✦</div>
              <div className="w-7 h-7 border border-border-gray hover:border-brand/50 flex items-center justify-center cursor-pointer transition-colors text-[10px] text-gray-500 hover:text-brand font-serif italic">✦</div>
              <div className="w-7 h-7 border border-border-gray hover:border-brand/50 flex items-center justify-center cursor-pointer transition-colors text-[10px] text-gray-500 hover:text-brand font-serif italic">✦</div>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-4">Products</h4>
            <ul className="text-gray-500 text-xs space-y-2">
              <li><a href="#" className="hover:text-brand transition-colors">Supercharts</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Stock Screener</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Economic Calendar</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Pine Script Library</a></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-4">Community</h4>
            <ul className="text-gray-500 text-xs space-y-2">
              <li><a href="#" className="hover:text-brand transition-colors">Social Network</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Wall of Love</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Moderator House</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Refer a friend</a></li>
            </ul>
          </div>

          {/* Links 3 */}
          <div>
            <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-4">Company</h4>
            <ul className="text-gray-500 text-xs space-y-2">
              <li><a href="#" className="hover:text-brand transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-brand transition-colors">Vulnerability disclosure</a></li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border-gray flex flex-col md:flex-row justify-between gap-6 items-center">
          <div className="flex gap-4 text-xs text-gray-500 font-bold">
            <span className="cursor-pointer hover:text-white">English</span>
            <span className="text-gray-700">|</span>
            <span className="cursor-pointer hover:text-white">한국어</span>
            <span className="text-gray-700">|</span>
            <span className="cursor-pointer hover:text-white">USD ($)</span>
          </div>
          <p className="text-gray-500 text-[10px] text-center md:text-right max-w-xl leading-normal">
            Select market data provided by ICE Data Services. Select reference data provided by FactSet. Copyright © 2026 TradingView, Inc. All rights reserved.
          </p>
        </div>
      </footer>

      {/* 10. CHECKOUT MODAL WINDOW */}
      {selectedPlanForCheckout && (
        <CheckoutModal 
          isOpen={isCheckoutOpen}
          onClose={() => {
            setIsCheckoutOpen(false);
            setSelectedPlanForCheckout(null);
          }}
          plan={selectedPlanForCheckout}
          isAnnual={isAnnual}
          currency={currency}
          onSuccess={handleCheckoutSuccess}
          userEmail={currentUserEmail}
        />
      )}

    </div>
  );
}
