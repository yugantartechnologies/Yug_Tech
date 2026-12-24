import React from 'react';
import {
  Share2,
  Video,
  Globe,
  Search,
  MapPin,
  Palette,
  Users,
  Building2,
  Code2,
  Smartphone,
  TrendingUp,
  ShoppingBag,
  Layers,
  type LucideProps,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Share2,
  Video,
  Globe,
  Search,
  MapPin,
  Palette,
  Users,
  Building2,
  Code2,
  Smartphone,
  TrendingUp,
  ShoppingBag,
  Layers,
};

export const ServiceIcon: React.FC<{ name?: string; className?: string }> = ({
  name = 'Layers',
  className = 'w-5 h-5',
}) => {
  const Icon = iconMap[name] || Layers;
  return <Icon className={className} strokeWidth={1.75} />;
};
