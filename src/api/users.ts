import apiClient from './client';
import type { User, ApiResponse, PaginatedResponse, UserFilters } from '@/types';

export const usersApi = {
  // Get all users with filters
  getUsers: async (filters?: UserFilters, page = 1, pageSize = 10) => {
    const params = new URLSearchParams();
    if (filters?.search) params.append('search', filters.search);
    if (filters?.status && filters.status !== 'all') params.append('status', filters.status);
    if (filters?.sortBy) params.append('sortBy', filters.sortBy);
    if (filters?.sortOrder) params.append('sortOrder', filters.sortOrder);
    params.append('page', page.toString());
    params.append('pageSize', pageSize.toString());

    const response = await apiClient.get<ApiResponse<PaginatedResponse<User>>>(
      `/users?${params.toString()}`
    );
    return response.data;
  },

  // Get single user
  getUser: async (id: string) => {
    const response = await apiClient.get<ApiResponse<User>>(`/users/${id}`);
    return response.data;
  },

  // Get muted users
  getMutedUsers: async () => {
    const response = await apiClient.get<ApiResponse<User[]>>('/users?status=muted');
    return response.data;
  },

  // Get banned users
  getBannedUsers: async () => {
    const response = await apiClient.get<ApiResponse<User[]>>('/users?status=banned');
    return response.data;
  },

  // Unmute user
  unmuteUser: async (id: string) => {
    const response = await apiClient.post<ApiResponse<User>>(`/users/${id}/unmute`);
    return response.data;
  },

  // Unban user
  unbanUser: async (id: string) => {
    const response = await apiClient.post<ApiResponse<User>>(`/users/${id}/unban`);
    return response.data;
  },

  // Ban user
  banUser: async (id: string, reason?: string) => {
    const response = await apiClient.post<ApiResponse<User>>(`/users/${id}/ban`, { reason });
    return response.data;
  },

  // Mute user
  muteUser: async (id: string, duration?: number, reason?: string) => {
    const response = await apiClient.post<ApiResponse<User>>(`/users/${id}/mute`, { 
      duration, 
      reason 
    });
    return response.data;
  },
};
