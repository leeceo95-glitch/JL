import { Plan, Review, FAQ, ComparisonRow } from './types';

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free Starter',
    monthlyPriceUSD: 0,
    annualPriceUSD: 0,
    savingTextUSD: 'Always $0',
    features: [
      '1 chart per tab',
      '2 indicators per chart',
      '3 active price alerts',
      '10K historical bars limit',
      'Standard candle timeframes'
    ],
    keyFeatures: [
      '1 chart per tab',
      '2 indicators per chart',
      '3 price alerts'
    ],
    color: 'from-gray-700 to-gray-900'
  },
  {
    id: 'essential',
    name: 'Essential',
    monthlyPriceUSD: 14.95,
    annualPriceUSD: 12.95,
    savingTextUSD: 'Save $24 a year',
    features: [
      '2 charts per tab',
      '5 indicators per chart',
      '10K historical bars',
      '20 active price alerts',
      'Ad-free trading experience',
      'Bar replay on historical candles',
      'Volume Profile indicators',
      'Custom time intervals'
    ],
    keyFeatures: [
      '2 charts per tab',
      '5 indicators per chart',
      '10K historical bars',
      '20 price alerts',
      'Ad-free layout'
    ],
    color: 'from-blue-600 to-indigo-700'
  },
  {
    id: 'plus',
    name: 'Plus',
    monthlyPriceUSD: 34.95,
    annualPriceUSD: 29.95,
    savingTextUSD: 'Save $60 a year',
    features: [
      '4 charts per tab',
      '10 indicators per chart',
      '20K historical bars',
      '100 active price alerts',
      'Intraday exotic charts',
      '2 devices active simultaneously',
      'Volume Profile suite',
      'Advanced custom formula alert logic'
    ],
    keyFeatures: [
      '4 charts per tab',
      '10 indicators per chart',
      '20K historical bars',
      '100 price alerts',
      '2 simultaneous devices'
    ],
    color: 'from-indigo-600 to-purple-700'
  },
  {
    id: 'premium',
    name: 'Premium',
    monthlyPriceUSD: 69.95,
    annualPriceUSD: 59.95,
    savingTextUSD: 'Save $120 a year',
    popular: true,
    badge: 'MOST POPULAR',
    features: [
      '8 charts per tab',
      '25 indicators per chart',
      '50K historical bars',
      '400 active price alerts',
      'Second-based candle intervals',
      '5 devices active simultaneously',
      'Priority live customer support',
      'Auto-recognition of chart patterns',
      'Unlimited custom layouts'
    ],
    keyFeatures: [
      '8 charts per tab',
      '25 indicators per chart',
      '50K historical bars',
      '400 price alerts',
      '5 simultaneous devices'
    ],
    color: 'from-brand to-violet-600'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    platform: 'instagram',
    handle: '@bella_tradesurfer',
    content: 'TradingView has completely transformed my entry points. I can code my own indicators and save them in the cloud!',
    likes: 342,
    timestamp: '2 hours ago'
  },
  {
    id: 'rev-2',
    platform: 'twitter',
    handle: '@cenobar',
    content: 'Nothing comes close to the fluid charting engine of TradingView. 8 charts per tab with Premium allows me to monitor multiple indices in real-time!',
    likes: 1205,
    timestamp: '1 day ago'
  },
  {
    id: 'rev-3',
    platform: 'instagram',
    handle: '@jb_fx_',
    content: 'Best purchase of my trading career. The mobile app syncs flawlessly with my custom desktop layouts.',
    likes: 89,
    timestamp: '3 days ago'
  },
  {
    id: 'rev-4',
    platform: 'instagram',
    handle: '@roxanna_fx',
    content: 'I live for the community scripts! Thousands of brilliant open-source indicators built by fellow quantitative minds.',
    likes: 512,
    timestamp: '4 days ago'
  },
  {
    id: 'rev-5',
    platform: 'twitter',
    handle: '@quant_legend',
    content: 'Backtesting multi-timeframe strategies with 50K historical bars has saved me thousands in trial-and-error capital. Essential upgrade!',
    likes: 231,
    timestamp: '5 days ago'
  },
  {
    id: 'rev-6',
    platform: 'twitter',
    handle: '@chart_wizard',
    content: 'Can we talk about the speed? Moving through hundreds of tickers is ultra-smooth. Best-in-class performance hands down.',
    likes: 418,
    timestamp: '1 week ago'
  }
];

export const FAQS: FAQ[] = [
  {
    id: 'faq-1',
    question: 'Is it safe to buy subscriptions?',
    answer: 'Yes — your payments are secure. TradingView does not store any of your payment credentials. Your payment information is securely encrypted and passed directly to audited payment providers (like Stripe or PayPal) with TLS 1.3 standards.',
    category: 'billing'
  },
  {
    id: 'faq-2',
    question: 'Can I pay with crypto?',
    answer: 'Absolutely! You can purchase both monthly and annual subscriptions using popular cryptocurrencies including BTC, ETH, USDT, USDC, and BNB. Cryptographic payments can be executed securely via Binance Pay, Coinbase Commerce, or native on-chain transfers.',
    category: 'crypto'
  },
  {
    id: 'faq-3',
    question: 'What is your Refund Policy?',
    answer: 'Refunds are available for annual plans only. To request a refund, please contact support within 14 calendar days of your payment. Monthly plans and cryptocurrency payments are non-refundable.',
    category: 'billing'
  },
  {
    id: 'faq-4',
    question: 'How long does the free trial last?',
    answer: 'All paid plans (Essential, Plus, and Premium) include a risk-free 30-day free trial. If you cancel before the 30-day period ends, you will not be charged a single penny. You can cancellation easily inside your user settings page with a single click.',
    category: 'account'
  },
  {
    id: 'faq-5',
    question: 'Can I downgrade or upgrade my subscription later?',
    answer: 'Yes! You can adjust your plan at any time. When upgrading, your remaining credit from the previous billing is automatically prorated and deducted from your new purchase. Downgrades take effect at the end of the current billing cycle.',
    category: 'account'
  },
  {
    id: 'faq-6',
    question: 'Do you offer educational discounts?',
    answer: 'Yes, we love supporting academic research! Students and educators from accredited universities can apply for our Academic Partner initiative to unlock up to 50% discount or free classroom configurations. Use the Academic Partner application form below to apply.',
    category: 'features'
  }
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  // Charting
  {
    feature: 'Charts per tab',
    category: 'Charting',
    basic: '1',
    essential: '2',
    plus: '4',
    premium: '8',
    tooltip: 'The number of simultaneous interactive charts in a single browser tab or workspace window.'
  },
  {
    feature: 'Indicators per chart',
    category: 'Charting',
    basic: '2',
    essential: '5',
    plus: '10',
    premium: '25',
    tooltip: 'Maximum number of technical overlays or indicators you can apply onto a single active chart.'
  },
  {
    feature: 'Historical bars',
    category: 'Charting',
    basic: '10K limit',
    essential: '10K bars',
    plus: '20K bars',
    premium: '50K bars',
    tooltip: 'Maximum depth of historical price candles available for charting, analysis, or backtesting.'
  },
  {
    feature: 'Timeframes',
    category: 'Charting',
    basic: 'Standard',
    essential: 'Standard + Custom',
    plus: 'Intraday custom',
    premium: 'Down to 1-second candles',
    tooltip: 'Candlestick interval widths. Premium allows precise sub-minute second-by-second data.'
  },
  {
    feature: 'Bar Replay',
    category: 'Charting',
    basic: 'Daily only',
    essential: 'Intraday candles',
    plus: 'Intraday candles',
    premium: 'Intraday + tick replay',
    tooltip: 'Allows playing back historical price bars to backtest manual trading strategies manually.'
  },

  // Alerts
  {
    feature: 'Active price alerts',
    category: 'Alerts',
    basic: '3 active',
    essential: '20 active',
    plus: '100 active',
    premium: '400 active',
    tooltip: 'Maximum number of concurrent real-time price alerts active on our lightning-fast servers.'
  },
  {
    feature: 'Alert duration',
    category: 'Alerts',
    basic: '2 months',
    essential: '2 months',
    plus: 'Open-ended',
    premium: 'Open-ended (never expire)',
    tooltip: 'How long active alerts remain active before naturally expiring if not triggered.'
  },
  {
    feature: 'SMS/Email instant notifications',
    category: 'Alerts',
    basic: false,
    essential: true,
    plus: true,
    premium: true,
    tooltip: 'Receive real-time push alerts, emails, or cell SMS notifications when levels cross.'
  },

  // Extras
  {
    feature: 'Ad-free experience',
    category: 'Extras',
    basic: false,
    essential: true,
    plus: true,
    premium: true,
    tooltip: 'Remove all advertisement sidebars, banner popups, or marketing noise for absolute charting focus.'
  },
  {
    feature: 'Simultaneous active devices',
    category: 'Extras',
    basic: '1 active',
    essential: '1 active',
    plus: '2 active devices',
    premium: '5 active devices',
    tooltip: 'Number of different devices (computer, tablet, phone) logged into your account simultaneously.'
  },
  {
    feature: 'Pine Script Backtesting',
    category: 'Extras',
    basic: 'Basic',
    essential: 'Standard speed',
    plus: '2x faster',
    premium: '4x faster + Deep Backtesting',
    tooltip: 'Execute quantitative code written in our custom Pine Script language across historical arrays.'
  },
  {
    feature: 'Volume Profile',
    category: 'Extras',
    basic: false,
    essential: 'Basic',
    plus: 'Full suite',
    premium: 'Full suite + session-based',
    tooltip: 'A highly advanced charting tool showing trading activity at specific price levels.'
  },
  {
    feature: 'Priority Customer Support',
    category: 'Extras',
    basic: 'None',
    essential: 'Low',
    plus: 'Medium',
    premium: 'Highest priority (under 5 mins)',
    tooltip: 'Speed at which our dedicated support desk responds to configuration or account questions.'
  }
];
