import { useState, useCallback } from 'react';
import { chat, chatJSON } from '@/services/claude';

export const useClaude = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const send = useCallback(async (messages, system, maxTokens) => {
    setLoading(true);
    setError(null);
    try {
      const result = await chat(messages, system, maxTokens);
      return result;
    } catch (err) {
      const msg = err?.response?.data?.error?.message || err.message || 'Xatolik yuz berdi';
      setError(msg);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const sendJSON = useCallback(async (prompt, system) => {
    setLoading(true);
    setError(null);
    try {
      const result = await chatJSON(prompt, system);
      return result;
    } catch (err) {
      setError(err.message || 'JSON parse xatosi');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { send, sendJSON, loading, error };
};
