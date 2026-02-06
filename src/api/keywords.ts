import apiClient from './client';
import type { Keyword, ApiResponse } from '@/types';

export const keywordsApi = {
  // Get all keywords
  getKeywords: async () => {
    const response = await apiClient.get<ApiResponse<Keyword[]>>('/keywords');
    return response.data;
  },

  // Add keyword
  addKeyword: async (word: string) => {
    const response = await apiClient.post<ApiResponse<Keyword>>('/keywords', { word });
    return response.data;
  },

  // Remove keyword
  removeKeyword: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<void>>(`/keywords/${id}`);
    return response.data;
  },

  // Bulk add keywords
  bulkAddKeywords: async (words: string[]) => {
    const response = await apiClient.post<ApiResponse<Keyword[]>>('/keywords/bulk', { words });
    return response.data;
  },
};
