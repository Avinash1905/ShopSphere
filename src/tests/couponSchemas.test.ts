import { describe, it, expect } from 'vitest';
import { couponFormSchema } from '../schemas/couponSchemas';

describe('Coupon Form Schema', () => {
  const baseValid = {
    code: 'SPRING_25',
    title: 'Spring Sale 25% Off',
    description: 'Seasonal discount across all electronics.',
    discountType: 'percentage' as const,
    discountValue: 25,
    minimumOrderAmount: 50,
    startDate: '2026-03-01',
    endDate: '2026-04-01',
  };

  it('accepts valid percentage, fixed_amount, and free_shipping coupons', () => {
    expect(couponFormSchema.safeParse(baseValid).success).toBe(true);
    expect(
      couponFormSchema.safeParse({ ...baseValid, discountType: 'fixed_amount', discountValue: 15 }).success
    ).toBe(true);
    expect(
      couponFormSchema.safeParse({ ...baseValid, discountType: 'free_shipping', discountValue: 10 }).success
    ).toBe(true);
  });

  it('rejects lowercase or invalid characters in coupon codes', () => {
    expect(couponFormSchema.safeParse({ ...baseValid, code: 'spring25' }).success).toBe(false);
    expect(couponFormSchema.safeParse({ ...baseValid, code: 'BAD CODE!' }).success).toBe(false);
    expect(couponFormSchema.safeParse({ ...baseValid, code: 'AB' }).success).toBe(false);
  });

  it('rejects coupons where endDate is not after startDate or discountValue <= 0', () => {
    const invertedDates = couponFormSchema.safeParse({
      ...baseValid,
      startDate: '2026-05-01',
      endDate: '2026-04-01',
    });
    expect(invertedDates.success).toBe(false);

    expect(couponFormSchema.safeParse({ ...baseValid, discountValue: 0 }).success).toBe(false);
  });
});
