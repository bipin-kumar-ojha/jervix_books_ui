import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { storageService } from '../services/storage';

const AUTH_SESSION_KEY = 'jervix_auth_session';
const USERS_REGISTRY_KEY = 'jervix_registered_users';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storageService.get(AUTH_SESSION_KEY));

  const login = useCallback(({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      return { ok: false, error: 'Please enter both email and password.' };
    }

    const users = storageService.get(USERS_REGISTRY_KEY, []);
    const existing = users.find((entry) => entry.email === normalizedEmail);

    if (existing && existing.password !== password) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }

    const activeUser = existing
      ? {
          id: existing.id,
          fullName: existing.fullName,
          email: existing.email,
          purchasedBookIds: existing.purchasedBookIds || [],
        }
      : {
          id: `reader-${Date.now()}`,
          fullName: normalizedEmail.split('@')[0] || 'Jervix Reader',
          email: normalizedEmail,
          purchasedBookIds: ['resume-that-gets-noticed'],
        };

    storageService.set(AUTH_SESSION_KEY, activeUser);
    setUser(activeUser);
    return { ok: true, user: activeUser };
  }, []);

  const register = useCallback(
    ({ fullName, email, password, hasPurchasedBook }) => {
      const trimmedName = fullName.trim();
      const normalizedEmail = email.trim().toLowerCase();

      if (!trimmedName || !normalizedEmail || !password) {
        return { ok: false, error: 'All required fields must be filled.' };
      }

      const users = storageService.get(USERS_REGISTRY_KEY, []);
      if (users.some((entry) => entry.email === normalizedEmail)) {
        return {
          ok: false,
          error: 'An account with this email already exists. Please login.',
        };
      }

      const purchasedBookIds = hasPurchasedBook
        ? ['resume-that-gets-noticed']
        : [];

      const newRecord = {
        id: `reader-${Date.now()}`,
        fullName: trimmedName,
        email: normalizedEmail,
        password,
        purchasedBookIds,
      };

      storageService.set(USERS_REGISTRY_KEY, [...users, newRecord]);

      const sessionUser = {
        id: newRecord.id,
        fullName: newRecord.fullName,
        email: newRecord.email,
        purchasedBookIds: newRecord.purchasedBookIds,
      };
      storageService.set(AUTH_SESSION_KEY, sessionUser);
      setUser(sessionUser);
      return { ok: true, user: sessionUser };
    },
    []
  );

  const unlockBook = useCallback(
    (bookId) => {
      if (!user) {
        return;
      }
      if (user.purchasedBookIds.includes(bookId)) {
        return;
      }
      const updatedUser = {
        ...user,
        purchasedBookIds: [...user.purchasedBookIds, bookId],
      };
      setUser(updatedUser);
      storageService.set(AUTH_SESSION_KEY, updatedUser);

      const users = storageService.get(USERS_REGISTRY_KEY, []);
      const nextUsers = users.map((entry) =>
        entry.email === updatedUser.email
          ? { ...entry, purchasedBookIds: updatedUser.purchasedBookIds }
          : entry
      );
      storageService.set(USERS_REGISTRY_KEY, nextUsers);
    },
    [user]
  );

  const logout = useCallback(() => {
    storageService.remove(AUTH_SESSION_KEY);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      unlockBook,
      logout,
    }),
    [user, login, register, unlockBook, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
