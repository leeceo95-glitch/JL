export enum Currency {
  USD = 'USD',
  EUR = 'EUR',
  KRW = 'KRW',
  JPY = 'JPY'
}

export interface CurrencyDetails {
  symbol: string;
  rate: number; // exchange rate from USD
  suffix?: string;
}

export const CurrencyMap: Record<Currency, CurrencyDetails> = {
  [Currency.USD]: { symbol: '$', rate: 1 },
  [Currency.EUR]: { symbol: '€', rate: 0.92 },
  [Currency.KRW]: { symbol: '₩', rate: 1380, suffix: '' },
  [Currency.JPY]: { symbol: '¥', rate: 155, suffix: '' }
};

export interface Plan {
  id: 'free' | 'essential' | 'plus' | 'premium';
  name: string;
  monthlyPriceUSD: number;
  annualPriceUSD: number; // Price per month when billed annually
  specialPriceUSD?: number;
  badge?: string;
  savingTextUSD: string;
  popular?: boolean;
  features: string[];
  keyFeatures: string[];
  color: string;
}

export interface Review {
  id: string;
  platform: 'twitter' | 'instagram';
  handle: string;
  content: string;
  likes: number;
  likedByUser?: boolean;
  timestamp: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'billing' | 'account' | 'crypto' | 'features';
}

export interface ComparisonRow {
  feature: string;
  category: string;
  basic: string | boolean;
  essential: string | boolean;
  plus: string | boolean;
  premium: string | boolean;
  tooltip?: string;
}

export interface WizardAnswers {
  chartsPerTab: number;
  indicatorsPerChart: number;
  priceAlerts: number;
  historicalBars: '10k' | '20k' | '50k';
  adFree: boolean;
  barReplay: boolean;
  multiDevices: boolean;
}
