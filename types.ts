
export enum Page {
  Home = 'HOME',
  Content = 'CONTENT',
  Pricing = 'PRICING',
  Profile = 'PROFILE',
  ContentDetail = 'CONTENT_DETAIL',
}

export enum SubscriptionTier {
  FREE = 0,
  PREMIUM = 1,
  VIP = 2,
}

export interface User {
  id: string;
  name: string;
  email: string;
  subscription: {
    tier: SubscriptionTier;
    plan: 'monthly' | 'yearly';
    expiry: string;
  } | null;
}

export interface ContentItem {
  id: string;
  title: string;
  description: string;
  tier: SubscriptionTier;
  type: 'video' | 'article' | 'course';
  thumbnailUrl: string;
  duration?: string; // for videos/courses
  fullContent: string; // can be markdown, html, or video url
}

export interface PricingPlan {
  id: string;
  name: string;
  tier: SubscriptionTier;
  priceMonthly: number;
  priceYearly: number;
  features: string[];
  cta: string;
  isPopular: boolean;
}

export interface NotificationType {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}
