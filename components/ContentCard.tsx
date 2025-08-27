
import React from 'react';
import { ContentItem, SubscriptionTier } from '../types';
import { LockIcon } from '../constants';

interface ContentCardProps {
  item: ContentItem;
  userTier: SubscriptionTier;
  onClick: (item: ContentItem) => void;
}

export const ContentCard: React.FC<ContentCardProps> = ({ item, userTier, onClick }) => {
  const hasAccess = userTier >= item.tier;

  const tierPill = (tier: SubscriptionTier) => {
    switch(tier) {
      case SubscriptionTier.FREE:
        return <span className="bg-green-500 text-white text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">Free</span>;
      case SubscriptionTier.PREMIUM:
        return <span className="bg-blue-500 text-white text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">Premium</span>;
      case SubscriptionTier.VIP:
        return <span className="bg-purple-500 text-white text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">VIP</span>;
      default:
        return null;
    }
  };

  return (
    <div 
      className={`bg-brand-gray-800 rounded-lg overflow-hidden shadow-lg group transition-all duration-300 transform hover:scale-105 ${hasAccess ? 'cursor-pointer' : ''}`}
      onClick={() => hasAccess && onClick(item)}
    >
      <div className="relative">
        <img className={`w-full h-48 object-cover ${!hasAccess ? 'filter grayscale' : 'group-hover:opacity-90'}`} src={item.thumbnailUrl} alt={item.title} />
        {!hasAccess && (
          <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white p-4">
            <LockIcon className="w-12 h-12 mb-2"/>
            <span className="font-bold text-center">Requires {SubscriptionTier[item.tier]} Access</span>
          </div>
        )}
         <div className="absolute top-2 left-2">{tierPill(item.tier)}</div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
        <p className="text-brand-gray-200 text-sm">{item.description}</p>
      </div>
    </div>
  );
};
