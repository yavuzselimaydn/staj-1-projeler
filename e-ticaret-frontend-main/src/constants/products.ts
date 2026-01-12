import { Globe, Layers, Monitor, Server, Smartphone } from 'lucide-react';

export const DEFAULT_PRICE_RANGE: [number, number] = [0, 1000];


export const PRODUCT_SORT_OPTIONS = [
  'Newest First',
  'Price: Low to High',
  'Price: High to Low',
  'Most Popular',
  'Top Rated',
] as const;
