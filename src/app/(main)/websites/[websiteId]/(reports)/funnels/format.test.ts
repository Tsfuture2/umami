import { describe, expect, test } from 'vitest';
import { formatPercent } from './format';

describe('formatPercent', () => {
  // Whole-percent rounding showed 1.1% and 1.4% both as "1%", hiding a large
  // relative change in orders at typical e-commerce conversion rates.
  test('keeps up to two decimals so low conversion rates stay distinguishable', () => {
    expect(formatPercent(9 / 873)).toBe('1.03%');
    expect(formatPercent(0.011)).toBe('1.1%');
    expect(formatPercent(0.014)).toBe('1.4%');
    expect(formatPercent(63 / 8020)).toBe('0.79%');
    expect(formatPercent(40 / 10000)).toBe('0.4%');
    expect(formatPercent(0.4227)).toBe('42.27%');
  });

  // Trailing zeros are dropped, so round rates stay short.
  test('drops trailing zeros', () => {
    expect(formatPercent(0.063)).toBe('6.3%');
    expect(formatPercent(0.25)).toBe('25%');
    expect(formatPercent(1)).toBe('100%');
  });

  // Steps after an empty step divide by zero.
  test('shows 0% when there is nothing to divide by', () => {
    expect(formatPercent(0)).toBe('0%');
    expect(formatPercent(Number.NaN)).toBe('0%');
    expect(formatPercent(Number.POSITIVE_INFINITY)).toBe('0%');
  });
});
