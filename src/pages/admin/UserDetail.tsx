import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft,
  Mail,
  Calendar,
  User,
  Shield,
  CheckCircle,
  XCircle,
  Link as LinkIcon,
  MousePointerClick,
  TrendingUp,
  Globe,
  Edit,
  RefreshCw
} from 'lucide-react';
import { toast } from 'sonner';
import { adminAPI } from '@/lib/api';
import { format } from 'date-fns';

export default function AdminUserDetail() {
  const { userId } = useParams<{ userId: string }>();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchUserDetails = async () => {
    if (!userId) return;
    
    try {
      setLoading(true);
      const response = await adminAPI.getUserDetails(userId);
      if (response.success) {
        setUserData(response.data);
      }
    } catch (error: any) {
      toast.error('Failed to fetch user details');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, [userId]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4" />
          <div className="h-96 bg-muted rounded" />
        </div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="text-center py-12">
        <User className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">User not found</h3>
        <p className="text-muted-foreground mb-6">
          The user you're looking for doesn't exist or has been deleted.
        </p>
        <Button asChild>
          <Link to="/admin/users">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Users
          </Link>
        </Button>
      </div>
    );
  }

  const { user, stats, urls, analytics } = userData;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link to="/admin/users">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{user.username}</h1>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                <Shield className="w-3 h-3 mr-1" />
                {user.role}
              </Badge>
              <Badge variant={user.isActive ? 'default' : 'outline'}>
                {user.isActive ? 'Active' : 'Inactive'}
              </Badge>
              <Badge variant={user.isVerified ? 'default' : 'secondary'}>
                {user.isVerified ? 'Verified' : 'Unverified'}
              </Badge>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={fetchUserDetails}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Edit className="w-4 h-4 mr-2" />
            Edit User
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* User Info */}
        <div className="md:col-span-1 space-y-6">
          {/* User Profile Card */}
          <Card>
            <CardHeader>
              <CardTitle>User Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">
                    {user.username?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold">{user.username}</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    {user.email}
                  </p>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <div className="flex items-center gap-1">
                    {user.isActive ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                    <span>{user.isActive ? 'Active' : 'Inactive'}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Email Verified</span>
                  <div className="flex items-center gap-1">
                    {user.isVerified ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                    <span>{user.isVerified ? 'Verified' : 'Unverified'}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Role</span>
                  <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                    {user.role}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Member Since</span>
                  <span className="text-sm">
                    {format(new Date(user.createdAt), 'MMM d, yyyy')}
                  </span>
                </div>
                
                {user.lastLogin && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Last Login</span>
                    <span className="text-sm">
                      {format(new Date(user.lastLogin), 'MMM d, yyyy')}
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total URLs</span>
                  <div className="flex items-center gap-1">
                    <LinkIcon className="w-4 h-4" />
                    <span className="font-semibold">{stats?.totalUrls || 0}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active URLs</span>
                  <span className="font-semibold">{stats?.activeUrls || 0}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Clicks</span>
                  <div className="flex items-center gap-1">
                    <MousePointerClick className="w-4 h-4" />
                    <span className="font-semibold">{stats?.totalClicks?.toLocaleString() || 0}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Unique Clicks</span>
                  <span className="font-semibold">{stats?.totalUniqueClicks?.toLocaleString() || 0}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Popular URLs</span>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    <span className="font-semibold">{stats?.popularUrls || 0}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* User Activity */}
        <div className="md:col-span-2 space-y-6">
          {/* URLs List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Recent URLs</span>
                <Badge variant="outline">
                  {urls?.total || 0} total URLs
                </Badge>
              </CardTitle>
              <CardDescription>
                Recently created URLs by this user
              </CardDescription>
            </CardHeader>
            <CardContent>
              {urls?.list?.length > 0 ? (
                <div className="space-y-3">
                  {urls.list.slice(0, 5).map((url: any) => (
                    <div key={url._id} className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <div className="font-mono text-sm bg-muted px-2 py-1 rounded">
                            {url.shortCode}
                          </div>
                          {url.isPopular && (
                            <Badge variant="default" className="bg-orange-500">
                              Popular
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground truncate mt-1">
                          {url.originalUrl}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-semibold">{url.clicks}</div>
                          <div className="text-xs text-muted-foreground">clicks</div>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link to={`/admin/urls/${url._id}`}>
                            View
                          </Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                  
                  {urls.total > 5 && (
                    <div className="pt-4 text-center">
                      <Button variant="outline" size="sm" asChild>
                        <Link to={`/admin/urls?userId=${user._id}`}>
                          View All URLs
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <LinkIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No URLs created yet</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Analytics Overview */}
          {analytics && (
            <Card>
              <CardHeader>
                <CardTitle>Analytics Overview</CardTitle>
                <CardDescription>
                  User performance and engagement metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Unique Click Rate</div>
                    <div className="text-2xl font-bold">
                      {analytics.uniqueRate || '0'}%
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Top Countries</div>
                    <div className="space-y-1">
                      {analytics.topCountries?.slice(0, 2).map((country: any, index: number) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <span>{country.country}</span>
                          <span>{country.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* User Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>User Preferences</CardTitle>
            </CardHeader>
            <CardContent>
              {user.preferences ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Theme</span>
                    <span className="text-sm capitalize">{user.preferences.theme || 'system'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Default URL Expiry</span>
                    <span className="text-sm">{user.preferences.defaultUrlExpiry || 30} days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Timezone</span>
                    <span className="text-sm">{user.preferences.analyticsTimezone || 'UTC'}</span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-4 text-muted-foreground">
                  No preferences set
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}