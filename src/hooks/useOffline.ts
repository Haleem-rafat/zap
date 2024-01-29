import React, { useEffect } from 'react';

export default function useOffline() {
  const storedIsOffline = localStorage.getItem('isOffline');
  const [isOffline, setIsOffline] = React.useState(
    storedIsOffline ? JSON.parse(storedIsOffline) : false
  );

  // Set up handlers
  function onOffline() {
    setIsOffline(true);
    localStorage.setItem('isOffline', JSON.stringify(true));
  }

  function onOnline() {
    setIsOffline(false);
    localStorage.setItem('isOffline', JSON.stringify(false));
  }

  useEffect(() => {
    // Set up handlers
    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);

    // Return a function removing these handlers on unmount
    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
    };
  }, []);

  // Return an object with loading and offline states
  return { isOffline };
}
