'use client';

import type { ImpactItem } from '@/content/portfolio';

export function ImpactStrip({
  items,
  ariaLabel,
  className = '',
}: {
  items: ImpactItem[];
  ariaLabel: string;
  className?: string;
}) {
  return (
    <ul
      aria-label={ariaLabel}
      className={`grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-hairline border-y border-hairline list-none p-0 m-0 ${className}`}
    >
      {items.map((item) => (
        <li
          key={item.id}
          className="py-5 sm:py-6 sm:px-6 first:pt-5 sm:first:pl-0 sm:last:pr-0 min-w-0"
        >
          <div className="font-sans text-xl sm:text-[22px] font-semibold tracking-[-0.02em] tabular-nums text-charcoal leading-snug">
            {item.metric}
          </div>
          <p className="mt-2 mb-0 text-sm leading-relaxed text-muted">{item.label}</p>
        </li>
      ))}
    </ul>
  );
}
