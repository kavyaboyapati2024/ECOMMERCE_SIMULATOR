import { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { clearUserCart } from '../utils/cartHelper';

const AuthContext = createContext({ 
  user: null, 
  token: null,
  login: () => {}, 
  logout: () => {},
  isAuthenticated: false 
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // Load user and token from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('shoppulse-user');
    const savedToken = localStorage.getItem('shoppulse-token');
    
    if (savedUser && savedToken) {
      try {
        setUser(JSON.parse(savedUser));
        setToken(savedToken);
        // Trigger cart update for the logged-in user
        window.dispatchEvent(new Event('cart-updated'));
      } catch (error) {
        console.error('Failed to parse saved user:', error);
        localStorage.removeItem('shoppulse-user');
        localStorage.removeItem('shoppulse-token');
      }
    }
  }, []);

  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('shoppulse-user', JSON.stringify(userData));
    localStorage.setItem('shoppulse-token', authToken);
    // Trigger cart update for the newly logged-in user
    window.dispatchEvent(new Event('cart-updated'));
  };

  const logout = () => {
    // Don't clear cart - it should persist for when user logs back in
    setUser(null);
    setToken(null);
    localStorage.removeItem('shoppulse-user');
    localStorage.removeItem('shoppulse-token');
    
    // Trigger cart update to show empty cart (for logged out state)
    window.dispatchEvent(new Event('cart-updated'));
  };

  const value = useMemo(
    () => ({ 
      user, 
      token,
      login, 
      logout,
      isAuthenticated: !!user && !!token 
    }), 
    [user, token]
  );
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  return useContext(AuthContext);
}

export default AuthContext;