
import { PricingPlan, ContentItem, SubscriptionTier } from './types';

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan_free',
    name: 'Basic',
    tier: SubscriptionTier.FREE,
    priceMonthly: 0,
    priceYearly: 0,
    features: [
      'Access to public articles',
      'Limited content library',
      'Community forum access',
    ],
    cta: 'Current Plan',
    isPopular: false,
  },
  {
    id: 'plan_premium',
    name: 'Premium',
    tier: SubscriptionTier.PREMIUM,
    priceMonthly: 15,
    priceYearly: 144,
    features: [
      'All Basic features',
      'Full content library access',
      'Exclusive video courses',
      'Downloadable resources',
    ],
    cta: 'Upgrade to Premium',
    isPopular: true,
  },
  {
    id: 'plan_vip',
    name: 'VIP',
    tier: SubscriptionTier.VIP,
    priceMonthly: 45,
    priceYearly: 480,
    features: [
      'All Premium features',
      '1-on-1 monthly sessions',
      'Early access to new content',
      'VIP community badge',
    ],
    cta: 'Go VIP',
    isPopular: false,
  },
];

export const CONTENT_ITEMS: ContentItem[] = [
  {
    id: 'content_1',
    title: 'Getting Started with Modern React',
    description: 'A foundational course covering hooks, context, and modern state management patterns.',
    tier: SubscriptionTier.FREE,
    type: 'course',
    thumbnailUrl: 'https://picsum.photos/seed/react/600/400',
    duration: '1h 45m',
    fullContent: 'This is the full content for the React course. In a real app, this would be a video player or detailed article markdown.',
  },
  {
    id: 'content_2',
    title: 'Advanced Tailwind CSS Techniques',
    description: 'Master Tailwind with plugins, custom configurations, and performance optimizations.',
    tier: SubscriptionTier.PREMIUM,
    type: 'video',
    thumbnailUrl: 'https://picsum.photos/seed/tailwind/600/400',
    duration: '58m',
    fullContent: 'Full content for the Advanced Tailwind video.',
  },
  {
    id: 'content_3',
    title: 'The Art of UI/UX Design',
    description: 'Learn the principles of creating beautiful and user-friendly interfaces from scratch.',
    tier: SubscriptionTier.PREMIUM,
    type: 'course',
    thumbnailUrl: 'https://picsum.photos/seed/uiux/600/400',
    duration: '3h 12m',
    fullContent: 'Full content for The Art of UI/UX Design course.',
  },
  {
    id: 'content_4',
    title: 'Building Scalable APIs with Node.js',
    description: 'An in-depth look at creating robust and scalable backend services.',
    tier: SubscriptionTier.VIP,
    type: 'course',
    thumbnailUrl: 'https://picsum.photos/seed/nodejs/600/400',
    duration: '4h 30m',
    fullContent: 'Full content for the VIP-only Node.js course.',
  },
    {
    id: 'content_5',
    title: 'State of Global Finance in 2024',
    description: 'An exclusive article analyzing the current trends in the financial market.',
    tier: SubscriptionTier.PREMIUM,
    type: 'article',
    thumbnailUrl: 'https://picsum.photos/seed/finance/600/400',
    fullContent: 'This is a detailed article on global finance. It would contain charts and in-depth analysis for premium subscribers.',
  },
  {
    id: 'content_6',
    title: 'AI Prompt Engineering Masterclass',
    description: 'Unlock the full potential of generative AI with advanced prompt engineering.',
    tier: SubscriptionTier.VIP,
    type: 'course',
    thumbnailUrl: 'https://picsum.photos/seed/ai/600/400',
    duration: '2h 5m',
    fullContent: 'This masterclass is reserved for our VIP members, covering exclusive techniques.',
  },
];

export const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const LockIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 00-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
);

export const XCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
