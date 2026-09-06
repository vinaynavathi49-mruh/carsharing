import { useCallback, useEffect, useState } from 'react';
import * as messageService from '../services/messageService';
import * as notificationService from '../services/notificationService';
import { isSupabaseConfigured } from '../lib/supabase';

export function useMessages(userId) {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadConversations = useCallback(async () => {
    if (!isSupabaseConfigured || !userId) return [];
    setLoading(true);
    setError(null);
    try {
      const result = await messageService.getConversations(userId);
      setConversations(result);
      return result;
    } catch (e) {
      setError(e);
      return [];
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  const sendMessage = useCallback(async (convId, text) => {
    if (!isSupabaseConfigured || !userId) return null;
    return messageService.sendMessage(convId, userId, text);
  }, [userId]);

  const getOrCreateConversation = useCallback(
    (payload) => messageService.getOrCreateConversation(payload),
    []
  );

  return {
    conversations,
    loading,
    error,
    loadConversations,
    sendMessage,
    getOrCreateConversation
  };
}

export function useNotifications(userId) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadNotifications = useCallback(async () => {
    if (!isSupabaseConfigured || !userId) return [];
    setLoading(true);
    setError(null);
    try {
      const result = await notificationService.getNotifications(userId);
      setNotifications(result);
      return result;
    } catch (e) {
      setError(e);
      return [];
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const markAsRead = useCallback(async (id) => {
    if (!isSupabaseConfigured) return;
    await notificationService.markAsRead(id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  }, []);

  const markAllAsRead = useCallback(async () => {
    if (!isSupabaseConfigured || !userId) return;
    await notificationService.markAllAsRead(userId);
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }, [userId]);

  return {
    notifications,
    loading,
    error,
    loadNotifications,
    markAsRead,
    markAllAsRead
  };
}
