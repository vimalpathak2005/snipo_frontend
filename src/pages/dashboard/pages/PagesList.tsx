import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  File, FileText, Calendar, Eye, Edit, Trash2, 
  Copy, MoreVertical, Search, Filter, Plus, 
  Grid, List, BarChart3, Lock, Globe, Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';
import { pagesAPI } from '@/lib/api';

interface Page {
  _id: string;
  title: string;
  slug: string;
  template: {
    name: string;
    slug: string;
  };
  isPublished: boolean;
  isActive: boolean;
  views: number;
  lastEdited: string;
  createdAt: string;
  settings?: {
    seo?: {
      title?: string;
      description?: string;
    };
  };
}

export function PagesList() {
  const navigate = useNavigate();
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const fetchPages = async () => {
    try {
      setLoading(true);
      const response = await pagesAPI.getPages({
        page: 1,
        limit: 50,
        search: search || undefined
      });
      
      if (response.success) {
        // Ensure all pages have valid dates
        const validatedPages = (response.pages || []).map(page => ({
          ...page,
          lastEdited: page.lastEdited || page.createdAt || new Date().toISOString(),
          template: page.template || { name: 'Unknown', slug: 'unknown' }
        }));
        setPages(validatedPages);
      } else {
        toast.error('Failed to load pages');
      }
    } catch (error) {
      toast.error('Error loading pages');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPages();
  }, [search]);

  const handleDelete = async (pageId: string) => {
    if (!confirm('Are you sure you want to delete this page? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await pagesAPI.deletePage(pageId);
      if (response.success) {
        toast.success('Page deleted successfully');
        fetchPages();
      } else {
        toast.error(response.error || 'Failed to delete page');
      }
    } catch (error) {
      toast.error('Error deleting page');
    }
  };

  const handleDuplicate = async (pageId: string) => {
    try {
      const response = await pagesAPI.duplicatePage(pageId);
      if (response.success) {
        toast.success('Page duplicated successfully');
        fetchPages();
      } else {
        toast.error(response.error || 'Failed to duplicate page');
      }
    } catch (error) {
      toast.error('Error duplicating page');
    }
  };

  const handlePublishToggle = async (pageId: string, currentStatus: boolean) => {
    try {
      const response = await pagesAPI.publishPage(pageId, !currentStatus);
      if (response.success) {
        toast.success(`Page ${!currentStatus ? 'published' : 'unpublished'} successfully`);
        fetchPages();
      } else {
        toast.error(response.error || 'Failed to update page status');
      }
    } catch (error) {
      toast.error('Error updating page status');
    }
  };

  const getPageUrl = (page: Page) => {
    const baseUrl = window.location.origin;
    return `${baseUrl}/m/${page.slug || page._id}`;
  };

  const copyPageUrl = (page: Page) => {
    navigator.clipboard.writeText(getPageUrl(page));
    toast.success('Page URL copied to clipboard');
  };

  // SAFE date formatting function - NO date-fns dependency
  const formatDate = (dateString: string): string => {
    if (!dateString) return 'Recently';
    
    try {
      // Parse the date safely
      const date = new Date(dateString);
      
      // Check if date is valid
      if (isNaN(date.getTime())) {
        return 'Recently';
      }
      
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMinutes = Math.floor(diffMs / (1000 * 60));
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      
      if (diffMinutes < 60) {
        return `${diffMinutes}m ago`;
      } else if (diffHours < 24) {
        return `${diffHours}h ago`;
      } else if (diffDays < 7) {
        return `${diffDays}d ago`;
      } else {
        // Format as short date
        return date.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
        });
      }
    } catch (error) {
      console.error('Error formatting date:', dateString, error);
      return 'Recently';
    }
  };

  if (loading && pages.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading pages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Pages</h1>
          <p className="text-muted-foreground">
            Create and manage your custom pages
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          >
            {viewMode === 'grid' ? (
              <>
                <List className="mr-2 h-4 w-4" />
                List View
              </>
            ) : (
              <>
                <Grid className="mr-2 h-4 w-4" />
                Grid View
              </>
            )}
          </Button>
          <Button onClick={() => navigate('/dashboard/pages/templates')}>
            <Plus className="mr-2 h-4 w-4" />
            Create Page
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search pages by title or content..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Empty State */}
      {pages.length === 0 && !loading && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No pages yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first page to get started
              </p>
              <Button onClick={() => navigate('/dashboard/pages/templates')}>
                <Plus className="mr-2 h-4 w-4" />
                Create Page
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pages Grid */}
      {viewMode === 'grid' && pages.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pages.map((page) => (
            <Card key={page._id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <File className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg truncate">{page.title}</CardTitle>
                      <CardDescription className="truncate">
                        {page.settings?.seo?.description || 'No description'}
                      </CardDescription>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => navigate(`/dashboard/pages/${page._id}/edit`)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate(`/dashboard/pages/${page._id}/analytics`)}>
                        <BarChart3 className="mr-2 h-4 w-4" />
                        Analytics
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => copyPageUrl(page)}>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy URL
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => window.open(getPageUrl(page), '_blank')}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Live
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleDuplicate(page._id)}>
                        <Copy className="mr-2 h-4 w-4" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handlePublishToggle(page._id, page.isPublished)}>
                        {page.isPublished ? (
                          <>
                            <Lock className="mr-2 h-4 w-4" />
                            Unpublish
                          </>
                        ) : (
                          <>
                            <Globe className="mr-2 h-4 w-4" />
                            Publish
                          </>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-red-600"
                        onClick={() => handleDelete(page._id)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Template</span>
                    <Badge variant="secondary">{page.template?.name || 'Unknown'}</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Status</span>
                    <Badge variant={page.isPublished ? 'default' : 'outline'}>
                      {page.isPublished ? 'Published' : 'Draft'}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Views</span>
                    <span className="font-medium">{page.views || 0}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t pt-4 flex justify-between">
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  Edited {formatDate(page.lastEdited)}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => navigate(`/dashboard/pages/${page._id}/edit`)}>
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => copyPageUrl(page)}>
                    <Copy className="h-3 w-3 mr-1" />
                    Copy
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Pages List View */}
      {viewMode === 'list' && pages.length > 0 && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium">Page</th>
                  <th className="text-left py-3 px-4 font-medium">Template</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Views</th>
                  <th className="text-left py-3 px-4 font-medium">Last Edited</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pages.map((page) => (
                  <tr key={page._id} className="border-b hover:bg-muted/50">
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium">{page.title}</div>
                        <div className="text-sm text-muted-foreground truncate max-w-xs">
                          {getPageUrl(page)}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="secondary">{page.template?.name || 'Unknown'}</Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={page.isPublished ? 'default' : 'outline'}>
                        {page.isPublished ? 'Published' : 'Draft'}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">{page.views || 0}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {formatDate(page.lastEdited)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => navigate(`/dashboard/pages/${page._id}/edit`)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => copyPageUrl(page)}>
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => navigate(`/dashboard/pages/${page._id}/analytics`)}>
                          <BarChart3 className="h-4 w-4" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem onClick={() => window.open(getPageUrl(page), '_blank')}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Live
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDuplicate(page._id)}>
                              <Copy className="mr-2 h-4 w-4" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => handleDelete(page._id)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}