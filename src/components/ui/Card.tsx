import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'sm' | 'md' | 'lg';
  hover?: boolean;
}

const paddings = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export function Card({
  className,
  padding = 'md',
  hover = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[22px] border border-border bg-white shadow-sm',
        paddings[padding],
        hover &&
          'transition-[border-color,box-shadow] duration-200 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:border-petrol/35 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-md',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
