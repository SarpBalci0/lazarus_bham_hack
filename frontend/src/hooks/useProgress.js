import { useState, useEffect } from 'react';
import { getProgress } from '../services/api';

export function useProgress() {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const userId = localStorage.getItem('user_id');
    if (!userId) {
      setError('Not logged in.');
      setLoading(false);
      return;
    }
    getProgress(userId)
      .then((res) => setProgress(res.data))
      .catch(() => setError('Failed to load progress.'))
      .finally(() => setLoading(false));
  }, []);

  return { progress, loading, error };
}
