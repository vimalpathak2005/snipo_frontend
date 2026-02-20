import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Users, 
  Link as LinkIcon, 
  ExternalLink,
  Calendar,
  User,
  Globe
} from 'lucide-react';
import { toast } from 'sonner';
import { adminAPI } from '@/lib/api';
import { format } from 'date-fns';

export default function AdminSearch() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [searchType, setSearchType] = useState('all');

  const handleSearch = async () => {
    if (!query.trim()) {
      toast.error('Please enter a search query');
      return;
    }

    try {
      setLoading(true);
      const response = await adminAPI.search(query, searchType);
      if (response.success) {
        setResults(response.data);
      }
    } catch (error: any) {
      toast.error('Search failed');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Global Search</h1>
        <p className="text-muted-foreground">
          Search across users, URLs, and platform content
        </p>
      </div>

      {/* Search Box */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search users, URLs, emails, or keywords..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="pl-10 h-12 text-lg"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select 
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value)}
                  className="bg-transparent border rounded px-3 py-2 text-sm"
                >
                  <option value="all">All</option>
                  <option value="users">Users</option>
                  <option value="urls">URLs</option>
                </select>
                <Button 
                  onClick={handleSearch} 
                  disabled={loading}
                  className="h-12 px-6"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Search
                    </>
                  )}
                </Button>
              </div>
            </div>
            
            {/* Search Tips */}
            <div className="text-sm text-muted-foreground">
              <p>Tip: You can search by username, email, short code, or original URL</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {results && (
        <div className="space-y-6">
          {/* Users Results */}
          {results.users && results.users.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Users ({results.users.length})
                </CardTitle>
                <CardDescription>
                  Users matching your search
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {results.users.map((user: any) => (
                    <div key={user._id} className="flex items-center justify-between p-4 rounded-lg border">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{user.username}</h3>
                            <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                              {user.role}
                            </Badge>
                            <Badge variant={user.isActive ? 'default' : 'outline'}>
                              {user.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span>Joined {format(new Date(user.createdAt), 'MMM d, yyyy')}</span>
                            {user.lastLogin && (
                              <span>Last active {format(new Date(user.lastLogin), 'MMM d, yyyy')}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.location.href = `/admin/users/${user._id}`}
                      >
                        View Details
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* URLs Results */}
          {results.urls && results.urls.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LinkIcon className="w-5 h-5" />
                  URLs ({results.urls.length})
                </CardTitle>
                <CardDescription>
                  URLs matching your search
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {results.urls.map((url: any) => (
                    <div key={url._id} className="p-4 rounded-lg border space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                            <Globe className="w-5 h-5 text-blue-500" />
                          </div>
                          <div>
                            <h3 className="font-semibold">{url.title || 'Untitled URL'}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="font-mono">
                                {url.shortCode}
                              </Badge>
                              {url.isPopular && (
                                <Badge variant="default" className="bg-orange-500">
                                  Popular
                                </Badge>
                              )}
                              {url.isActive ? (
                                <Badge variant="default">Active</Badge>
                              ) : (
                                <Badge variant="secondary">Inactive</Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => window.open(url.shortUrl, '_blank')}
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Visit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.location.href = `/admin/urls/${url._id}`}
                          >
                            View Details
                          </Button>
                        </div>
                      </div>
                      
                      <div className="text-sm text-muted-foreground">
                        <p className="truncate">{url.originalUrl}</p>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            <span>By {url.userId?.username}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{format(new Date(url.createdAt), 'MMM d, yyyy')}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span>{url.clicks.toLocaleString()} clicks</span>
                          <span>{url.uniqueClicks.toLocaleString()} unique</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* No Results */}
          {(!results.users || results.users.length === 0) && 
           (!results.urls || results.urls.length === 0) && (
            <Card>
              <CardContent className="py-12 text-center">
                <Search className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No results found</h3>
                <p className="text-muted-foreground">
                  Try different search terms or broaden your search
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Search History */}
      {!results && (
        <Card>
          <CardHeader>
            <CardTitle>Search Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    User Search
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Search by username: john_doe</li>
                    <li>• Search by email: user@example.com</li>
                    <li>• Search by role: admin or user</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold flex items-center gap-2">
                    <LinkIcon className="w-4 h-4" />
                    URL Search
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Search by short code: abc123</li>
                    <li>• Search by domain: example.com</li>
                    <li>• Search by title: "marketing campaign"</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}