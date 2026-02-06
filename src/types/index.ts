// User Types
export interface User {
  id: string;
  username: string;
  telegramId: string;
  firstName?: string;
  lastName?: string;
  joinDate: string;
  status: 'active' | 'muted' | 'banned' | 'permanently_muted';
  warningCount: number;
  lastActive?: string;
}

// Admin Types
export interface AdminPermissions {
  canBan: boolean;
  canMute: boolean;
  canManageWarnings: boolean;
  canManageKeywords: boolean;
  canManageAdmins: boolean;
}

export interface Admin {
  id: string;
  userId: string;
  username: string;
  telegramId: string;
  permissions: AdminPermissions;
  createdAt: string;
  updatedAt: string;
}

// Warning Types
export interface Warning {
  id: string;
  userId: string;
  username: string;
  reason: string;
  adminId: string;
  adminUsername: string;
  createdAt: string;
  keywordTriggered?: string;
}

// Keyword Types
export interface Keyword {
  id: string;
  word: string;
  createdAt: string;
  createdBy: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Filter Types
export interface UserFilters {
  search?: string;
  status?: User['status'] | 'all';
  sortBy?: 'username' | 'joinDate' | 'warningCount';
  sortOrder?: 'asc' | 'desc';
}
