import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Shield, ShieldCheck, ShieldAlert, Plus } from 'lucide-react';
import { adminsApi } from '@/api/admins';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/ui/empty-state';
import { toast } from 'sonner';
import type { Admin, AdminPermissions } from '@/types';
import { format } from 'date-fns';

export function AdminsPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [editingAdmin, setEditingAdmin] = useState<string | null>(null);

  const { data: admins, isLoading } = useQuery({
    queryKey: ['admins'],
    queryFn: adminsApi.getAdmins,
  });

  const updatePermissionsMutation = useMutation({
    mutationFn: ({
      id,
      permissions,
    }: {
      id: string;
      permissions: Partial<AdminPermissions>;
    }) => adminsApi.updatePermissions(id, permissions),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admins'] });
      toast.success('Permissions updated successfully');
      setEditingAdmin(null);
    },
    onError: () => {
      toast.error('Failed to update permissions');
    },
  });

  const handlePermissionToggle = (
    admin: Admin,
    permission: keyof AdminPermissions
  ) => {
    updatePermissionsMutation.mutate({
      id: admin.id,
      permissions: {
        [permission]: !admin.permissions[permission],
      },
    });
  };

  const countActivePermissions = (permissions: AdminPermissions) => {
    return Object.values(permissions).filter(Boolean).length;
  };

  const getRoleBadge = (permissions: AdminPermissions) => {
    const count = countActivePermissions(permissions);
    if (count === 5) return <Badge variant="default">{t('common.status.superAdmin')}</Badge>;
    if (count >= 3) return <Badge variant="secondary">{t('common.status.moderator')}</Badge>;
    return <Badge variant="outline">{t('common.status.moderator')}</Badge>;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('admins.title')}</h1>
          <p className="text-muted-foreground mt-2">
            {t('admins.subtitle')}
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          {t('admins.addAdmin')}
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('admins.stats.total')}</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">{admins?.data.length || 0}</div>
              )}
            </CardContent>
          </Card>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('admins.stats.super')}</CardTitle>
              <ShieldCheck className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">
                  {admins?.data.filter((a) => countActivePermissions(a.permissions) === 5)
                    .length || 0}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('admins.stats.mods')}</CardTitle>
              <ShieldAlert className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">
                  {admins?.data.filter(
                    (a) =>
                      countActivePermissions(a.permissions) >= 3 &&
                      countActivePermissions(a.permissions) < 5
                  ).length || 0}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Admins List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-4 w-48" />
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : admins?.data.length === 0 ? (
          <Card>
            <CardContent className="py-8">
              <EmptyState
                icon={Shield}
                title={t('admins.empty.title')}
                description={t('admins.empty.desc')}
                action={{ label: t('admins.empty.action'), onClick: () => {} }}
              />
            </CardContent>
          </Card>
        ) : (
          admins?.data.map((admin) => (
            <motion.div
              key={admin.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Shield className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          @{admin.username}
                          {getRoleBadge(admin.permissions)}
                        </CardTitle>
                        <CardDescription>
                          Telegram ID: {admin.telegramId} • Added{' '}
                          {format(new Date(admin.createdAt), 'MMM dd, yyyy')}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {countActivePermissions(admin.permissions)} of 5 permissions
                    </div>
                  </div>
                </CardHeader>
                <Separator />
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold">Permissions</h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="flex items-center justify-between space-x-2">
                        <div className="flex-1">
                          <Label htmlFor={`${admin.id}-ban`} className="cursor-pointer">
                            Can Ban Users
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Allow banning and unbanning users
                          </p>
                        </div>
                        <Switch
                          id={`${admin.id}-ban`}
                          checked={admin.permissions.canBan}
                          onCheckedChange={() =>
                            handlePermissionToggle(admin, 'canBan')
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between space-x-2">
                        <div className="flex-1">
                          <Label htmlFor={`${admin.id}-mute`} className="cursor-pointer">
                            Can Mute Users
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Allow muting and unmuting users
                          </p>
                        </div>
                        <Switch
                          id={`${admin.id}-mute`}
                          checked={admin.permissions.canMute}
                          onCheckedChange={() =>
                            handlePermissionToggle(admin, 'canMute')
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between space-x-2">
                        <div className="flex-1">
                          <Label
                            htmlFor={`${admin.id}-warnings`}
                            className="cursor-pointer"
                          >
                            Can Manage Warnings
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Issue and remove warnings
                          </p>
                        </div>
                        <Switch
                          id={`${admin.id}-warnings`}
                          checked={admin.permissions.canManageWarnings}
                          onCheckedChange={() =>
                            handlePermissionToggle(admin, 'canManageWarnings')
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between space-x-2">
                        <div className="flex-1">
                          <Label
                            htmlFor={`${admin.id}-keywords`}
                            className="cursor-pointer"
                          >
                            Can Manage Keywords
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Add and remove forbidden keywords
                          </p>
                        </div>
                        <Switch
                          id={`${admin.id}-keywords`}
                          checked={admin.permissions.canManageKeywords}
                          onCheckedChange={() =>
                            handlePermissionToggle(admin, 'canManageKeywords')
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between space-x-2 md:col-span-2">
                        <div className="flex-1">
                          <Label
                            htmlFor={`${admin.id}-admins`}
                            className="cursor-pointer font-semibold"
                          >
                            Can Manage Admins
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Add, remove admins and modify permissions
                          </p>
                        </div>
                        <Switch
                          id={`${admin.id}-admins`}
                          checked={admin.permissions.canManageAdmins}
                          onCheckedChange={() =>
                            handlePermissionToggle(admin, 'canManageAdmins')
                          }
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
