import { describe, it, expect, beforeEach } from 'vitest';
import { useNotificationStore } from '../store/notificationStore';

describe('Zustand Notification Store', () => {
  beforeEach(() => {
    useNotificationStore.setState({
      notifications: [],
      unreadCount: 0,
      isOpen: false,
      isLoading: false,
    });
  });

  it('fetches notifications and tracks unread count', async () => {
    await useNotificationStore.getState().fetchNotifications();

    const state = useNotificationStore.getState();
    expect(state.isLoading).toBe(false);
    expect(state.notifications.length).toBeGreaterThan(0);
    const expectedUnread = state.notifications.filter((n) => !n.isRead).length;
    expect(state.unreadCount).toBe(expectedUnread);
  });

  it('marks individual and all notifications as read', async () => {
    await useNotificationStore.getState().fetchNotifications();
    const firstUnread = useNotificationStore.getState().notifications.find((n) => !n.isRead);

    if (firstUnread) {
      await useNotificationStore.getState().markAsRead(firstUnread.id);
      const updated = useNotificationStore.getState().notifications.find((n) => n.id === firstUnread.id);
      expect(updated?.isRead).toBe(true);
    }

    await useNotificationStore.getState().markAllAsRead();
    expect(useNotificationStore.getState().unreadCount).toBe(0);
    expect(useNotificationStore.getState().notifications.every((n) => n.isRead)).toBe(true);
  });

  it('deletes notifications and toggles dropdown state', async () => {
    await useNotificationStore.getState().fetchNotifications();
    const initialCount = useNotificationStore.getState().notifications.length;
    const first = useNotificationStore.getState().notifications[0];

    if (first) {
      await useNotificationStore.getState().deleteNotification(first.id);
      expect(useNotificationStore.getState().notifications.length).toBe(initialCount - 1);
    }

    expect(useNotificationStore.getState().isOpen).toBe(false);
    useNotificationStore.getState().toggleDropdown();
    expect(useNotificationStore.getState().isOpen).toBe(true);
    useNotificationStore.getState().closeDropdown();
    expect(useNotificationStore.getState().isOpen).toBe(false);
  });
});
