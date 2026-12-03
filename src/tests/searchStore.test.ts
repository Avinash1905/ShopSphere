import { describe, it, expect, beforeEach } from 'vitest';
import { useSearchStore } from '../store/searchStore';

describe('Zustand Search Store', () => {
  beforeEach(() => {
    useSearchStore.getState().clearRecent();
    useSearchStore.getState().closeSearchModal();
  });

  it('clears suggestions when query is shorter than 2 characters', () => {
    useSearchStore.getState().setQuery('a');
    expect(useSearchStore.getState().query).toBe('a');
    expect(useSearchStore.getState().suggestions).toEqual([]);
  });

  it('fetches suggestions for valid product search queries', async () => {
    await useSearchStore.getState().fetchSuggestions('iPhone');
    const state = useSearchStore.getState();
    expect(state.isLoading).toBe(false);
    expect(state.suggestions.some((s) => s.text.toLowerCase().includes('iphone'))).toBe(true);
  });

  it('manages recent searches and modal open/close lifecycle', async () => {
    const store = useSearchStore.getState();
    store.addRecent('MacBook Pro');
    store.addRecent('Sony Headphones');

    expect(useSearchStore.getState().recentSearches).toEqual(['Sony Headphones', 'MacBook Pro']);

    store.openSearchModal();
    expect(useSearchStore.getState().isSearchModalOpen).toBe(true);

    store.closeSearchModal();
    expect(useSearchStore.getState().isSearchModalOpen).toBe(false);
    expect(useSearchStore.getState().query).toBe('');

    store.clearRecent();
    expect(useSearchStore.getState().recentSearches).toEqual([]);
  });
});
