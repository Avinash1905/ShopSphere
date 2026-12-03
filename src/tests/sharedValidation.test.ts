import { describe, it, expect } from 'vitest';
import {
  loginSchema,
  registerSchema,
  addressSchema,
  productListingSchema,
  createReviewSchema,
  couponSchema,
  paymentSubmissionSchema,
} from '../../packages/validation/index';

describe('Packages Shared Validation Schemas', () => {
  it('validates login and registration payloads with password rules', () => {
    expect(loginSchema.safeParse({ email: 'user@example.com', password: 'Password1' }).success).toBe(true);
    expect(loginSchema.safeParse({ email: 'bad-email', password: '123' }).success).toBe(false);

    const validReg = registerSchema.safeParse({
      firstName: 'Alex',
      lastName: 'Morgan',
      email: 'alex@example.com',
      password: 'Password1',
      confirmPassword: 'Password1',
      termsAccepted: true,
    });
    expect(validReg.success).toBe(true);

    const mismatchedReg = registerSchema.safeParse({
      firstName: 'Alex',
      lastName: 'Morgan',
      email: 'alex@example.com',
      password: 'Password1',
      confirmPassword: 'Password2',
      termsAccepted: true,
    });
    expect(mismatchedReg.success).toBe(false);
  });

  it('validates shipping address and product listing payloads', () => {
    expect(
      addressSchema.safeParse({
        fullName: 'Alex Morgan',
        phone: '5551234567',
        addressLine1: '742 Evergreen Terrace',
        city: 'Springfield',
        state: 'OR',
        postalCode: '97477',
      }).success
    ).toBe(true);

    expect(
      productListingSchema.safeParse({
        title: 'Studio Headphones',
        description: 'High fidelity wireless studio headphones with ANC.',
        categoryId: 'cat-electronics',
        basePrice: 199.99,
        stockQuantity: 10,
        images: ['https://example.com/headphones.jpg'],
      }).success
    ).toBe(true);

    expect(
      productListingSchema.safeParse({
        title: 'Bad',
        description: 'Too short',
        categoryId: '',
        basePrice: -5,
        stockQuantity: -1,
        images: [],
      }).success
    ).toBe(false);
  });

  it('validates review, coupon, and payment submission schemas', () => {
    expect(
      createReviewSchema.safeParse({
        productId: 'prod-1',
        rating: 5,
        title: 'Great product',
        comment: 'Exceeded expectations in daily usage.',
      }).success
    ).toBe(true);

    const couponParsed = couponSchema.safeParse({
      code: 'save20',
      description: 'Save 20 percent on orders',
      discountType: 'percentage',
      discountValue: 20,
      startDate: '2026-01-01',
      endDate: '2026-12-31',
    });
    expect(couponParsed.success).toBe(true);
    if (couponParsed.success) {
      expect(couponParsed.data.code).toBe('SAVE20');
    }

    expect(
      paymentSubmissionSchema.safeParse({
        orderId: 'ord-100',
        method: 'credit_card',
        amount: 99.5,
      }).success
    ).toBe(true);
  });
});
