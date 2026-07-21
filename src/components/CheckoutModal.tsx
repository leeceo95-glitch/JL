import React, { useState } from 'react';
import { X, Check, CreditCard, Shield, AlertCircle, ShoppingBag, Coins, Gift, Mail, ArrowRight, UserCheck } from 'lucide-react';
import { Plan, Currency, CurrencyMap } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: Plan;
  isAnnual: boolean;
  currency: Currency;
  onSuccess: (planId: string) => void;
  userEmail: string;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  plan,
  isAnnual,
  currency,
  onSuccess,
  userEmail: initialUserEmail
}: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState(initialUserEmail || '');
  const [password, setPassword] = useState('');
  const [isRegistered, setIsRegistered] = useState(!!initialUserEmail);
  
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'crypto'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardName, setCardName] = useState('');
  const [cryptoCoin, setCryptoCoin] = useState('USDT');
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const curr = CurrencyMap[currency];
  const originalPrice = isAnnual ? plan.annualPriceUSD : plan.monthlyPriceUSD;
  const localPrice = originalPrice * curr.rate;
  const taxPrice = localPrice * 0.1; // 10% VAT
  const totalPrice = localPrice + taxPrice;

  const formatPrice = (amount: number) => {
    return `${curr.symbol}${amount.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}${curr.suffix ?? ''}`;
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Please enter a valid email';
    
    if (!isRegistered && password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setStep(2);
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (paymentMethod === 'card') {
      if (!cardNumber.replace(/\s/g, '').match(/^\d{16}$/)) {
        newErrors.cardNumber = 'Card number must be 16 digits';
      }
      if (!expiry.match(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/)) {
        newErrors.expiry = 'Expiry date must be in MM/YY format';
      }
      if (!cvc.match(/^\d{3,4}$/)) {
        newErrors.cvc = 'CVC must be 3 or 4 digits';
      }
      if (!cardName.trim()) {
        newErrors.cardName = 'Cardholder name is required';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsProcessing(true);

    // Simulate Payment Processor Delay
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
      onSuccess(plan.id);
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm transition-opacity" id="checkout-modal-container">
      <div 
        className="relative w-full max-w-2xl bg-[#0a0a0a] border border-border-gray rounded-none shadow-2xl overflow-hidden flex flex-col md:flex-row"
        id="checkout-modal-content"
      >
        {/* Left column - order summary */}
        <div className="w-full md:w-5/12 bg-[#050505] p-6 md:p-8 border-r border-border-gray flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <ShoppingBag className="text-brand w-5 h-5" />
              <span className="text-xs uppercase tracking-widest font-bold text-gray-400">Order Summary</span>
            </div>

            <div className="mb-6">
              <div className="text-[9px] font-bold text-brand uppercase tracking-widest mb-2">
                {plan.badge || 'PRO UPGRADE'}
              </div>
              <h4 className="text-2xl font-serif font-light text-white leading-tight mb-2 italic">
                {plan.name}
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                30-Day Free Trial included. You won't be billed until {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}. Cancel anytime with 1 click.
              </p>
            </div>

            <div className="space-y-3 pt-6 border-t border-border-gray text-sm">
              <div className="flex justify-between text-gray-400">
                <span>Billing cycle</span>
                <span className="text-white font-medium">{isAnnual ? 'Annually' : 'Monthly'}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Base Price</span>
                <span className="text-white font-medium">{formatPrice(localPrice)}/mo</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Estimated Tax (10%)</span>
                <span className="text-white font-medium">{formatPrice(taxPrice)}/mo</span>
              </div>
              
              <div className="pt-3 border-t border-dashed border-border-gray">
                <div className="flex justify-between text-xs text-brand font-semibold mb-1">
                  <span>Due Today (Trial Period)</span>
                  <span>{formatPrice(0)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-white">
                  <span>Then {formatPrice(totalPrice)}</span>
                  <span className="text-xs text-gray-400 self-end mb-1">/mo</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-border-gray hidden md:block">
            <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
              <Shield className="w-3.5 h-3.5 text-green-500 shrink-0" />
              <span>TLS 1.3 Secure Encryption</span>
            </div>
            <p className="text-[10px] text-gray-500 leading-normal">
              Your payment credentials are processed directly via secure payment tokens. We never store credit card numbers on our server.
            </p>
          </div>
        </div>

        {/* Right column - interactive action forms */}
        <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-gray-400">
              <span className={`px-2 py-0.5 border ${step >= 1 ? 'border-brand text-brand font-bold' : 'border-border-gray'}`}>1</span>
              <span>Account</span>
              <span className="text-gray-600">/</span>
              <span className={`px-2 py-0.5 border ${step >= 2 ? 'border-brand text-brand font-bold' : 'border-border-gray'}`}>2</span>
              <span>Payment</span>
              <span className="text-gray-600">/</span>
              <span className={`px-2 py-0.5 border ${step >= 3 ? 'border-brand text-brand font-bold' : 'border-border-gray'}`}>3</span>
              <span>Done</span>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 hover:bg-border-gray/50 rounded-full text-gray-400 hover:text-white transition-colors"
              id="close-checkout-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Area */}
          <div className="flex-grow">
            {step === 1 && (
              <form onSubmit={handleStep1Submit} className="space-y-4" id="checkout-step1-form">
                <div>
                  <h3 className="text-xl font-serif font-light italic text-white mb-1">Create or link your account</h3>
                  <p className="text-xs text-gray-400">We will save your trial configuration to this account.</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1">Email Address</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      placeholder="you@example.com"
                      className="w-full bg-black border border-border-gray rounded-none px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand transition-colors"
                      required
                    />
                    {errors.email && (
                      <div className="flex items-center gap-1 mt-1 text-xs text-red-500">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </div>
                    )}
                  </div>

                  {!isRegistered ? (
                    <div>
                      <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1">Password</label>
                      <input 
                        type="password" 
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (errors.password) setErrors({ ...errors, password: '' });
                        }}
                        placeholder="••••••••"
                        className="w-full bg-black border border-border-gray rounded-none px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand transition-colors"
                        required
                      />
                      {errors.password && (
                        <div className="flex items-center gap-1 mt-1 text-xs text-red-500">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.password}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="bg-brand/10 border border-brand/20 rounded-none p-3.5 flex items-start gap-3">
                      <UserCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-white uppercase tracking-wider">Registered & Connected</p>
                        <p className="text-[11px] text-gray-400 leading-relaxed">Your profile is linked. Proceed with security authorization.</p>
                      </div>
                    </div>
                  )}
                </div>

                {!initialUserEmail && (
                  <div className="flex items-center gap-2 pt-2">
                    <input 
                      type="checkbox" 
                      id="registered-toggle"
                      checked={isRegistered}
                      onChange={(e) => {
                        setIsRegistered(e.target.checked);
                        setErrors({});
                      }}
                      className="rounded-none border-border-gray bg-black text-brand focus:ring-0 w-4 h-4 cursor-pointer"
                    />
                    <label htmlFor="registered-toggle" className="text-xs text-gray-300 cursor-pointer select-none font-medium">
                      I already have an account on this system
                    </label>
                  </div>
                )}

                <button 
                  type="submit"
                  className="w-full bg-brand hover:bg-brand-hover text-black font-bold py-4 px-4 rounded-none text-xs uppercase tracking-widest flex items-center justify-center gap-2 mt-6 transition-all"
                >
                  <span>Continue to payment details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handlePayment} className="space-y-4" id="checkout-step2-form">
                <div>
                  <h3 className="text-xl font-serif font-light italic text-white mb-1">Enter billing information</h3>
                  <p className="text-xs text-gray-400">Choose a method. You will not be charged today.</p>
                </div>

                {/* Tabs */}
                <div className="grid grid-cols-2 gap-2 p-1 bg-black border border-border-gray rounded-none">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2 px-3 rounded-none text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${paymentMethod === 'card' ? 'bg-brand text-black font-extrabold' : 'text-gray-400 hover:text-white'}`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    Credit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('crypto')}
                    className={`py-2 px-3 rounded-none text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${paymentMethod === 'crypto' ? 'bg-brand text-black font-extrabold' : 'text-gray-400 hover:text-white'}`}
                  >
                    <Coins className="w-3.5 h-3.5" />
                    Cryptocurrency
                  </button>
                </div>

                {paymentMethod === 'card' ? (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1">Cardholder Name</label>
                      <input 
                        type="text"
                        placeholder="John Doe"
                        value={cardName}
                        onChange={(e) => {
                          setCardName(e.target.value);
                          if (errors.cardName) setErrors({ ...errors, cardName: '' });
                        }}
                        className="w-full bg-black border border-border-gray rounded-none px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand"
                        required
                      />
                      {errors.cardName && <p className="text-xs text-red-500 mt-1">{errors.cardName}</p>}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1">Card Number</label>
                      <input 
                        type="text"
                        placeholder="4111 2222 3333 4444"
                        value={cardNumber}
                        onChange={(e) => {
                          // Format with spaces
                          const clean = e.target.value.replace(/\s/g, '');
                          const formatted = clean.replace(/(\d{4})/g, '$1 ').trim();
                          setCardNumber(formatted.substring(0, 19));
                          if (errors.cardNumber) setErrors({ ...errors, cardNumber: '' });
                        }}
                        className="w-full bg-black border border-border-gray rounded-none px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand"
                        required
                      />
                      {errors.cardNumber && <p className="text-xs text-red-500 mt-1">{errors.cardNumber}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1">Expiration</label>
                        <input 
                          type="text"
                          placeholder="MM/YY"
                          value={expiry}
                          onChange={(e) => {
                            let clean = e.target.value.replace(/\D/g, '');
                            if (clean.length > 2) {
                              clean = clean.substring(0, 2) + '/' + clean.substring(2, 4);
                            }
                            setExpiry(clean.substring(0, 5));
                            if (errors.expiry) setErrors({ ...errors, expiry: '' });
                          }}
                          className="w-full bg-black border border-border-gray rounded-none px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand"
                          required
                        />
                        {errors.expiry && <p className="text-xs text-red-500 mt-1">{errors.expiry}</p>}
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-1">CVC / CVV</label>
                        <input 
                          type="password"
                          placeholder="123"
                          value={cvc}
                          onChange={(e) => {
                            setCvc(e.target.value.replace(/\D/g, '').substring(0, 4));
                            if (errors.cvc) setErrors({ ...errors, cvc: '' });
                          }}
                          className="w-full bg-black border border-border-gray rounded-none px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand"
                          required
                        />
                        {errors.cvc && <p className="text-xs text-red-500 mt-1">{errors.cvc}</p>}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 py-2">
                    <div className="bg-[#050505] p-4 rounded-none border border-border-gray">
                      <p className="text-xs text-gray-300 leading-relaxed mb-3 font-light">
                        Pay instantly using cryptocurrency. We generate a direct secure wallet address or connect to your Binance account.
                      </p>
                      
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Select Asset</label>
                      <select 
                        value={cryptoCoin}
                        onChange={(e) => setCryptoCoin(e.target.value)}
                        className="w-full bg-black border border-border-gray rounded-none px-3 py-2 text-sm text-white focus:outline-none focus:border-brand"
                      >
                        <option value="USDT">USDT (Tether USD - TRC20/ERC20)</option>
                        <option value="BTC">BTC (Bitcoin Mainnet)</option>
                        <option value="ETH">ETH (Ethereum Mainnet)</option>
                        <option value="USDC">USDC (USD Coin - Multi-chain)</option>
                        <option value="BNB">BNB (BNB Smart Chain)</option>
                      </select>
                    </div>

                    <div className="p-3.5 bg-brand/10 border border-brand/20 rounded-none flex gap-3 items-center">
                      <Coins className="text-brand w-5 h-5 shrink-0" />
                      <p className="text-xs text-gray-300 leading-normal font-light">
                        No credit card details will be collected. Your 30-day trial activates instantly after sending mock network transaction.
                      </p>
                    </div>
                  </div>
                )}

                <div className="pt-2 text-[11px] text-gray-500 flex gap-2">
                  <input type="checkbox" id="terms-accept" defaultChecked required className="rounded-none border-border-gray bg-black text-brand focus:ring-0 mt-0.5" />
                  <label htmlFor="terms-accept" className="leading-snug">
                    I agree to the TradingView Subscription terms, Refund Policies, and automatically authorize monthly billing unless I cancel during trial.
                  </label>
                </div>

                <button 
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-brand hover:bg-brand-hover disabled:bg-brand/40 disabled:cursor-not-allowed text-black font-bold py-4 px-4 rounded-none text-xs uppercase tracking-widest flex items-center justify-center gap-2 mt-4 transition-all"
                >
                  {isProcessing ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Securing transaction...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Start my risk-free 30 days trial</span>
                    </>
                  )}
                </button>
              </form>
            )}

            {step === 3 && (
              <div className="space-y-6 text-center py-8" id="checkout-success-view">
                <div className="w-16 h-16 bg-brand/10 text-brand rounded-none flex items-center justify-center mx-auto mb-4 border border-brand/20">
                  <Check className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-3xl font-serif font-light text-white italic">Congratulations!</h3>
                  <p className="text-sm text-gray-300">Your premium 30-day trial has been activated successfully!</p>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto">
                    Account: <span className="text-brand font-medium">{email}</span> has been upgraded to <span className="text-white font-bold">{plan.name}</span>. No charges will hit your account today.
                  </p>
                </div>

                <div className="bg-[#050505] p-5 rounded-none max-w-sm mx-auto text-left text-xs space-y-2.5 border border-border-gray">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Activated Plan:</span>
                    <span className="font-bold text-white uppercase tracking-wider text-[10px]">{plan.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Current Price:</span>
                    <span className="font-bold text-brand uppercase tracking-wider text-[10px]">Free ($0.00 / 30 days)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">First bill date:</span>
                    <span className="font-bold text-white">
                      {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <button 
                  onClick={onClose}
                  className="bg-brand hover:bg-brand-hover text-black font-bold py-4 px-8 rounded-none text-xs uppercase tracking-widest transition-all"
                  id="start-charting-btn"
                >
                  Start Charting Now
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
