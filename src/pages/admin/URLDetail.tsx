import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft,
  Copy,
  ExternalLink,
  Lock,
  Calendar,
  User,
  Globe,
  MousePointerClick,
  TrendingUp,
  BarChart3,
  Edit,
  RefreshCw,
  Shield
} from 'lucide-react';
import { toast } from 'sonner';
import { adminAPI } from '@/lib/api';
import { format } from 'date-fns';

export default function AdminURLDetail() {
  const { urlId } = useParams<{ urlId: string }>();
  const [urlData, setUrlData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchURLDetails = async () => {
    if (!urlId) return;
    
    try {
      setLoading(true);
      const response = await adminAPI.getUrlDetails(urlId);
      if (response.success) {
        setUrlData(response.data);
      }
    } catch (error: any) {
      toast.error('Failed to fetch URL details');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchURLDetails();
  }, [urlId]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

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

  if (!urlData) {
    return (
      <div className="text-center py-12">
        <Globe className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">URL not found</h3>
        <p className="text-muted-foreground mb-6">
          The URL you're looking for doesn't exist or has been deleted.
        </p>
        <Button asChild>
          <Link to="/admin/urls">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to URLs
          </Link>
        </Button>
      </div>
    );
  }

  const { url, user, analytics } = urlData;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link to="/admin/urls">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{url.title || 'Untitled URL'}</h1>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline" className="font-mono">
                {url.shortCode}
              </Badge>
              {url.isPopular && (
                <Badge variant="default" className="bg-orange-500">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Popular
                </Badge>
              )}
              {url.isPasswordProtected && (
                <Badge variant="outline">
                  <Lock className="w-3 h-3 mr-1" />
                  Protected
                </Badge>
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={fetchURLDetails}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Edit className="w-4 h-4 mr-2" />
            Edit URL
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* URL Info */}
        <div className="md:col-span-1 space-y-6">
          {/* URL Details Card */}
          <Card>
            <CardHeader>
              <CardTitle>URL Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Short URL</div>
                  <div className="flex items-center gap-2">
                    <div className="font-mono bg-muted px-2 py-1 rounded flex-1 truncate">
                      {url.shortUrl}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleCopy(url.shortUrl)}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => window.open(url.shortUrl, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Original URL</div>
                  <div className="truncate text-sm">{url.originalUrl}</div>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Status</span>
                    <Badge variant={url.isActive ? 'default' : 'secondary'}>
                      {url.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Created</span>
                    <span className="text-sm">
                      {format(new Date(url.createdAt), 'MMM d, yyyy')}
                    </span>
                  </div>
                  
                  {url.expiresAt && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Expires</span>
                      <span className="text-sm">
                        {format(new Date(url.expiresAt), 'MMM d, yyyy')}
                      </span>
                    </div>
                  )}
                  
                  {url.lastClicked && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Last Click</span>
                      <span className="text-sm">
                        {format(new Date(url.lastClicked), 'MMM d, yyyy')}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Owner Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                URL Owner
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">
                    {user?.username?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold">{user?.username}</h3>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                  <Badge variant={user?.role === 'admin' ? 'default' : 'secondary'} className="mt-1">
                    <Shield className="w-3 h-3 mr-1" />
                    {user?.role}
                  </Badge>
                </div>
              </div>
              <div className="mt-4">
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link to={`/admin/users/${user?._id}`}>
                    View User Profile
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Clicks</span>
                  <div className="flex items-center gap-1">
                    <MousePointerClick className="w-4 h-4" />
                    <span className="font-semibold">{url.clicks?.toLocaleString() || 0}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Unique Clicks</span>
                  <span className="font-semibold">{url.uniqueClicks?.toLocaleString() || 0}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Unique Rate</span>
                  <span className="font-semibold">{analytics?.summary?.uniqueRate || '0'}%</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Days Active</span>
                  <span className="font-semibold">{analytics?.summary?.daysSinceCreation || 0}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics */}
        <div className="md:col-span-2 space-y-6">
          {/* Top Countries */}
          {analytics?.countries?.data?.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  Top Countries
                </CardTitle>
                <CardDescription>
                  Geographic distribution of clicks
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analytics.countries.data.map((country: any, index: number) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">{country.country}</span>
                        <span className="text-sm font-medium">{country.count} clicks</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary rounded-full h-2"
                          style={{ 
                            width: `${(country.count / analytics.countries.total) * 100}%` 
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Device Distribution */}
          {analytics?.devices && (
            <Card>
              <CardHeader>
                <CardTitle>Device Distribution</CardTitle>
                <CardDescription>
                  Breakdown of clicks by device type
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(analytics.devices.percentages).map(([device, percentage]) => (
                    <div key={device} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm capitalize">{device}</span>
                        <span className="text-sm font-medium">{percentage}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-blue-500 rounded-full h-2"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Browser Distribution */}
          {analytics?.browsers && (
            <Card>
              <CardHeader>
                <CardTitle>Browser Distribution</CardTitle>
                <CardDescription>
                  Breakdown of clicks by web browser
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(analytics.browsers.percentages)
                    .filter(([_, percentage]) => parseFloat(percentage as string) > 0)
                    .map(([browser, percentage]) => (
                      <div key={browser} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm capitalize">{browser}</span>
                          <span className="text-sm font-medium">{percentage}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-green-500 rounded-full h-2"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Referrer Data */}
          {analytics?.referrers?.data?.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Top Referrers</CardTitle>
                <CardDescription>
                  Where clicks are coming from
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analytics.referrers.data.map((referrer: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                          <BarChart3 className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-medium">{referrer.referrer || 'Direct'}</div>
                          <div className="text-sm text-muted-foreground">
                            {referrer.count} clicks
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline">
                        {((referrer.count / analytics.referrers.total) * 100).toFixed(1)}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* URL Description */}
          {url.description && (
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{url.description}</p>
              </CardContent>
            </Card>
          )}

          {/* URL Tags */}
          {url.tags?.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {url.tags.map((tag: string, index: number) => (
                    <Badge key={index} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}