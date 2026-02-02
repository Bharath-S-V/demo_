
import React from 'react';
import { Product, Service } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'mac-1',
    name: 'MacBook Pro 14"',
    category: 'MacBook',
    description: 'Mind-blowing power with M4, M4 Pro or M4 Max. The most advanced laptop for professionals.',
    price: 'From ₹1,69,900',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1200&h=900',
    features: ['Liquid Retina XDR', 'MagSafe 3', 'M4 Chip Series']
  },
  {
    id: 'mac-2',
    name: 'MacBook Pro 16"',
    category: 'MacBook',
    description: 'The ultimate pro laptop. Massive performance, massive display, massive battery life.',
    price: 'From ₹2,49,900',
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=1200&h=900',
    features: ['16-inch Display', 'Up to 128GB RAM', 'Six-speaker system']
  },
  {
    id: 'mac-3',
    name: 'MacBook Air 13"',
    category: 'MacBook',
    description: 'Supercharged by M3. Strikingly thin and fast so you can work, play, or create anywhere.',
    price: 'From ₹99,900',
    image: 'https://images.unsplash.com/photo-1611186871348-b1ec696e5237?auto=format&fit=crop&q=80&w=1200&h=900',
    features: ['Fanless design', '18h Battery', '1080p Camera']
  },
  {
    id: 'mac-4',
    name: 'MacBook Air 15"',
    category: 'MacBook',
    description: 'The world’s best 15-inch laptop. More room for what you love with a spacious Liquid Retina display.',
    price: 'From ₹1,19,900',
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=1200&h=900',
    features: ['15.3-inch Display', 'M3 Chip', 'Midnight finish']
  },
  {
    id: 'mac-5',
    name: 'Enterprise MacBook Fleet',
    category: 'MacBook',
    description: 'Bulk procurement and deployment solutions for modern teams and startups.',
    price: 'Custom Pricing',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200&h=900',
    features: ['MDM Ready', 'Bulk Discounts', 'Priority Support']
  },
  {
    id: 'mac-6',
    name: 'Creative Studio Pro',
    category: 'MacBook',
    description: 'Fully configured setups including MacBook Pro and high-res external displays for creators.',
    price: 'From ₹3,49,900',
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=1200&h=900',
    features: ['Dual Display Support', 'Maximized RAM', 'Production Ready']
  }
];

export const SERVICES: Service[] = [
  {
    id: 'soft-1',
    title: 'Custom Development',
    description: 'Scalable web and mobile applications tailored to your specific business goals.',
    icon: '💻',
    benefits: ['Cloud-native architecture', 'Seamless UX/UI', 'Enterprise security'],
    images: [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=400'
    ]
  },
  {
    id: 'soft-2',
    title: 'Business Automation',
    description: 'Modernize operations through smart software and digital workflows.',
    icon: '⚙️',
    benefits: ['Reduced manual errors', 'Higher efficiency', 'Cost optimization'],
    images: [
      'https://images.unsplash.com/photo-1551288049-bbbda546697c?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400'
    ]
  },
  {
    id: 'soft-3',
    title: 'Apple Ecosystem Integration',
    description: 'Help organizations maximize their ROI on Apple hardware with expert setup.',
    icon: '🍎',
    benefits: ['MDM configuration', 'Secure data flow', 'Employee onboarding'],
    images: [
      'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&q=80&w=400'
    ]
  }
];
