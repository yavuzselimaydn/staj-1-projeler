import type { LucideIcon } from 'lucide-react';
import { Globe, Monitor, Smartphone } from 'lucide-react';

export const HOME_SUMMARY_BARS = ['h-[40%]', 'h-[70%]', 'h-[50%]', 'h-[90%]', 'h-[60%]', 'h-[80%]'] as const;

export const HOME_TRAFFIC_BARS = [
  { height: 'h-[35%]', opacity: 'opacity-60' },
  { height: 'h-[55%]', opacity: 'opacity-70' },
  { height: 'h-[45%]', opacity: 'opacity-65' },
  { height: 'h-[70%]', opacity: 'opacity-80' },
  { height: 'h-[60%]', opacity: 'opacity-75' },
  { height: 'h-[85%]', opacity: 'opacity-90' },
  { height: 'h-[75%]', opacity: 'opacity-85' },
  { height: 'h-[90%]', opacity: 'opacity-95' },
  { height: 'h-[65%]', opacity: 'opacity-80' },
  { height: 'h-[80%]', opacity: 'opacity-90' },
  { height: 'h-[50%]', opacity: 'opacity-70' },
  { height: 'h-[60%]', opacity: 'opacity-75' },
  { height: 'h-[75%]', opacity: 'opacity-85' },
  { height: 'h-[95%]', opacity: 'opacity-100' },
  { height: 'h-[80%]', opacity: 'opacity-90' },
] as const;

export const HOME_STATS = [
  { label: 'Downloads', value: '1k+' },
  { label: 'Components', value: '300+' },
  { label: 'Uptime', value: '99.9%' },
  { label: 'Support', value: '24/7' },
] as const;

export interface HomePlatformTab {
  id: 'web' | 'mobile' | 'desktop';
  label: string;
  icon: LucideIcon;
  desc: string;
}

export const HOME_PLATFORM_TABS: HomePlatformTab[] = [
  { id: 'web', label: 'Premium Web Templates', icon: Globe, desc: 'SaaS Dashboards, Landing Pages, Admin Panels' },
  { id: 'mobile', label: 'Mobile App Source Code', icon: Smartphone, desc: 'iOS & Android Kits, E-commerce Apps' },
  { id: 'desktop', label: 'Desktop Software Solutions', icon: Monitor, desc: 'Productivity Tools, Offline Apps' },
];
