'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn, formatNumber, formatPercent } from '../../lib/utils';
import { PriceChange } from '../../types/market';

interface PriceCardProps {
  title: string;
  subtitle?: string;
  price: number;
  unit: string;
  change: PriceChange;
  icon?: React.ReactNode;
  index?: number;
}

function ChangeIcon({ direction }: { direction: PriceChange['direction'] }) {
  if (direction === 'up') return <TrendingUp size={14} />;
  if (direction === 'down') return <TrendingDown size={14} />;
  return <Minus size={14} />;
}

export function PriceCard({
  title,
  subtitle,
  price,
  unit,
  change,
  icon,
  index = 0,
}: PriceCardProps) {
  const colorClass =
    change.direction === 'up'
      ? 'text-price-up'
      : change.direction === 'down'
      ? 'text-price-down'
      : 'text-price-neutral';

  const bgClass =
    change.direction === 'up'
      ? 'rgba(16,185,129,0.08)'
      : change.direction === 'down'
      ? 'rgba(239,68,68,0.08)'
      : 'rgba(107,114,128,0.08)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="card-hover rounded-xl border p-4 cursor-default"
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <p
            className="font-semibold text-sm truncate"
            style={{ color: 'var(--foreground)' }}
          >
            {title}
          </p>
          {subtitle && (
            <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--muted-foreground)' }}>
              {subtitle}
            </p>
          )}
        </div>
        {icon && (
          <div
            className="ml-2 p-2 rounded-lg shrink-0"
            style={{ backgroundColor: 'var(--muted)' }}
          >
            {icon}
          </div>
        )}
      </div>

      {/* Price */}
      <div className="mb-2">
        <span
          className="text-xl font-bold tabular-nums"
          style={{ color: 'var(--foreground)' }}
        >
          {formatNumber(price)}
        </span>
        <span
          className="text-xs ml-1"
          style={{ color: 'var(--muted-foreground)' }}
        >
          {unit}
        </span>
      </div>

      {/* Change badge */}
      <div
        className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold', colorClass)}
        style={{ backgroundColor: bgClass }}
      >
        <ChangeIcon direction={change.direction} />
        <span>{formatPercent(change.percent)}</span>
        {change.value !== 0 && (
          <span className="opacity-75">
            ({change.value > 0 ? '+' : ''}{formatNumber(Math.abs(change.value))})
          </span>
        )}
      </div>
    </motion.div>
  );
}
