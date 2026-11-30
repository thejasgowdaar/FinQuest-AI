import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * Offline‑only authentication context.
 *
 * - Accounts are stored in localStorage under the key "auth_accounts" as a plain
 *   object mapping email → { password, displayName, uid }.
 * - The currently signed‑in user is persisted under "auth_current_user".
 * - Provides demo/guest sign‑in, sign‑up, sign‑in, and sign‑out functions.
 * - No external Firebase or network dependencies – works fully offline.
 */
const AuthContext = createContext(null);

/** Helper to load the accounts map from localStorage. */
function loadAccounts() {
  try {
    const raw = localStorage.getItem('auth_accounts');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/** Helper to save the accounts map to localStorage. */
function saveAccounts(accounts) {
  localStorage.setItem('auth_accounts', JSON.stringify(accounts));
}

/** Helper to persist the current user object. */
function persistCurrentUser(user) {
  if (user) {
    localStorage.setItem('auth_current_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('auth_current_user');
  }
}

/** Helper to load the persisted current user. */
function loadCurrentUser() {
  try {
    const raw = localStorage.getItem('auth_current_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialise from persisted storage on mount.
  useEffect(() => {
    const persisted = loadCurrentUser();
    setUser(persisted);
    setLoading(false);
  }, []);

  /** Sign‑up creates a new account in localStorage. */
  const signUp = ({ email, password, displayName }) => {
    const accounts = loadAccounts();
    if (accounts[email]) {
      throw new Error('Account already exists');
    }
    const uid = 'demo-' + Date.now();
    accounts[email] = { password, displayName, uid };
    saveAccounts(accounts);
    const newUser = { uid, email, displayName, isGuest: false };
    setUser(newUser);
    persistCurrentUser(newUser);
    return newUser;
  };

  /** Sign‑in validates credentials against stored accounts. */
  const signIn = ({ email, password }) => {
    const accounts = loadAccounts();
    const record = accounts[email];
    if (!record || record.password !== password) {
      throw new Error('Invalid email or password');
    }
    const signedIn = { uid: record.uid, email, displayName: record.displayName, isGuest: false };
    setUser(signedIn);
    persistCurrentUser(signedIn);
    return signedIn;
  };

  /** Demo/guest sign‑in – does not require any stored account. */
  const signInDemo = () => {
    const demoUser = {
      uid: 'demo-' + Date.now(),
      email: 'guest@finquest.ai',
      displayName: 'Demo Player',
      isGuest: true,
    };
    setUser(demoUser);
    persistCurrentUser(demoUser);
    return demoUser;
  };

  /** Sign‑out clears the current user. */
  const signOut = () => {
    setUser(null);
    persistCurrentUser(null);
  };

  const contextValue = { user, loading, signUp, signIn, signInDemo, signOut };

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
