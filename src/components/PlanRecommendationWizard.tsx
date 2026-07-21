import React, { useState } from 'react';
import { HelpCircle, ChevronRight, CheckCircle2, RefreshCw, Star } from 'lucide-react';
import { WizardAnswers, Plan } from '../types';
import { PLANS } from '../data';

interface PlanRecommendationWizardProps {
  onSelectPlan: (planId: 'free' | 'essential' | 'plus' | 'premium') => void;
}

export default function PlanRecommendationWizard({ onSelectPlan }: PlanRecommendationWizardProps) {
  const [answers, setAnswers] = useState<WizardAnswers>({
    chartsPerTab: 1,
    indicatorsPerChart: 2,
    priceAlerts: 3,
    historicalBars: '10k',
    adFree: false,
    barReplay: false,
    multiDevices: false
  });

  const [recommendedPlan, setRecommendedPlan] = useState<Plan | null>(null);

  const handleCalculate = () => {
    // Recommendation logic:
    let recommended: 'free' | 'essential' | 'plus' | 'premium' = 'free';

    // Premium triggers
    if (
      answers.chartsPerTab > 4 ||
      answers.indicatorsPerChart > 10 ||
      answers.priceAlerts > 100 ||
      answers.historicalBars === '50k'
    ) {
      recommended = 'premium';
    }
    // Plus triggers
    else if (
      answers.chartsPerTab > 2 ||
      answers.indicatorsPerChart > 5 ||
      answers.priceAlerts > 20 ||
      answers.historicalBars === '20k' ||
      answers.multiDevices
    ) {
      recommended = 'plus';
    }
    // Essential triggers
    else if (
      answers.chartsPerTab > 1 ||
      answers.indicatorsPerChart > 2 ||
      answers.priceAlerts > 3 ||
      answers.adFree ||
      answers.barReplay
    ) {
      recommended = 'essential';
    }

    const found = PLANS.find(p => p.id === recommended) || PLANS[0];
    setRecommendedPlan(found);
  };

  const handleReset = () => {
    setAnswers({
      chartsPerTab: 1,
      indicatorsPerChart: 2,
      priceAlerts: 3,
      historicalBars: '10k',
      adFree: false,
      barReplay: false,
      multiDevices: false
    });
    setRecommendedPlan(null);
  };

  return (
    <div className="bg-[#0a0a0a] border border-border-gray rounded-none p-6 md:p-8 max-w-4xl mx-auto my-16" id="recommendation-wizard">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-border-gray mb-6">
        <div>
          <span className="text-[10px] font-bold text-brand uppercase tracking-widest bg-brand/10 border border-brand/20 px-3 py-1.5 rounded-none">
            Smart Configurator
          </span>
          <h3 className="text-2xl font-serif font-light text-white mt-4 italic">
            Not sure <span className="not-italic">which plan fits you?</span>
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Toggle your routine trading parameters below to get an instant calculation of your ideal plan level.
          </p>
        </div>
        {recommendedPlan && (
          <button 
            onClick={handleReset}
            className="flex items-center gap-1.5 text-xs text-brand uppercase tracking-wider hover:text-white transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
            Reset configuration
          </button>
        )}
      </div>

      {!recommendedPlan ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8" id="wizard-form">
          {/* Sliders and radio options */}
          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-xs font-bold text-gray-300 uppercase mb-2">
                <span>Charts per single tab</span>
                <span className="text-brand font-mono font-bold text-sm">{answers.chartsPerTab} {answers.chartsPerTab === 8 ? 'or 8+' : ''}</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="8" 
                step="1"
                value={answers.chartsPerTab}
                onChange={(e) => setAnswers({ ...answers, chartsPerTab: parseInt(e.target.value) })}
                className="w-full h-1 bg-gray-800 appearance-none cursor-pointer accent-brand"
              />
              <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                <span>1 (Basic)</span>
                <span>2 (Essential)</span>
                <span>4 (Plus)</span>
                <span>8 (Premium)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-gray-300 uppercase mb-2">
                <span>Indicators per single chart</span>
                <span className="text-brand font-mono font-bold text-sm">{answers.indicatorsPerChart}</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="25" 
                step="1"
                value={answers.indicatorsPerChart}
                onChange={(e) => setAnswers({ ...answers, indicatorsPerChart: parseInt(e.target.value) })}
                className="w-full h-1 bg-gray-800 appearance-none cursor-pointer accent-brand"
              />
              <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                <span>1</span>
                <span>5</span>
                <span>10</span>
                <span>25+</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-gray-300 uppercase mb-2">
                <span>Active Server Price Alerts</span>
                <span className="text-brand font-mono font-bold text-sm">{answers.priceAlerts}</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="400" 
                step="5"
                value={answers.priceAlerts}
                onChange={(e) => setAnswers({ ...answers, priceAlerts: parseInt(e.target.value) })}
                className="w-full h-1 bg-gray-800 appearance-none cursor-pointer accent-brand"
              />
              <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                <span>3</span>
                <span>20 (Essential)</span>
                <span>100 (Plus)</span>
                <span>400 (Premium)</span>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <span className="block text-xs font-bold text-gray-300 uppercase mb-2">Historical Bars depth</span>
              <div className="grid grid-cols-3 gap-2">
                {(['10k', '20k', '50k'] as const).map((depth) => (
                  <button
                    key={depth}
                    type="button"
                    onClick={() => setAnswers({ ...answers, historicalBars: depth })}
                    className={`py-2 px-3 rounded-none text-xs font-bold uppercase tracking-wider border transition-all ${answers.historicalBars === depth ? 'bg-brand/15 border-brand text-brand' : 'border-border-gray bg-[#050505] text-gray-400 hover:text-white'}`}
                  >
                    {depth.toUpperCase()} Bars
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Ad-free Interface</p>
                  <p className="text-[10px] text-gray-400">Completely block side ads and marketing banners</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAnswers({ ...answers, adFree: !answers.adFree })}
                  className={`w-11 h-6 rounded-none p-1 transition-all ${answers.adFree ? 'bg-brand' : 'bg-black border border-border-gray'}`}
                >
                  <div className={`w-4 h-4 rounded-none transition-all ${answers.adFree ? 'translate-x-5 bg-black' : 'translate-x-0 bg-gray-500'}`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Bar Replay on historical candles</p>
                  <p className="text-[10px] text-gray-400">Play step-by-step price action for simulation</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAnswers({ ...answers, barReplay: !answers.barReplay })}
                  className={`w-11 h-6 rounded-none p-1 transition-all ${answers.barReplay ? 'bg-brand' : 'bg-black border border-border-gray'}`}
                >
                  <div className={`w-4 h-4 rounded-none transition-all ${answers.barReplay ? 'translate-x-5 bg-black' : 'translate-x-0 bg-gray-500'}`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Multi-Device Simultaneous Login</p>
                  <p className="text-[10px] text-gray-400">Log in concurrently via PC, Phone, and Tablet</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAnswers({ ...answers, multiDevices: !answers.multiDevices })}
                  className={`w-11 h-6 rounded-none p-1 transition-all ${answers.multiDevices ? 'bg-brand' : 'bg-black border border-border-gray'}`}
                >
                  <div className={`w-4 h-4 rounded-none transition-all ${answers.multiDevices ? 'translate-x-5 bg-black' : 'translate-x-0 bg-gray-500'}`} />
                </button>
              </div>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 pt-4">
            <button
              type="button"
              onClick={handleCalculate}
              className="w-full bg-brand hover:bg-brand-hover text-black font-bold py-4 rounded-none text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
              id="wizard-calculate-btn"
            >
              <span>Analyze & recommend plan</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-6 animate-fade-in" id="wizard-result">
          <div className="inline-flex items-center justify-center gap-1.5 bg-brand/10 border border-brand/20 px-4 py-1.5 rounded-none text-brand text-[10px] uppercase tracking-widest font-bold mb-4">
            <Star className="w-3.5 h-3.5 fill-brand" />
            AI recommendation complete
          </div>

          <h4 className="text-sm text-gray-400">Based on your parameters, we recommend:</h4>
          <h2 className="text-4xl font-serif font-light text-white mt-1 mb-6 uppercase tracking-wider italic">
            TradingView <span className="not-italic text-brand">{recommendedPlan.name}</span>
          </h2>

          <div className="bg-black/60 border border-border-gray max-w-md mx-auto rounded-none p-6 text-left text-xs mb-6 space-y-2.5">
            <p className="font-bold text-brand border-b border-border-gray/50 pb-2 mb-3 uppercase tracking-wider text-[10px]">Plan Highlights:</p>
            {recommendedPlan.keyFeatures.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0" />
                <span className="leading-snug">{feat}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <button
              type="button"
              onClick={() => onSelectPlan(recommendedPlan.id)}
              className="flex-1 bg-brand hover:bg-brand-hover text-black font-bold py-3.5 px-5 rounded-none text-xs uppercase tracking-wider transition-all"
            >
              Select & scroll to card
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="flex-1 border border-border-gray hover:bg-border-gray/30 text-gray-300 font-bold py-3.5 px-5 rounded-none text-xs uppercase tracking-wider transition-all"
            >
              Reconfigure
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
