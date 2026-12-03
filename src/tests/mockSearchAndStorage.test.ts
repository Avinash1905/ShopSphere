import { describe, it, expect, beforeEach } from 'vitest';
import { mockSearchService } from '../services/mock/mockSearchService';
import { mockStorage } from '../services/mock/mockStorage';

describe('MockSearchService and MockStorage', () => {
  beforeEach(() => {
    mockSearchService.clearRecentSearches();
  });

  it('returns empty suggestions for short queries and matches products/brands for valid queries', async () => {
    const shortRes = await mockSearchService.getSuggestions('a');
    expect(shortRes.data).toEqual([]);

    const matchRes = await mockSearchService.getSuggestions('Sony');
    expect(matchRes.success).toBe(true);
    expect(matchRes.data.length).toBeGreaterThan(0);
    expect(matchRes.data.length).toBeLessThanOrEqual(6);
  });

  it('deduplicates recent search queries and caps history at 8 entries', () => {
    for (let i = 1; i <= 10; i++) {
      mockSearchService.addRecentSearch(`Query ${i}`);
    }
    mockSearchService.addRecentSearch('query 5');

    const recent = mockSearchService.getRecentSearches();
    expect(recent).toHaveLength(8);
    expect(recent[0]).toBe('query 5');
  });

  it('performs fuzzy product search and initializes MockStorage collections', async () => {
    const fuzzy = await mockSearchService.fuzzySearch('titanium');
    expect(fuzzy.success).toBe(true);
    expect(fuzzy.data.some((p) => p.id === 'prod-iphone-15-pro')).toBe(true);

    expect(mockStorage.getProducts().length).toBeGreaterThan(0);
    expect(mockStorage.getCategories().length).toBeGreaterThan(0);
    expect(mockStorage.getSettings().siteName).toBe('ShopSphere');
  });
});
