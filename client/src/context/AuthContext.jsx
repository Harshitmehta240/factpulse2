// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user,    setUser]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  // Rehydrate on mount from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('factpulse_user');
      if (stored) setUser(JSON.parse(stored));
    } catch {
      localStorage.removeItem('factpulse_user');
    } finally {
      setLoading(false);
    }
  }, []);

  const _persist = userData => {
    setUser(userData);
    localStorage.setItem('factpulse_user', JSON.stringify(userData));
  };

  // ── login(email, password, rememberMe) ──────────────────────────────────────
  const login = useCallback(async (email, password, rememberMe = false) => {
    setError(null);
    try {
      const res      = await authAPI.login({ email, password, rememberMe });
      const { token, user: u } = res.data;
      const userData = {
        ...u,
        token,
        rememberMe,
        avatar: u.avatar || `https://i.pravatar.cc/150?u=${u.email}`,
      };
      _persist(userData);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please try again.';
      setError(msg);
      return { success: false, message: msg };
    }
  }, []);

  // ── register ─────────────────────────────────────────────────────────────────
  const register = useCallback(async (name, email, password) => {
    setError(null);
    try {
      const res      = await authAPI.register({ name, email, password });
      const { token, user: u } = res.data;
      const userData = {
        ...u,
        token,
        avatar: `https://i.pravatar.cc/150?u=${email}`,
      };
      _persist(userData);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed.';
      setError(msg);
      return { success: false, message: msg };
    }
  }, []);

  // ── logout ────────────────────────────────────────────────────────────────────
  const logout = useCallback(async () => {
    try {
      await authAPI.logout(); // clears httpOnly cookie on server
    } catch {
      // Ignore if server unreachable
    }
    setUser(null);
    localStorage.removeItem('factpulse_user');
    localStorage.removeItem('fp_saved');
    localStorage.removeItem('fp_remembered_email');
  }, []);

  // ── updateProfile ─────────────────────────────────────────────────────────────
  const updateProfile = useCallback(async data => {
    try {
      const res     = await authAPI.update(data);
      const updated = { ...user, ...res.data.user };
      _persist(updated);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Update failed' };
    }
  }, [user]);

  const isAdmin  = user?.role === 'admin';
  const isEditor = user?.role === 'editor' || isAdmin;

  return (
    <AuthContext.Provider value={{
      user, loading, error,
      login, register, logout, updateProfile,
      isAdmin, isEditor,
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};