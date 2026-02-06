import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Search,
  UserCheck,
  Ban,
  Volume2,
  VolumeX,
  MoreHorizontal,
  Eye,
  Users as UsersIcon,
} from 'lucide-react';
import { usersApi } from '@/api/users';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/ui/empty-state';
import { Pagination } from '@/components/ui/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import type { User, UserFilters } from '@/types';
import { format } from 'date-fns';
import { UserDetailsDialog } from './UserDetailsDialog';

export function UsersPage() {
  const { t, i18n } = useTranslation();
  const [filters, setFilters] = useState<UserFilters>({
    search: '',
    status: 'all',
    sortBy: 'joinDate',
    sortOrder: 'desc',
  });
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [actionDialog, setActionDialog] = useState<{
    open: boolean;
    user: User | null;
    action: 'ban' | 'unban' | 'mute' | 'unmute' | null;
  }>({ open: false, user: null, action: null });
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);

  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['users', filters, page],
    queryFn: () => usersApi.getUsers(filters, page, 10),
  });

  const banMutation = useMutation({
    mutationFn: (id: string) => usersApi.banUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('User banned successfully');
      setActionDialog({ open: false, user: null, action: null });
    },
    onError: () => {
      toast.error('Failed to ban user');
    },
  });

  const unbanMutation = useMutation({
    mutationFn: usersApi.unbanUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('User unbanned successfully');
      setActionDialog({ open: false, user: null, action: null });
    },
    onError: () => {
      toast.error('Failed to unban user');
    },
  });

  const muteMutation = useMutation({
    mutationFn: (id: string) => usersApi.muteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('User muted successfully');
      setActionDialog({ open: false, user: null, action: null });
    },
    onError: () => {
      toast.error('Failed to mute user');
    },
  });

  const unmuteMutation = useMutation({
    mutationFn: usersApi.unmuteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('User unmuted successfully');
      setActionDialog({ open: false, user: null, action: null });
    },
    onError: () => {
      toast.error('Failed to unmute user');
    },
  });

  const handleAction = () => {
    if (!actionDialog.user) return;

    switch (actionDialog.action) {
      case 'ban':
        banMutation.mutate(actionDialog.user.id);
        break;
      case 'unban':
        unbanMutation.mutate(actionDialog.user.id);
        break;
      case 'mute':
        muteMutation.mutate(actionDialog.user.id);
        break;
      case 'unmute':
        unmuteMutation.mutate(actionDialog.user.id);
        break;
    }
  };

  const getStatusBadge = (status: User['status']) => {
    const variants: Record<User['status'], 'success' | 'warning' | 'destructive' | 'secondary'> = {
      active: 'success',
      muted: 'warning',
      banned: 'destructive',
      permanently_muted: 'secondary',
    };

    return <Badge variant={variants[status]}>{status.replace('_', ' ')}</Badge>;
  };

  const getWarningBadge = (count: number) => {
    if (count === 0) return null;
    if (count >= 3) return <Badge variant="destructive">{count} warnings</Badge>;
    if (count >= 2) return <Badge variant="warning">{count} warnings</Badge>;
    return <Badge variant="secondary">{count} warning</Badge>;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('users.title')}</h1>
        <p className="text-muted-foreground mt-2">
          {t('users.subtitle')}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('dashboard.totalUsers')}</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">{data?.data.total || 0}</div>
              )}
            </CardContent>
          </Card>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('dashboard.activeUsers')}</CardTitle>
              <UserCheck className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">
                  {data?.data.items.filter((u) => u.status === 'active').length || 0}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('dashboard.mutedUsers')}</CardTitle>
              <VolumeX className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">
                  {data?.data.items.filter((u) => u.status === 'muted').length || 0}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('dashboard.bannedUsers')}</CardTitle>
              <Ban className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">
                  {data?.data.items.filter((u) => u.status === 'banned').length || 0}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className={`absolute ${i18n.language === 'fa' ? 'right-3' : 'left-3'} top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground`} />
              <Input
                placeholder={t('users.filters.search')}
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className={i18n.language === 'fa' ? 'pr-10' : 'pl-10'}
              />
            </div>
            <Select
              value={filters.status}
              onValueChange={(value) =>
                setFilters({ ...filters, status: value as UserFilters['status'] })
              }
            >
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder={t('users.filters.status')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('users.filters.all')}</SelectItem>
                <SelectItem value="active">{t('common.status.active')}</SelectItem>
                <SelectItem value="muted">{t('common.status.muted')}</SelectItem>
                <SelectItem value="banned">{t('common.status.banned')}</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={filters.sortBy}
              onValueChange={(value) =>
                setFilters({ ...filters, sortBy: value as UserFilters['sortBy'] })
              }
            >
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder={t('users.filters.sortBy')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="username">{t('users.table.username')}</SelectItem>
                <SelectItem value="joinDate">{t('users.table.joinDate')}</SelectItem>
                <SelectItem value="warningCount">{t('users.table.warnings')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>{t('common.users')}</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-12 flex-1" />
                </div>
              ))}
            </div>
          ) : data?.data.items.length === 0 ? (
            <EmptyState
              icon={UsersIcon}
              title={t('users.empty.title')}
              description={t('users.empty.desc')}
            />
          ) : (
            <>
              <div className="rounded-md border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[150px]">{t('users.table.username')}</TableHead>
                      <TableHead className="hidden md:table-cell">{t('users.table.telegramId')}</TableHead>
                      <TableHead className="hidden lg:table-cell">{t('users.table.joinDate')}</TableHead>
                      <TableHead>{t('users.table.status')}</TableHead>
                      <TableHead className="hidden sm:table-cell">{t('users.table.warnings')}</TableHead>
                      <TableHead className="text-right">{t('users.table.actions')}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data?.data.items.map((user) => (
                      <TableRow key={user.id} className="hover:bg-muted/50 transition-colors">
                        <TableCell className="font-medium">@{user.username}</TableCell>
                        <TableCell className="hidden md:table-cell">{user.telegramId}</TableCell>
                        <TableCell className="hidden lg:table-cell">
                          {format(new Date(user.joinDate), 'MMM dd, yyyy')}
                        </TableCell>
                        <TableCell>{getStatusBadge(user.status)}</TableCell>
                        <TableCell className="hidden sm:table-cell">
                          {getWarningBadge(user.warningCount)}
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() => {
                                  setSelectedUser(user);
                                  setDetailsDialogOpen(true);
                                }}
                              >
                                <Eye className="mr-2 h-4 w-4" />
                                {t('common.actions.viewDetails')}
                              </DropdownMenuItem>
                              {user.status === 'muted' && (
                                <DropdownMenuItem
                                  onClick={() =>
                                    setActionDialog({ open: true, user, action: 'unmute' })
                                  }
                                >
                                  <Volume2 className="mr-2 h-4 w-4" />
                                  Unmute
                                </DropdownMenuItem>
                              )}
                              {user.status === 'banned' && (
                                <DropdownMenuItem
                                  onClick={() =>
                                    setActionDialog({ open: true, user, action: 'unban' })
                                  }
                                >
                                  <UserCheck className="mr-2 h-4 w-4" />
                                  Unban
                                </DropdownMenuItem>
                              )}
                              {user.status === 'active' && (
                                <>
                                  <DropdownMenuItem
                                    onClick={() =>
                                      setActionDialog({ open: true, user, action: 'mute' })
                                    }
                                  >
                                    <VolumeX className="mr-2 h-4 w-4" />
                                    Mute
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() =>
                                      setActionDialog({ open: true, user, action: 'ban' })
                                    }
                                    className="text-red-600"
                                  >
                                    <Ban className="mr-2 h-4 w-4" />
                                    Ban
                                  </DropdownMenuItem>
                                </>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {data && data.data.totalPages > 1 && (
                <div className="mt-4">
                  <Pagination
                    currentPage={page}
                    totalPages={data.data.totalPages}
                    onPageChange={setPage}
                  />
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Action Confirmation Dialog */}
      <AlertDialog open={actionDialog.open} onOpenChange={(open) => !open && setActionDialog({ open: false, user: null, action: null })}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Action</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to {actionDialog.action} user @{actionDialog.user?.username}?
              This action can be reversed later.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleAction}>
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* User Details Dialog */}
      {selectedUser && (
        <UserDetailsDialog
          user={selectedUser}
          open={detailsDialogOpen}
          onOpenChange={setDetailsDialogOpen}
        />
      )}
    </motion.div>
  );
}
