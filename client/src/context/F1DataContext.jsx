import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchDriverStats } from '../services/api';

const F1DataContext = createContext(null);

export const F1DataProvider = ({ children }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadStats = async () => {
    setLoading(true);
    try {
      const data = await fetchDriverStats();
      setStats(data);
      setError(null);
    } catch (err) {
      setError('Could not fetch live F1 statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <F1DataContext.Provider value={{ stats, loading, error, refresh: loadStats }}>
      {children}
    </F1DataContext.Provider>
  );
};

export const useF1Data = () => {
  const context = useContext(F1DataContext);
  if (!context) {
    throw new Error('useF1Data must be used within an F1DataProvider');
  }
  return context;
};
