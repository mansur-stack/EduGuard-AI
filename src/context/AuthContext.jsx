import { createContext, useContext, useState, useCallback } from 'react';
import { DEMO_ACCOUNTS } from '@/constants';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 900));
    const account = DEMO_ACCOUNTS.find(a => a.email === email && a.password === password);
    if (account) {
      setUser(account);
      setLoading(false);
      return { success: true };
    }
    setError("Email yoki parol noto'g'ri. Demo: talaba@edu.uz / 1234");
    setLoading(false);
    return { success: false };
  }, []);

  const register = useCallback(async (name, email, password, role) => {
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 900));
    if (password.length < 4) {
      setError("Parol kamida 4 ta belgi bo'lsin!");
      setLoading(false);
      return { success: false };
    }
    const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    setUser({ name, email, role, avatar: initials, university: 'TATU', year: '1-kurs' });
    setLoading(false);
    return { success: true };
  }, []);

  const logout = useCallback(() => setUser(null), []);
  const clearError = useCallback(() => setError(''), []);

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout, clearError }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
