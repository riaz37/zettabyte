import { useState, useEffect, useCallback } from 'react';
import { ApiResponse } from '@/types';

interface UseFetchOptions {
  immediate?: boolean;
  retryCount?: number;
  retryDelay?: number;
}

export function useFetch<T>(
  url: string | null,
  options: UseFetchOptions = {}
): ApiResponse<T> & {
  refetch: () => void;
  retry: () => void;
} {
  const { immediate = true, retryCount = 3, retryDelay = 1000 } = options;
  
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState<string | null>(null);
  const [retryAttempts, setRetryAttempts] = useState(0);

  const fetchData = useCallback(async () => {
    if (!url) return;
    
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      setData(result);
      setRetryAttempts(0);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      
      // Auto retry logic
      if (retryAttempts < retryCount) {
        setTimeout(() => {
          setRetryAttempts(prev => prev + 1);
          fetchData();
        }, retryDelay);
      }
    } finally {
      setLoading(false);
    }
  }, [url, retryAttempts, retryCount, retryDelay]);

  const refetch = useCallback(() => {
    setRetryAttempts(0);
    fetchData();
  }, [fetchData]);

  const retry = useCallback(() => {
    setRetryAttempts(0);
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (immediate && url) {
      fetchData();
    }
  }, [immediate, url, fetchData]);

  return {
    data,
    loading,
    error,
    refetch,
    retry,
  };
}
