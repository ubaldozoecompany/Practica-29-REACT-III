import { useState, useEffect, useCallback } from 'react';

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const useFetch = <T>(url: string | null) => {
  const [state, setState] = useState<FetchState<T>>({ data: null, loading: false, error: null });

  const fetchData = useCallback(async () => {
    if (!url) return;
    setState({ data: null, loading: true, error: null });
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Error al cargar los datos');
      const data = await response.json();
      setState({ data, loading: false, error: null });
    } catch (err) {
      setState({ data: null, loading: false, error: (err as Error).message });
    }
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { ...state, refetch: fetchData };
};