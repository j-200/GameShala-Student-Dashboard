import { useState, useEffect } from 'react';
import { useProgress } from '@/context/ProgressContext';

export function useOffline() {
  const { state, dispatch } = useProgress();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [pendingSyncs, setPendingSyncs] = useState([]);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      dispatch({ type: 'SET_OFFLINE', payload: false });
      syncPendingData();
    };

    const handleOffline = () => {
      setIsOnline(false);
      dispatch({ type: 'SET_OFFLINE', payload: true });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [dispatch]);

  const addPendingSync = (data) => {
    setPendingSyncs(prev => [...prev, { ...data, timestamp: Date.now() }]);
  };

  const syncPendingData = async () => {
    if (!isOnline || pendingSyncs.length === 0) return;

    try {
      // Sync all pending data
      for (const syncData of pendingSyncs) {
        if (syncData.type === 'gameScore') {
          await fetch('/api/game-scores', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(syncData.data),
          });
        } else if (syncData.type === 'lessonProgress') {
          await fetch('/api/lesson-progress', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(syncData.data),
          });
        }
      }

      // Clear pending syncs after successful sync
      setPendingSyncs([]);
      console.log('Successfully synced offline data');
    } catch (error) {
      console.error('Failed to sync offline data:', error);
    }
  };

  const saveOfflineData = (type, data) => {
    if (!isOnline) {
      addPendingSync({ type, data });
    }
  };

  return {
    isOnline,
    isOffline: state.isOffline,
    pendingSyncs,
    saveOfflineData,
    syncPendingData,
  };
}