// This file contains mock data for development
// In production, this would be replaced with actual API calls

import type { User, Admin, Warning, Keyword, AdminPermissions } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    username: 'john_doe',
    telegramId: '123456789',
    firstName: 'John',
    lastName: 'Doe',
    joinDate: '2024-01-15T10:30:00Z',
    status: 'active',
    warningCount: 0,
    lastActive: '2026-02-06T08:00:00Z',
  },
  {
    id: '2',
    username: 'jane_smith',
    telegramId: '987654321',
    firstName: 'Jane',
    lastName: 'Smith',
    joinDate: '2024-02-20T14:45:00Z',
    status: 'muted',
    warningCount: 1,
    lastActive: '2026-02-05T16:30:00Z',
  },
  {
    id: '3',
    username: 'bad_actor',
    telegramId: '555555555',
    firstName: 'Bad',
    lastName: 'Actor',
    joinDate: '2024-03-10T09:15:00Z',
    status: 'permanently_muted',
    warningCount: 3,
    lastActive: '2026-01-30T12:00:00Z',
  },
  {
    id: '4',
    username: 'troublemaker',
    telegramId: '777777777',
    firstName: 'Trouble',
    lastName: 'Maker',
    joinDate: '2024-01-05T11:20:00Z',
    status: 'banned',
    warningCount: 2,
    lastActive: '2026-01-25T10:00:00Z',
  },
];

// Mock Admins
export const mockAdmins: Admin[] = [
  {
    id: '1',
    userId: '100',
    username: 'super_admin',
    telegramId: '111111111',
    permissions: {
      canBan: true,
      canMute: true,
      canManageWarnings: true,
      canManageKeywords: true,
      canManageAdmins: true,
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    userId: '101',
    username: 'moderator_one',
    telegramId: '222222222',
    permissions: {
      canBan: true,
      canMute: true,
      canManageWarnings: true,
      canManageKeywords: false,
      canManageAdmins: false,
    },
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z',
  },
  {
    id: '3',
    userId: '102',
    username: 'junior_mod',
    telegramId: '333333333',
    permissions: {
      canBan: false,
      canMute: true,
      canManageWarnings: true,
      canManageKeywords: false,
      canManageAdmins: false,
    },
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z',
  },
];

// Mock Warnings
export const mockWarnings: Warning[] = [
  {
    id: '1',
    userId: '2',
    username: 'jane_smith',
    reason: 'Spam messages',
    adminId: '1',
    adminUsername: 'super_admin',
    createdAt: '2026-01-15T10:00:00Z',
  },
  {
    id: '2',
    userId: '3',
    username: 'bad_actor',
    reason: 'Used forbidden keyword',
    adminId: '1',
    adminUsername: 'super_admin',
    createdAt: '2026-01-20T12:00:00Z',
    keywordTriggered: 'badword',
  },
  {
    id: '3',
    userId: '3',
    username: 'bad_actor',
    reason: 'Harassment',
    adminId: '2',
    adminUsername: 'moderator_one',
    createdAt: '2026-01-25T14:00:00Z',
  },
  {
    id: '4',
    userId: '3',
    username: 'bad_actor',
    reason: 'Repeated violations',
    adminId: '1',
    adminUsername: 'super_admin',
    createdAt: '2026-01-30T16:00:00Z',
  },
  {
    id: '5',
    userId: '4',
    username: 'troublemaker',
    reason: 'Inappropriate content',
    adminId: '2',
    adminUsername: 'moderator_one',
    createdAt: '2026-02-01T10:00:00Z',
  },
  {
    id: '6',
    userId: '4',
    username: 'troublemaker',
    reason: 'Used forbidden keyword',
    adminId: '1',
    adminUsername: 'super_admin',
    createdAt: '2026-02-03T12:00:00Z',
    keywordTriggered: 'spam',
  },
];

// Mock Keywords
export const mockKeywords: Keyword[] = [
  {
    id: '1',
    word: 'badword',
    createdAt: '2024-01-01T00:00:00Z',
    createdBy: 'super_admin',
  },
  {
    id: '2',
    word: 'spam',
    createdAt: '2024-01-01T00:00:00Z',
    createdBy: 'super_admin',
  },
  {
    id: '3',
    word: 'scam',
    createdAt: '2024-01-05T00:00:00Z',
    createdBy: 'super_admin',
  },
  {
    id: '4',
    word: 'phishing',
    createdAt: '2024-01-10T00:00:00Z',
    createdBy: 'moderator_one',
  },
  {
    id: '5',
    word: 'hack',
    createdAt: '2024-01-15T00:00:00Z',
    createdBy: 'super_admin',
  },
];
