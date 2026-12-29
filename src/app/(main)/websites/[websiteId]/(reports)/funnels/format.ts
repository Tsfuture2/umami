import { formatShortTime } from '@/lib/format';

export const formatDuration = (seconds: number) =>
  formatShortTime(Math.round(seconds), ['d', 'h', 'm', 's'], ' ').trim();

// Up to two decimals, trailing zeros dropped: whole-percent rounding hides the
// differences that matter at low conversion rates (1.1% and 1.4% both showed "1%").
export function formatPercent(fraction: number) {
  const percent = (Number.isFinite(fraction) ? fraction : 0) * 100;

  return `${Number(percent.toFixed(2))}%`;
}
