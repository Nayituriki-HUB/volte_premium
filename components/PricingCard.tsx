
import React from 'react';
import { PricingPlan, SubscriptionTier } from '../types';
import { CheckIcon } from '../constants';

interface PricingCardProps {
  plan: PricingPlan;
  billingCycle: 'monthly' | 'yearly';
  onSubscribe: (plan: PricingPlan, cycle: 'monthly' | 'yearly') => void;
  currentTier: SubscriptionTier;
}

export const PricingCard: React.FC<PricingCardProps> = ({ plan, billingCycle, onSubscribe, currentTier }) => {
  const isCurrentPlan = plan.tier === currentTier;
  const isUpgrade = plan.tier > currentTier;
  const price = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly;
  const period = billingCycle === 'monthly' ? '/month' : '/year';

  const cardClasses = `
    border rounded-2xl p-8 flex flex-col transition-all duration-300
    ${plan.isPopular ? 'border-brand-purple scale-105 bg-brand-gray-800' : 'border-brand-gray-700 bg-brand-gray-900'}
  `;
  
  const buttonClasses = `
    w-full py-3 mt-8 font-semibold rounded-lg transition-colors duration-200
    ${isCurrentPlan 
        ? 'bg-brand-gray-700 text-brand-gray-200 cursor-not-allowed' 
        : `text-white ${plan.isPopular ? 'bg-brand-purple hover:bg-brand-purple-light' : 'bg-brand-gray-600 hover:bg-brand-gray-700'}`
    }
  `;

  return (
    <div className={cardClasses}>
      {plan.isPopular && (
        <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
          <span className="bg-brand-purple text-white text-xs font-semibold px-4 py-1 rounded-full uppercase">Most Popular</span>
        </div>
      )}
      <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
      <p className="mt-4 text-brand-gray-200">
        Best for individuals looking for exclusive content.
      </p>
      <div className="mt-6">
        <span className="text-5xl font-extrabold text-white">${price}</span>
        <span className="text-lg font-medium text-brand-gray-200">{period}</span>
      </div>
      <ul className="mt-8 space-y-4 text-brand-gray-200 flex-grow">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <CheckIcon className="w-6 h-6 text-brand-purple mr-3 flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button 
        onClick={() => !isCurrentPlan && onSubscribe(plan, billingCycle)} 
        disabled={isCurrentPlan}
        className={buttonClasses}
      >
        {isCurrentPlan ? 'Current Plan' : (isUpgrade ? plan.cta : 'Select Plan')}
      </button>
    </div>
  );
};
