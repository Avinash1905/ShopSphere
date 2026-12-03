import { describe, it, expect } from 'vitest';
import { reviewFormSchema, sellerReplySchema } from '../schemas/reviewSchemas';
import { returnRequestSchema, returnModerationSchema } from '../schemas/returnSchemas';

describe('Review and Return Schemas', () => {
  it('validates review ratings within 1..5 and enforces comment length', () => {
    expect(
      reviewFormSchema.safeParse({
        productId: 'prod-iphone-15-pro',
        rating: 5,
        title: 'Excellent phone',
        comment: 'Battery life and titanium build quality are top notch.',
      }).success
    ).toBe(true);

    expect(
      reviewFormSchema.safeParse({
        productId: 'prod-iphone-15-pro',
        rating: 6,
        title: 'Too high',
        comment: 'Invalid rating value above five.',
      }).success
    ).toBe(false);

    expect(
      sellerReplySchema.safeParse({
        reviewId: 'rev-1',
        content: 'Thank you for your feedback!',
      }).success
    ).toBe(true);
  });

  it('validates customer return requests and seller moderation actions', () => {
    expect(
      returnRequestSchema.safeParse({
        orderId: 'ord-1001',
        orderItemId: 'item-1',
        reason: 'defective',
        detailedReason: 'The left speaker produces static noise at medium volume.',
        refundMethod: 'original_payment',
      }).success
    ).toBe(true);

    expect(
      returnRequestSchema.safeParse({
        orderId: 'ord-1001',
        orderItemId: 'item-1',
        reason: 'unknown_reason',
        detailedReason: 'short',
        refundMethod: 'original_payment',
      }).success
    ).toBe(false);

    expect(
      returnModerationSchema.safeParse({
        returnRequestId: 'ret-42',
        action: 'approve',
        sellerNotes: 'Approved for full refund upon return scan.',
      }).success
    ).toBe(true);
  });
});
