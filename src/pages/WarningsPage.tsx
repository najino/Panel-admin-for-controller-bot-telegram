import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, Plus, Trash2, Filter } from 'lucide-react';
import { warningsApi } from '@/api/warnings';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/ui/empty-state';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import type { Warning } from '@/types';
import { format } from 'date-fns';

export function WarningsPage() {
  const { t } = useTranslation();
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; warning: Warning | null }>({
    open: false,
    warning: null,
  });
  const [newWarning, setNewWarning] = useState({ userId: '', reason: '' });
  const queryClient = useQueryClient();

  const { data: warnings, isLoading } = useQuery({
    queryKey: ['warnings'],
    queryFn: warningsApi.getWarnings,
  });

  const addWarningMutation = useMutation({
    mutationFn: () => warningsApi.addWarning(newWarning.userId, newWarning.reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warnings'] });
      toast.success('Warning issued successfully');
      setAddDialogOpen(false);
      setNewWarning({ userId: '', reason: '' });
    },
    onError: () => {
      toast.error('Failed to issue warning');
    },
  });

  const removeWarningMutation = useMutation({
    mutationFn: warningsApi.removeWarning,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warnings'] });
      toast.success('Warning removed successfully');
      setDeleteDialog({ open: false, warning: null });
    },
    onError: () => {
      toast.error('Failed to remove warning');
    },
  });

  const groupedWarnings = warnings?.data.reduce((acc, warning) => {
    const userId = warning.userId;
    if (!acc[userId]) {
      acc[userId] = {
        username: warning.username,
        warnings: [],
      };
    }
    acc[userId].warnings.push(warning);
    return acc;
  }, {} as Record<string, { username: string; warnings: Warning[] }>);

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
          <h1 className="text-3xl font-bold tracking-tight">{t('warnings.title')}</h1>
          <p className="text-muted-foreground mt-2">
            {t('warnings.subtitle')}
          </p>
        </div>
        <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              {t('warnings.issueWarning')}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t('warnings.dialog.title')}</DialogTitle>
              <DialogDescription>
                {t('warnings.dialog.desc')}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="userId">{t('warnings.dialog.userId')}</Label>
                <Input
                  id="userId"
                  placeholder={t('warnings.dialog.userId')}
                  value={newWarning.userId}
                  onChange={(e) =>
                    setNewWarning({ ...newWarning, userId: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reason">{t('warnings.dialog.reason')}</Label>
                <Input
                  id="reason"
                  placeholder={t('warnings.dialog.reason')}
                  value={newWarning.reason}
                  onChange={(e) =>
                    setNewWarning({ ...newWarning, reason: e.target.value })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                onClick={() => addWarningMutation.mutate()}
                disabled={!newWarning.userId || !newWarning.reason}
              >
                {t('warnings.issueWarning')}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('warnings.stats.total')}</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">{warnings?.data.length || 0}</div>
              )}
            </CardContent>
          </Card>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('warnings.stats.usersWithWarnings')}</CardTitle>
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">
                  {Object.keys(groupedWarnings || {}).length}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t('warnings.stats.critical')}</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">
                  {Object.values(groupedWarnings || {}).filter((u) => u.warnings.length >= 3)
                    .length}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Warnings List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-5 w-24" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : Object.keys(groupedWarnings || {}).length === 0 ? (
          <Card>
            <CardContent className="py-8">
              <EmptyState
                icon={AlertTriangle}
                title={t('warnings.empty.title')}
                description={t('warnings.empty.desc')}
                action={{
                  label: t('warnings.issueWarning'),
                  onClick: () => setAddDialogOpen(true),
                }}
              />
            </CardContent>
          </Card>
        ) : (
          Object.entries(groupedWarnings || {}).map(([userId, { username, warnings }]) => (
            <motion.div
              key={userId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-10 w-10 rounded-full flex items-center justify-center ${
                          warnings.length >= 3
                            ? 'bg-red-500/10'
                            : warnings.length >= 2
                            ? 'bg-yellow-500/10'
                            : 'bg-blue-500/10'
                        }`}
                      >
                        <AlertTriangle
                          className={`h-5 w-5 ${
                            warnings.length >= 3
                              ? 'text-red-500'
                              : warnings.length >= 2
                              ? 'text-yellow-500'
                              : 'text-blue-500'
                          }`}
                        />
                      </div>
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          @{username}
                          {warnings.length >= 3 ? (
                            <Badge variant="destructive">
                              {warnings.length} Warnings - Auto Muted
                            </Badge>
                          ) : warnings.length >= 2 ? (
                            <Badge variant="warning">{warnings.length} Warnings</Badge>
                          ) : (
                            <Badge variant="secondary">{warnings.length} Warning</Badge>
                          )}
                        </CardTitle>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {warnings.map((warning) => (
                      <div
                        key={warning.id}
                        className="flex items-start justify-between border rounded-lg p-4 bg-muted/50"
                      >
                        <div className="flex-1">
                          <p className="font-medium">{warning.reason}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span>Issued by: @{warning.adminUsername}</span>
                            <span>•</span>
                            <span>
                              {format(new Date(warning.createdAt), 'MMM dd, yyyy HH:mm')}
                            </span>
                            {warning.keywordTriggered && (
                              <>
                                <span>•</span>
                                <Badge variant="outline">
                                  Keyword: {warning.keywordTriggered}
                                </Badge>
                              </>
                            )}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteDialog({ open: true, warning })}
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={deleteDialog.open}
        onOpenChange={(open) => !open && setDeleteDialog({ open: false, warning: null })}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove Warning</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove this warning? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                deleteDialog.warning && removeWarningMutation.mutate(deleteDialog.warning.id)
              }
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
}
