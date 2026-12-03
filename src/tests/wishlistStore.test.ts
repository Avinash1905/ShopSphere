import { describe, it, expect, beforeEach } from 'vitest';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';
import { MOCK_PRODUCTS } from '../constants/products';

describe('Zustand Wishlist Store', () => {
  const productA = MOCK_PRODUCTS[0];
  const productB = MOCK_PRODUCTS[1];

  beforeEach(async () => {
    useWishlistStore.getState().clearWishlist();
    await useCartStore.getState().clearCart();
  });

  it('toggles items into and out of the wishlist', () => {
    const store = useWishlistStore.getState();
    expect(store.isInWishlist(productA.id)).toBe(false);

    store.toggleWishlist(productA);
    expect(useWishlistStore.getState().isInWishlist(productA.id)).toBe(true);
    expect(useWishlistStore.getState().wishlist).toHaveLength(1);

    store.toggleWishlist(productA);
    expect(useWishlistStore.getState().isInWishlist(productA.id)).toBe(false);
    expect(useWishlistStore.getState().wishlist).toHaveLength(0);
  });

  it('removes specific items and clears all items', () => {
    const store = useWishlistStore.getState();
    store.toggleWishlist(productA);
    store.toggleWishlist(productB);
    expect(useWishlistStore.getState().wishlist).toHaveLength(2);

    store.removeFromWishlist(productA.id);
    expect(useWishlistStore.getState().wishlist.map((p) => p.id)).toEqual([productB.id]);

    store.clearWishlist();
    expect(useWishlistStore.getState().wishlist).toHaveLength(0);
  });

  it('moves a wishlisted product into the cart and removes it from wishlist', async () => {
    const store = useWishlistStore.getState();
    store.toggleWishlist(productA);

    await store.moveToCart(productA);

    expect(useWishlistStore.getState().isInWishlist(productA.id)).toBe(false);
    expect(useCartStore.getState().items.some((i) => i.productId === productA.id)).toBe(true);
  });
});
