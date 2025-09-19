import { useState, useCallback } from 'react';
import { useFetch } from './useFetch';
import { User } from '@/types';
import { API_ENDPOINTS } from '@/lib/constants';

export function useUsers() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const {
    data: users,
    loading,
    error,
    refetch,
    retry,
  } = useFetch<User[]>(API_ENDPOINTS.USERS, {
    immediate: true,
    retryCount: 3,
    retryDelay: 1000,
  });

  const openUserModal = useCallback((user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  }, []);

  const closeUserModal = useCallback(() => {
    setSelectedUser(null);
    setIsModalOpen(false);
  }, []);

  const filteredUsers = users?.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.company.name.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const getUserById = useCallback((id: number): User | undefined => {
    return users?.find(user => user.id === id);
  }, [users]);

  return {
    users: users || [],
    filteredUsers,
    selectedUser,
    isModalOpen,
    searchQuery,
    loading,
    error,
    refetch,
    retry,
    openUserModal,
    closeUserModal,
    setSearchQuery,
    getUserById,
  };
}
