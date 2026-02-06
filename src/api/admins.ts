import apiClient from './client';
import type { Admin, AdminPermissions, ApiResponse } from '@/types';

export const adminsApi = {
  // Get all admins
  getAdmins: async () => {
    const response = await apiClient.get<ApiResponse<Admin[]>>('/admins');
    return response.data;
  },

  // Get single admin
  getAdmin: async (id: string) => {
    const response = await apiClient.get<ApiResponse<Admin>>(`/admins/${id}`);
    return response.data;
  },

  // Update admin permissions
  updatePermissions: async (id: string, permissions: Partial<AdminPermissions>) => {
    const response = await apiClient.patch<ApiResponse<Admin>>(
      `/admins/${id}/permissions`,
      permissions
    );
    return response.data;
  },

  // Add new admin
  addAdmin: async (userId: string, permissions: AdminPermissions) => {
    const response = await apiClient.post<ApiResponse<Admin>>('/admins', {
      userId,
      permissions,
    });
    return response.data;
  },

  // Remove admin
  removeAdmin: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<void>>(`/admins/${id}`);
    return response.data;
  },
};
