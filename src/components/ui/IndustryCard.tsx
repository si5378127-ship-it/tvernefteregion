import {
  Truck,
  Trees,
  Wheat,
  HardHat,
  Mountain,
  Factory,
  Building2,
  Flame,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Industry } from '@/types';
import { Card } from './Card';

const iconMap: Record<string, LucideIcon> = {
  road: Truck,
  trees: Trees,
  wheat: Wheat,
  'hard-hat': HardHat,
  mountain: Mountain,
  factory: Factory,
  building: Building2,
  flame: Flame,
};

interface IndustryCardProps {
  industry: Industry;
  className?: string;
}

export function IndustryCard({ industry, className }: IndustryCardProps) {
  const Icon = iconMap[industry.icon] || Factory;

  return (
    <Card
      hover={false}
      className={cn(
        'group flex flex-col gap-3',
        'transition-[border-color,box-shadow] duration-300 ease-out',
        'motion-reduce:transition-none',
        '[@media(hover:hover)_and_(pointer:fine)]:hover:border-petrol/50',
        '[@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_10px_28px_-12px_rgb(18_63_104/0.2),0_6px_16px_-10px_rgb(121_169_31/0.14)]',
        'motion-reduce:[@media(hover:hover)_and_(pointer:fine)]:hover:shadow-sm',
        className,
      )}
    >
      <div
        className={cn(
          'flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green-light',
          'transition-colors duration-300 ease-out motion-reduce:transition-none',
          '[@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-brand-green/20',
        )}
      >
        <Icon className="h-5 w-5 text-brand-green" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-deep-navy">{industry.title}</h3>
      <p className="text-sm leading-relaxed text-secondary-text">{industry.description}</p>
    </Card>
  );
}
