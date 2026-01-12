import * as LucideIcons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// Cast the namespace to a Record to allow indexing and spreading
const allIcons: Record<string, LucideIcon> = { ...LucideIcons } as unknown as Record<string, LucideIcon>;

export const iconMap: Record<string, LucideIcon> = {
  ...allIcons,
  // Custom mappings for your specific categories
  'Mobile App': allIcons.Smartphone,
  'Web Template': allIcons.Globe,
  'Desktop App': allIcons.Monitor,
  'Backend API': allIcons.Server,
  'All': allIcons.Layers
};

export const getIcon = (name: string): LucideIcon => {
  // Return the icon if found, otherwise default to Layers
  return iconMap[name] || allIcons.Layers; 
};
