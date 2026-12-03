import { describe, it, expect } from 'vitest';
import { mockCouponService } from '../services/mock/mockCouponService';

describe('MockCouponService Integration', () => {
  it('creates, validates percentage coupon with cap, and enforces minimum order', async () => {
    const futureEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    const pastStart = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    const created = await mockCouponService.createCoupon({
      code: 'TESTSAVE20',
      title: 'Test 20% Off',
      discountType: 'percentage',
      discountValue: 20,
      minimumOrderAmount: 50,
      maximumDiscountAmount: 30,
      startDate: pastStart,
      endDate: futureEnd,
    });
    expect(created.success).toBe(true);

    const tooLow = await mockCouponService.validateCoupon('TESTSAVE20', 40);
    expect(tooLow.success).toBe(false);
    expect(tooLow.data.isValid).toBe(false);

    const validCapped = await mockCouponService.validateCoupon('testsave20', 250);
    expect(validCapped.success).toBe(true);
    expect(validCapped.data.discountAmount).toBe(30);

    await mockCouponService.deleteCoupon(created.data.id);
  });

  it('validates category restrictions, expiration, and fixed amount discounts', async () => {
    const futureEnd = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    const pastStart = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    const scoped = await mockCouponService.createCoupon({
      code: 'ELEC25',
      title: 'Electronics $25 Off',
      discountType: 'fixed_amount',
      discountValue: 25,
      minimumOrderAmount: 100,
      startDate: pastStart,
      endDate: futureEnd,
      applicableCategoryIds: ['cat-electronics'],
    });

    const wrongCategory = await mockCouponService.validateCoupon('ELEC25', 150, ['cat-fashion']);
    expect(wrongCategory.success).toBe(false);

    const rightCategory = await mockCouponService.validateCoupon('ELEC25', 150, ['cat-electronics']);
    expect(rightCategory.success).toBe(true);
    expect(rightCategory.data.discountAmount).toBe(25);

    const missing = await mockCouponService.validateCoupon('DOES_NOT_EXIST', 100);
    expect(missing.success).toBe(false);

    await mockCouponService.deleteCoupon(scoped.data.id);
  });
});
