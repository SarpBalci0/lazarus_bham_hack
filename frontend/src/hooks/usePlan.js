import { useState, useEffect } from 'react';
import { getPlan } from '../services/api';

export function usePlan() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const planId = localStorage.getItem('plan_id');
    if (!planId) {
      setError('No plan found.');
      setLoading(false);
      return;
    }
    getPlan(planId)
      .then((res) => setPlan(res.data))
      .catch(() => setError('Failed to load plan.'))
      .finally(() => setLoading(false));
  }, []);

  return { plan, loading, error };
}
