import { describe, it, expect, beforeEach } from 'vitest';
import { useUiStore } from '../store/uiStore';

describe('Zustand UI Store', () => {
  beforeEach(() => {
    useUiStore.setState({ theme: 'dark', toasts: [] });
  });

  it('toggles and sets light/dark themes', () => {
    expect(useUiStore.getState().theme).toBe('dark');
    useUiStore.getState().toggleTheme();
    expect(useUiStore.getState().theme).toBe('light');
    useUiStore.getState().setTheme('dark');
    expect(useUiStore.getState().theme).toBe('dark');
  });

  it('adds, dismisses, and removes toast notifications', () => {
    useUiStore.getState().addToast({ type: 'success', message: 'Added to cart' });
    useUiStore.getState().addToast({ type: 'error', message: 'Payment declined' });

    const toasts = useUiStore.getState().toasts;
    expect(toasts).toHaveLength(2);
    expect(toasts[0].id).toMatch(/^toast-/);

    useUiStore.getState().dismissToast(toasts[0].id);
    expect(useUiStore.getState().toasts).toHaveLength(1);

    useUiStore.getState().removeToast(toasts[1].id);
    expect(useUiStore.getState().toasts).toHaveLength(0);
  });
});
