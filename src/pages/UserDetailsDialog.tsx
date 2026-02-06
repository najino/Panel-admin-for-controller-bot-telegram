import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { warningsApi } from '@/api/warnings';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import type { User } from '@/types';
import { format } from 'date-fns';
import { AlertTriangle, Calendar, Hash, User as UserIcon } from 'lucide-react';

interface UserDetailsDialogProps {
  user: User;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UserDetailsDialog({ user, open, onOpenChange }: UserDetailsDialogProps) {
  const { t } = useTranslation();
  const { data: warnings } = useQuery({
    queryKey: ['warnings', user.id],
    queryFn: () => warningsApi.getUserWarnings(user.id),
    enabled: open,
  });

  const getStatusColor = (status: User['status']) => {
    switch (status) {
      case 'active':
        return 'text-green-600';
      case 'muted':
        return 'text-yellow-600';
      case 'banned':
        return 'text-red-600';
      case 'permanently_muted':
        return 'text-gray-600';
      default:
        return '';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t('common.actions.viewDetails')}</DialogTitle>
          <DialogDescription>
            {t('common.actions.viewDetails')} @{user.username}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <UserIcon className="h-4 w-4" />
                {t('users.table.username')}
              </div>
              <div className="font-medium">@{user.username}</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <Hash className="h-4 w-4" />
                {t('users.table.telegramId')}
              </div>
              <div className="font-medium">{user.telegramId}</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {t('users.table.joinDate')}
              </div>
              <div className="font-medium">
                {format(new Date(user.joinDate), 'MMM dd, yyyy HH:mm')}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground">{t('users.table.status')}</div>
              <div className={`font-medium ${getStatusColor(user.status)}`}>
                {user.status.replace('_', ' ').toUpperCase()}
              </div>
            </div>
            {user.firstName && (
              <div className="space-y-1">
                <div className="text-sm text-muted-foreground">First Name</div>
                <div className="font-medium">{user.firstName}</div>
              </div>
            )}
            {user.lastName && (
              <div className="space-y-1">
                <div className="text-sm text-muted-foreground">Last Name</div>
                <div className="font-medium">{user.lastName}</div>
              </div>
            )}
          </div>

          <Separator />

          {/* Warnings Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Warnings ({user.warningCount})
              </h3>
              {user.warningCount >= 3 && (
                <Badge variant="destructive">3+ Warnings - Auto Muted</Badge>
              )}
            </div>

            {warnings?.data && warnings.data.length > 0 ? (
              <div className="space-y-3">
                {warnings.data.map((warning) => (
                  <div
                    key={warning.id}
                    className="border rounded-lg p-4 space-y-2 bg-muted/50"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium">{warning.reason}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Issued by: @{warning.adminUsername}
                        </p>
                        {warning.keywordTriggered && (
                          <Badge variant="outline" className="mt-2">
                            Keyword: {warning.keywordTriggered}
                          </Badge>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                        {format(new Date(warning.createdAt), 'MMM dd, HH:mm')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No warnings issued
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
