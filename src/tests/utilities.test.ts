import { describe, it, expect } from 'vitest';
import {
  formatCurrency,
  formatCompactNumber,
  slugify,
  generateOrderNumber,
  generateSku,
  generateTrackingNumber,
  calculateDiscount,
  calculateTax,
  calculateShipping,
  truncateText,
  deepClone,
  safeJsonParse,
  getInitials,
} from '../../packages/utilities/index';

describe('ShopSphere Shared Utilities', () => {
  it('formats USD currency and compact numbers', () => {
    expect(formatCurrency(1299.5)).toBe('$1,299.50');
    expect(formatCurrency(0)).toBe('$0.00');
    expect(formatCompactNumber(1500)).toBe('1.5K');
  });

  it('slugifies product and category titles cleanly', () => {
    expect(slugify('  Apple iPhone 15 Pro Max!  ')).toBe('apple-iphone-15-pro-max');
    expect(slugify('Audio & Video -- Gear')).toBe('audio-video-gear');
  });

  it('generates formatted order numbers, SKUs, and tracking IDs', () => {
    expect(generateOrderNumber()).toMatch(/^ORD-[A-Z0-9]+-[A-Z0-9]+$/);
    expect(generateSku('elec')).toMatch(/^ELEC-\d{6}$/);
    expect(generateTrackingNumber('ups')).toMatch(/^UPS-\d{12}$/);
  });

  it('calculates discount, tax, and shipping fees accurately', () => {
    expect(calculateDiscount(200, 15)).toBe(30);
    expect(calculateDiscount(200, 0)).toBe(0);
    expect(calculateDiscount(200, -5)).toBe(0);
    expect(calculateTax(100, 0.085)).toBe(8.5);
    expect(calculateShipping(49.99, 50, 5.99)).toBe(5.99);
    expect(calculateShipping(50, 50, 5.99)).toBe(0);
  });

  it('truncates long strings, deep clones objects, and safely parses JSON', () => {
    expect(truncateText('Hello World', 5)).toBe('Hello...');
    expect(truncateText('Hi', 5)).toBe('Hi');

    const original = { nested: { items: [1, 2, 3] } };
    const cloned = deepClone(original);
    cloned.nested.items.push(4);
    expect(original.nested.items).toEqual([1, 2, 3]);

    expect(safeJsonParse('{"ok":true}', { ok: false })).toEqual({ ok: true });
    expect(safeJsonParse('invalid-json', { ok: false })).toEqual({ ok: false });
  });

  it('derives uppercase user initials from full names', () => {
    expect(getInitials('Avinash Rayavarapu')).toBe('AR');
    expect(getInitials('Alex')).toBe('AL');
    expect(getInitials('')).toBe('U');
  });
});
