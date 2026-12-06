import { useEffect, useMemo, useState } from 'react';
import { clearToken, getMe, getToken, login, saveToken, signup } from '../services/api';
import { AuthContext } from './AuthContext.js';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(getToken);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    if (!token) return undefined;

    let active = true;
    getMe()
      .then((result) => { if (active) setUser(result.data.user); })
      .catch(() => {
        clearToken();
        if (active) { setToken(null); setUser(null); }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [token]);

  const completeAuth = (result) => {
    saveToken(result.data.token);
    setToken(result.data.token);
    setUser(result.data.user);
    setLoading(false);
    return result;
  };

  const value = useMemo(() => ({
    user,
    loading,
    isAuthenticated: Boolean(user),
    loginUser: async (data) => completeAuth(await login(data)),
    signupUser: async (data) => completeAuth(await signup(data)),
    logout: () => { clearToken(); setToken(null); setUser(null); setLoading(false); },
  }), [loading, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
