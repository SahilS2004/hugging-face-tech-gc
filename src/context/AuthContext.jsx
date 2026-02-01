import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  getStoredToken,
  handleOAuthCallback,
  initiateOAuth,
  disconnectService,
  getTokenTimeRemaining,
  isServiceConnected,
  SERVICES
} from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [services, setServices] = useState(() => {
    // Initialize with current connection state
    return SERVICES.map(service => ({
      ...service,
      connected: isServiceConnected(service.id),
      token: getStoredToken(service.id)
    }));
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check for OAuth callback on mount
  useEffect(() => {
    const checkCallback = async () => {
      const result = await handleOAuthCallback();
      
      if (result?.success) {
        // Update the connected service
        setServices(prev => prev.map(service => 
          service.id === result.serviceId
            ? { ...service, connected: true, token: result.tokenData }
            : service
        ));
      } else if (result?.error) {
        setError(result.error);
      }
      
      setLoading(false);
    };
    
    checkCallback();
  }, []);

  // Periodically check token expiration
  useEffect(() => {
    const checkExpiration = () => {
      setServices(prev => prev.map(service => {
        const stillConnected = isServiceConnected(service.id);
        if (service.connected !== stillConnected) {
          return {
            ...service,
            connected: stillConnected,
            token: stillConnected ? getStoredToken(service.id) : null
          };
        }
        return service;
      }));
    };

    // Check every 30 seconds
    const interval = setInterval(checkExpiration, 30000);
    return () => clearInterval(interval);
  }, []);

  const connect = useCallback((serviceId) => {
    initiateOAuth(serviceId);
  }, []);

  const disconnect = useCallback((serviceId) => {
    disconnectService(serviceId);
    setServices(prev => prev.map(service => 
      service.id === serviceId
        ? { ...service, connected: false, token: null }
        : service
    ));
  }, []);

  const getTimeRemaining = useCallback((serviceId) => {
    return getTokenTimeRemaining(serviceId);
  }, []);

  const refreshState = useCallback(() => {
    setServices(SERVICES.map(service => ({
      ...service,
      connected: isServiceConnected(service.id),
      token: getStoredToken(service.id)
    })));
  }, []);

  const value = {
    services,
    loading,
    error,
    connect,
    disconnect,
    getTimeRemaining,
    refreshState,
    clearError: () => setError(null)
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
