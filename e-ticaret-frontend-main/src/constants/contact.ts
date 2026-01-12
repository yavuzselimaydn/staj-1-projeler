import { Mail, MapPin, Phone } from 'lucide-react';

interface ContactCard {
  title: string;
  subtitle: string;
  value: string;
  icon: typeof Mail;
  href?: string;
}

export const CONTACT_CARDS: ContactCard[] = [
  {
    title: 'Chat to us',
    subtitle: 'Our friendly team is here to help.',
    value: 'hello@saasify.com',
    icon: Mail,
    href: 'mailto:hello@saasify.com',
  },
  {
    title: 'Visit us',
    subtitle: 'Come say hello at our office HQ.',
    value: '100 Tech Plaza, San Francisco, CA',
    icon: MapPin,
  },
  {
    title: 'Call us',
    subtitle: 'Mon-Fri from 8am to 5pm.',
    value: '+1 (555) 000-0000',
    icon: Phone,
    href: 'tel:+15550000000',
  },
];
