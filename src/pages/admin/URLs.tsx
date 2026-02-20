import React, { useEffect, useState } from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  MoreVertical, 
  Edit, 
  Trash2, 
  ExternalLink,
  Copy,
  Lock,
  TrendingUp,
  Filter,
  RefreshCw,
  Calendar
} from 'lucide-react';
import { toast } from 'sonner';
import { adminAPI } from '@/lib/api';
import { format } from 'date-fns';

export default function AdminURLs() {
  const [urls, setUrls] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    active: '',
    popular: '',
    hasPassword: ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 50,
    total: 0,
    totalPages: 0
  });

  const fetchURLs = async (page = 1) => {
    try {
      setLoading(true);
      const response = await adminAPI.getUrls({
        page,
        limit: pagination.limit,
        search,
        ...filters
      });
      
      if (response.success) {
        setUrls(response.data);
        setPagination(response.pagination);
      }
    } catch (error: any) {
      toast.error('Failed to fetch URLs');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchURLs();
  }, []);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const handleUpdateURL = async (urlId: string, updates: any) => {
    try {
      const response = await adminAPI.updateUrl(urlId, updates);
      if (response.success) {
        toast.success('URL updated successfully');
        fetchURLs(pagination.page);
      }
    } catch (error: any) {
      toast.error('Failed to update URL');
    }
  };

  const handleDeleteURL = async (urlId: string, shortCode: string) => {
    if (!confirm(`Are you sure you want to delete ${shortCode}?`)) return;
    
    try {
      const response = await adminAPI.deleteUrl(urlId);
      if (response.success) {
        toast.success('URL deleted successfully');
        fetchURLs(pagination.page);
      }
    } catch (error: any) {
      toast.error('Failed to delete URL');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">URL Management</h1>
          <p className="text-muted-foreground">
            Manage all shortened URLs on the platform
          </p>
        </div>
        
      </div>


      {/* URLs Table */}
      <Card>
        <CardHeader>
          <CardTitle>URLs ({pagination.totalUrls || urls.length})</CardTitle>
          <CardDescription>
            Showing {urls.length} URLs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Short URL</TableHead>
                <TableHead>Original URL</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead>Clicks</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell colSpan={7}>
                      <div className="h-10 bg-muted animate-pulse rounded" />
                    </TableCell>
                  </TableRow>
                ))
              ) : urls.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No URLs found
                  </TableCell>
                </TableRow>
              ) : (
                urls.map((url) => (
                  <TableRow key={url._id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="font-mono text-sm bg-muted px-2 py-1 rounded">
                          {url.shortCode}
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => handleCopy(url.shortUrl)}
                            title="Copy short URL"
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => window.open(url.shortUrl, '_blank')}
                            title="Visit short URL"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </Button>
                        </div>
                        {url.isPopular && (
                          <Badge variant="default" className="bg-orange-500">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            Popular
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-xs truncate" title={url.originalUrl}>
                        {url.originalUrl}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs">
                          {url.userId?.username?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{url.userId?.username}</p>
                          <p className="text-xs text-muted-foreground">{url.userId?.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-medium">{url.clicks?.toLocaleString() || 0}</div>
                        <div className="text-xs text-muted-foreground">
                          {url.uniqueClicks?.toLocaleString() || 0} unique
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge variant={url.isActive ? "default" : "secondary"}>
                          {url.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                        {url.password && (
                          <Badge variant="outline">
                            <Lock className="w-3 h-3 mr-1" />
                            Protected
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {format(new Date(url.createdAt), 'MMM d, yyyy')}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          
                          <DropdownMenuItem onClick={() => handleUpdateURL(url._id, { 
                            isActive: !url.isActive 
                          })}>
                            <Edit className="w-4 h-4 mr-2" />
                            {url.isActive ? 'Deactivate' : 'Activate'}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleUpdateURL(url._id, { 
                            isPopular: !url.isPopular 
                          })}>
                            <TrendingUp className="w-4 h-4 mr-2" />
                            {url.isPopular ? 'Remove Popular' : 'Mark as Popular'}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            className="text-red-600"
                            onClick={() => handleDeleteURL(url._id, url.shortCode)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete URL
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {/* Pagination */}
          {!loading && pagination.totalPages > 1 && (
            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-muted-foreground">
                Page {pagination.page} of {pagination.totalPages}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fetchURLs(pagination.page - 1)}
                  disabled={!pagination.hasPrevPage}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fetchURLs(pagination.page + 1)}
                  disabled={!pagination.hasNextPage}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}