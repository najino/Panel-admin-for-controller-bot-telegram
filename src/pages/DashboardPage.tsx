import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Users,
  Shield,
  AlertTriangle,
  Ban,
  TrendingUp,
  Activity,
} from 'lucide-react';
import { usersApi } from '@/api/users';
import { adminsApi } from '@/api/admins';
import { warningsApi } from '@/api/warnings';
import { keywordsApi } from '@/api/keywords';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function DashboardPage() {
  const { t } = useTranslation();
  const { data: users } = useQuery({
    queryKey: ['users'],
    queryFn: () => usersApi.getUsers(undefined, 1, 100),
  });

  const { data: admins } = useQuery({
    queryKey: ['admins'],
    queryFn: adminsApi.getAdmins,
  });

  const { data: warnings } = useQuery({
    queryKey: ['warnings'],
    queryFn: warningsApi.getWarnings,
  });

  const { data: keywords } = useQuery({
    queryKey: ['keywords'],
    queryFn: keywordsApi.getKeywords,
  });

  const stats = [
    {
      title: t('dashboard.totalUsers'),
      value: users?.data.total || 0,
      icon: Users,
      description: t('dashboard.allRegisteredUsers'),
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: t('dashboard.activeAdmins'),
      value: admins?.data.length || 0,
      icon: Shield,
      description: t('dashboard.managingCommunity'),
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      title: t('dashboard.totalWarnings'),
      value: warnings?.data.length || 0,
      icon: AlertTriangle,
      description: t('dashboard.issuedWarnings'),
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      title: t('dashboard.forbiddenKeywords'),
      value: keywords?.data.length || 0,
      icon: Ban,
      description: t('dashboard.autoModerationActive'),
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
    },
  ];

  const activeUsers = users?.data.items.filter((u) => u.status === 'active').length || 0;
  const mutedUsers = users?.data.items.filter((u) => u.status === 'muted').length || 0;
  const bannedUsers = users?.data.items.filter((u) => u.status === 'banned').length || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('dashboard.title')}</h1>
        <p className="text-muted-foreground mt-2">
          {t('dashboard.welcome')}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* User Status Overview */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              {t('dashboard.userStatus')}
            </CardTitle>
            <CardDescription>{t('dashboard.userStatusDesc')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{t('dashboard.activeUsers')}</span>
                <span className="text-sm font-bold text-green-600">{activeUsers}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 transition-all"
                  style={{
                    width: `${(activeUsers / (users?.data.total || 1)) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{t('dashboard.mutedUsers')}</span>
                <span className="text-sm font-bold text-yellow-600">{mutedUsers}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-yellow-500 transition-all"
                  style={{
                    width: `${(mutedUsers / (users?.data.total || 1)) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{t('dashboard.bannedUsers')}</span>
                <span className="text-sm font-bold text-red-600">{bannedUsers}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-500 transition-all"
                  style={{
                    width: `${(bannedUsers / (users?.data.total || 1)) * 100}%`,
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              {t('dashboard.moderationActivity')}
            </CardTitle>
            <CardDescription>{t('dashboard.recentStats')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                </div>
                <div>
                  <p className="text-sm font-medium">{t('dashboard.warningsIssued')}</p>
                  <p className="text-xs text-muted-foreground">{t('dashboard.allTime')}</p>
                </div>
              </div>
              <span className="text-lg font-bold">{warnings?.data.length || 0}</span>
            </div>

            <div className="flex items-center justify-between py-3 border-b">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                  <Ban className="h-5 w-5 text-red-500" />
                </div>
                <div>
                  <p className="text-sm font-medium">{t('dashboard.activeKeywords')}</p>
                  <p className="text-xs text-muted-foreground">{t('dashboard.autoModeration')}</p>
                </div>
              </div>
              <span className="text-lg font-bold">{keywords?.data.length || 0}</span>
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <p className="text-sm font-medium">{t('dashboard.activeModerators')}</p>
                  <p className="text-xs text-muted-foreground">{t('dashboard.onlineNow')}</p>
                </div>
              </div>
              <span className="text-lg font-bold">{admins?.data.length || 0}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>{t('dashboard.systemHealth')}</CardTitle>
          <CardDescription>{t('dashboard.systemRunningSmooth')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium">{t('dashboard.allSystemsOperational')}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
