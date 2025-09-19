import { useState, useCallback } from 'react';
import { useFetch } from './useFetch';
import { Post, PostWithUser } from '@/types';
import { API_ENDPOINTS } from '@/lib/constants';

export function usePosts() {
  const [simulateError, setSimulateError] = useState(false);
  
  const url = simulateError ? API_ENDPOINTS.INVALID_POSTS : API_ENDPOINTS.POSTS;
  
  const {
    data: posts,
    loading,
    error,
    refetch,
    retry,
  } = useFetch<Post[]>(url, {
    immediate: true,
    retryCount: 3,
    retryDelay: 1000,
  });

  const toggleErrorSimulation = useCallback(() => {
    setSimulateError(prev => !prev);
  }, []);

  const getPostById = useCallback((id: number): Post | undefined => {
    return posts?.find(post => post.id === id);
  }, [posts]);

  const getPostsByUserId = useCallback((userId: number): Post[] => {
    return posts?.filter(post => post.userId === userId) || [];
  }, [posts]);

  return {
    posts: posts || [],
    loading,
    error,
    refetch,
    retry,
    simulateError,
    toggleErrorSimulation,
    getPostById,
    getPostsByUserId,
  };
}
