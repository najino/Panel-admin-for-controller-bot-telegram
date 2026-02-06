import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Ban, Plus, Trash2, Search } from 'lucide-react';
import { keywordsApi } from '@/api/keywords';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
import { toast } from 'sonner';
import type { Keyword } from '@/types';
import { format } from 'date-fns';

export function KeywordsPage() {
  const { t, i18n } = useTranslation();
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [newKeyword, setNewKeyword] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; keyword: Keyword | null }>({
    open: false,
    keyword: null,
  });
  const queryClient = useQueryClient();

  const { data: keywords, isLoading } = useQuery({
    queryKey: ['keywords'],
    queryFn: keywordsApi.getKeywords,
  });

  const addKeywordMutation = useMutation({
    mutationFn: keywordsApi.addKeyword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
      toast.success('Keyword added successfully');
      setAddDialogOpen(false);
      setNewKeyword('');
    },
    onError: () => {
      toast.error('Failed to add keyword');
    },
  });

  const removeKeywordMutation = useMutation({
    mutationFn: keywordsApi.removeKeyword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
      toast.success('Keyword removed successfully');
      setDeleteDialog({ open: false, keyword: null });
    },
    onError: () => {
      toast.error('Failed to remove keyword');
    },
  });

  const filteredKeywords =
    keywords?.data.filter((keyword) =>
      keyword.word.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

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
          <h1 className="text-3xl font-bold tracking-tight">{t('keywords.title')}</h1>
          <p className="text-muted-foreground mt-2">
            {t('keywords.subtitle')}
          </p>
        </div>
        <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              {t('keywords.addKeyword')}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t('keywords.dialog.title')}</DialogTitle>
              <DialogDescription>
                {t('keywords.dialog.desc')}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="keyword">{t('keywords.dialog.label')}</Label>
                <Input
                  id="keyword"
                  placeholder={t('keywords.dialog.placeholder')}
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                onClick={() => addKeywordMutation.mutate(newKeyword)}
                disabled={!newKeyword.trim()}
              >
                {t('keywords.addKeyword')}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Card */}
      <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('keywords.stats.total')}</CardTitle>
            <Ban className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold">{keywords?.data.length || 0}</div>
            )}
            <p className="text-xs text-muted-foreground mt-2">
              {t('keywords.stats.desc')}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className={`absolute ${i18n.language === 'fa' ? 'right-3' : 'left-3'} top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground`} />
            <Input
              placeholder={t('keywords.search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={i18n.language === 'fa' ? 'pr-10' : 'pl-10'}
            />
          </div>
        </CardContent>
      </Card>

      {/* Keywords List */}
      <Card>
        <CardHeader>
          <CardTitle>{t('keywords.list.title')}</CardTitle>
          <CardDescription>
            {t('keywords.list.desc')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-24 w-full" />
              ))}
            </div>
          ) : filteredKeywords.length === 0 ? (
            <EmptyState
              icon={Ban}
              title={searchQuery ? t('keywords.empty.noResults') : t('keywords.empty.noKeywords')}
              description={
                searchQuery
                  ? t('keywords.empty.adjust')
                  : t('keywords.empty.startAdd')
              }
              action={
                !searchQuery
                  ? {
                      label: t('keywords.addKeyword'),
                      onClick: () => setAddDialogOpen(true),
                    }
                  : undefined
              }
            />
          ) : (
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {filteredKeywords.map((keyword) => (
                <motion.div
                  key={keyword.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="relative group"
                >
                  <div className="flex items-center justify-between border rounded-lg p-4 bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Ban className="h-4 w-4 text-red-500 flex-shrink-0" />
                        <span className="font-medium truncate">{keyword.word}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Added by @{keyword.createdBy}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(keyword.createdAt), 'MMM dd, yyyy')}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => setDeleteDialog({ open: true, keyword })}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={deleteDialog.open}
        onOpenChange={(open) => !open && setDeleteDialog({ open: false, keyword: null })}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove Keyword</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove "{deleteDialog.keyword?.word}" from the forbidden
              keywords list? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                deleteDialog.keyword && removeKeywordMutation.mutate(deleteDialog.keyword.id)
              }
              className="bg-red-500 hover:bg-red-600"
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
}
