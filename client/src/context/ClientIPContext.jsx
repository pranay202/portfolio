import React, { createContext, useState, useEffect } from 'react';

export const ClientIPContext = createContext(null);

export const ClientIPProvider = ({ children }) => {
  const [clientIP, setClientIP] = useState(null);
  const [loading, setLoading] = useState(false); // Add loading state

  useEffect(() => {
    const fetchIP = async () => {
      try {
        const response = await fetch('https://api64.ipify.org?format=json');
        const data = await response.json();
        setClientIP(data.ip);
      } catch (error) {
        console.error('Error fetching IP:', error);
      } finally {
        setLoading(false); // Mark loading as complete
      }
    };

    fetchIP();
  }, []);

  //if (loading) return <div>Loading IP...</div>; // Show loading until IP is fetched

  // if (loading) return <div>Loading IP...</div>; // Show loading until IP is fetched

  return (
    <ClientIPContext.Provider value={clientIP}>
      {children}
    </ClientIPContext.Provider>
  );
};
