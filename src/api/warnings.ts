import apiClient from './client';
import type { Warning, ApiResponse } from '@/types';

export const warningsApi = {
  // Get all warnings
  getWarnings: async () => {
    const response = await apiClient.get<ApiResponse<Warning[]>>('/warnings');
    return response.data;
  },

  // Get warnings for a specific user
  getUserWarnings: async (userId: string) => {
    const response = await apiClient.get<ApiResponse<Warning[]>>(`/warnings/user/${userId}`);
    return response.data;
  },

  // Add warning to user
  addWarning: async (userId: string, reason: string) => {
    const response = await apiClient.post<ApiResponse<Warning>>('/warnings', {
      userId,
      reason,
    });
    return response.data;
  },

  // Remove warning
  removeWarning: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<void>>(`/warnings/${id}`);
    return response.data;
  },

  // Clear all warnings for a user
  clearUserWarnings: async (userId: string) => {
    const response = await apiClient.delete<ApiResponse<void>>(`/warnings/user/${userId}`);
    return response.data;
  },
};
