import { describe, it, expect } from 'vitest';
import { sellerOnboardingSchema, sellerInventoryUpdateSchema } from '../schemas/sellerSchemas';
import {
  userModerationSchema,
  sellerApprovalSchema,
  platformSettingsSchema,
} from '../schemas/adminSchemas';

describe('Seller and Admin Schemas', () => {
  it('validates complete seller onboarding and inventory updates', () => {
    const validOnboarding = {
      storeName: 'TechVault Official',
      storeSlug: 'techvault-official',
      tagline: 'Curated flagship electronics',
      description: 'Authorized electronics marketplace seller with fast fulfillment.',
      email: 'ops@techvault.example.com',
      phone: '5551234567',
      businessRegistrationNumber: 'REG-998811',
      taxIdentificationNumber: 'TAX-776655',
      address: {
        fullName: 'TechVault LLC',
        phone: '5551234567',
        street: '100 Market St',
        city: 'San Francisco',
        state: 'CA',
        postalCode: '94105',
        country: 'United States',
        type: 'office' as const,
      },
      bankDetails: {
        accountHolder: 'TechVault LLC',
        bankName: 'First National Bank',
        accountNumber: '123456789',
        routingNumber: '021000021',
        accountType: 'checking' as const,
      },
      policies: {
        shippingPolicy: 'Ships within 24 business hours.',
        returnPolicy: '30-day hassle-free return policy.',
        warrantyPolicy: '1-year manufacturer warranty included.',
      },
    };

    expect(sellerOnboardingSchema.safeParse(validOnboarding).success).toBe(true);
    expect(
      sellerOnboardingSchema.safeParse({ ...validOnboarding, storeSlug: 'Invalid Slug!' }).success
    ).toBe(false);

    expect(
      sellerInventoryUpdateSchema.safeParse({
        productId: 'prod-1',
        quantity: 25,
        reorderThreshold: 5,
      }).success
    ).toBe(true);
    expect(
      sellerInventoryUpdateSchema.safeParse({ productId: 'prod-1', quantity: -1 }).success
    ).toBe(false);
  });

  it('validates admin moderation, seller approval, and platform settings schemas', () => {
    expect(
      userModerationSchema.safeParse({
        userId: 'usr-10',
        action: 'suspend',
        reason: 'Repeated chargeback violations',
      }).success
    ).toBe(true);

    expect(
      sellerApprovalSchema.safeParse({
        sellerId: 'sel-5',
        action: 'approve',
        commissionRate: 8.5,
        feedbackNotes: 'KYC verification documents passed.',
      }).success
    ).toBe(true);

    expect(
      platformSettingsSchema.safeParse({
        siteName: 'ShopSphere',
        siteUrl: 'https://shopsphere.market',
        supportEmail: 'support@shopsphere.market',
        supportPhone: '5551234567',
        defaultCurrency: 'USD',
        taxRatePercentage: 8.5,
        standardShippingFee: 9.99,
        freeShippingThreshold: 75,
        defaultCommissionRate: 8.5,
        maintenanceMode: false,
        allowGuestCheckout: true,
        enableUserRegistration: true,
        enableSellerRegistration: true,
        maxUploadSizeMb: 15,
        refundWindowDays: 30,
        autoApproveSellerProducts: false,
      }).success
    ).toBe(true);
  });
});
