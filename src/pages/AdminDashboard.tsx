import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart3, 
  Users, 
  Link as LinkIcon, 
  Globe, 
  TrendingUp,
  Activity,
  Shield,
  Clock,
  Search,
  Filter,
  Download,
  RefreshCw,
  ChevronRight,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  UserCheck,
  UserX,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

// Mock data for development
const mockStats = {
  totalUsers: 1254,
  totalUrls: 8921,
  totalClicks: 452178,
  activeUsers: 342,
  newUsers: 48,
  popularUrls: 156,
  expiringUrls: 23
};

const mockUsers = [
  {
    id: '1',
    username: 'john_doe',
    email: 'john@example.com',
    role: 'user',
    isActive: true,
    createdAt: '2024-01-15',
    urlCount: 24,
    totalClicks: 1245
  },
  {
    id: '2',
    username: 'jane_smith',
    email: 'jane@example.com',
    role: 'admin',
    isActive: true,
    createdAt: '2024-01-10',
    urlCount: 156,
    totalClicks: 45234
  },
  {
    id: '3',
    username: 'bob_wilson',
    email: 'bob@example.com',
    role: 'user',
    isActive: false,
    createdAt: '2024-01-05',
    urlCount: 5,
    totalClicks: 23
  }
];

const mockUrls = [
  {
    id: '1',
    shortCode: 'abc123',
    originalUrl: 'https://example.com/very-long-url-path',
    clicks: 1245,
    uniqueClicks: 845,
    createdAt: '2024-01-20',
    isActive: true,
    isPopular: true,
    user: 'john_doe'
  },
  {
    id: '2',
    shortCode: 'xyz789',
    originalUrl: 'https://another-example.com/page',
    clicks: 456,
    uniqueClicks: 234,
    createdAt: '2024-01-18',
    isActive: true,
    isPopular: false,
    user: 'jane_smith'
  }
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Dashboard refreshed');
    }, 500);
  };

  const handleExport = () => {
    toast.info('Export feature coming soon');
  };

  const handleViewUser = (userId: string) => {
    navigate(`/admin/users/${userId}`);
  };

  const handleViewUrl = (urlId: string) => {
    navigate(`/admin/urls/${urlId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Welcome to the administration panel. Manage users, URLs, and system analytics.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Admin</span>
            </div>
            <Button variant="outline" onClick={handleRefresh}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <div className="p-2 rounded-lg bg-blue-500/10">
              <Users className="w-4 h-4 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalUsers.toLocaleString()}</div>
            <div className="flex items-center text-xs mt-1">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
              <span className="text-green-500">+12% from last month</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Registered users in the system</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total URLs</CardTitle>
            <div className="p-2 rounded-lg bg-green-500/10">
              <LinkIcon className="w-4 h-4 text-green-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalUrls.toLocaleString()}</div>
            <div className="flex items-center text-xs mt-1">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
              <span className="text-green-500">+24% from last month</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Shortened URLs created</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clicks</CardTitle>
            <div className="p-2 rounded-lg bg-purple-500/10">
              <Globe className="w-4 h-4 text-purple-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalClicks.toLocaleString()}</div>
            <div className="flex items-center text-xs mt-1">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
              <span className="text-green-500">+18% from last month</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Clicks across all URLs</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <div className="p-2 rounded-lg bg-orange-500/10">
              <Activity className="w-4 h-4 text-orange-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.activeUsers}</div>
            <div className="flex items-center text-xs mt-1">
              <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
              <span className="text-green-500">+8% from last month</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Users active in last 30 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="urls">URLs</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Recent Users */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Users</CardTitle>
              <CardDescription>
                Users who joined recently
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="font-medium">
                          {user.username.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium">{user.username}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                        {user.role}
                      </Badge>
                      <div className="text-sm text-muted-foreground">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </div>
                      <Button size="sm" variant="ghost" onClick={() => handleViewUser(user.id)}>
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent URLs */}
          <Card>
            <CardHeader>
              <CardTitle>Recent URLs</CardTitle>
              <CardDescription>
                Recently created shortened URLs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockUrls.map((url) => (
                  <div key={url.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <LinkIcon className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{url.shortCode}</div>
                        <div className="text-sm text-muted-foreground truncate">
                          {url.originalUrl}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-sm">
                        <span className="font-medium">{url.clicks}</span> clicks
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(url.createdAt).toLocaleDateString()}
                      </div>
                      <Button size="sm" variant="ghost" onClick={() => handleViewUrl(url.id)}>
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>
                    View and manage all users in the system
                  </CardDescription>
                </div>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search users..."
                      className="pl-9 w-64"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button onClick={handleExport}>
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="text-left p-4 font-medium">User</th>
                        <th className="text-left p-4 font-medium">Role</th>
                        <th className="text-left p-4 font-medium">Status</th>
                        <th className="text-left p-4 font-medium">URLs</th>
                        <th className="text-left p-4 font-medium">Clicks</th>
                        <th className="text-left p-4 font-medium">Joined</th>
                        <th className="text-left p-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {mockUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="font-medium">
                                  {user.username.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              <div>
                                <div className="font-medium">{user.username}</div>
                                <div className="text-sm text-muted-foreground">{user.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                              {user.role}
                            </Badge>
                          </td>
                          <td className="p-4">
                            {user.isActive ? (
                              <div className="flex items-center gap-2 text-green-600">
                                <UserCheck className="w-4 h-4" />
                                <span>Active</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 text-red-600">
                                <UserX className="w-4 h-4" />
                                <span>Inactive</span>
                              </div>
                            )}
                          </td>
                          <td className="p-4 font-medium">
                            {user.urlCount}
                          </td>
                          <td className="p-4 font-medium">
                            {user.totalClicks.toLocaleString()}
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">
                            {new Date(user.createdAt).toLocaleDateString()}
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="outline" onClick={() => handleViewUser(user.id)}>
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline" className="text-red-600">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* URLs Tab */}
        <TabsContent value="urls">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>URL Management</CardTitle>
                  <CardDescription>
                    View and manage all shortened URLs
                  </CardDescription>
                </div>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search URLs..."
                      className="pl-9 w-64"
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="text-left p-4 font-medium">Short Code</th>
                        <th className="text-left p-4 font-medium">Original URL</th>
                        <th className="text-left p-4 font-medium">Clicks</th>
                        <th className="text-left p-4 font-medium">Unique</th>
                        <th className="text-left p-4 font-medium">User</th>
                        <th className="text-left p-4 font-medium">Created</th>
                        <th className="text-left p-4 font-medium">Status</th>
                        <th className="text-left p-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {mockUrls.map((url) => (
                        <tr key={url.id} className="hover:bg-muted/30 transition-colors">
                          <td className="p-4 font-mono font-medium">
                            {url.shortCode}
                          </td>
                          <td className="p-4">
                            <div className="max-w-xs truncate" title={url.originalUrl}>
                              {url.originalUrl}
                            </div>
                          </td>
                          <td className="p-4 font-medium">
                            {url.clicks.toLocaleString()}
                          </td>
                          <td className="p-4 text-muted-foreground">
                            {url.uniqueClicks.toLocaleString()}
                          </td>
                          <td className="p-4">
                            <span className="font-medium">{url.user}</span>
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">
                            {new Date(url.createdAt).toLocaleDateString()}
                          </td>
                          <td className="p-4">
                            <div className="flex gap-2">
                              {url.isActive && (
                                <Badge variant="default">Active</Badge>
                              )}
                              {url.isPopular && (
                                <Badge variant="secondary">Popular</Badge>
                              )}
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="outline" onClick={() => handleViewUrl(url.id)}>
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline" className="text-red-600">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>System Analytics</CardTitle>
              <CardDescription>
                Detailed analytics and performance metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium">Analytics Dashboard</h3>
                <p className="text-muted-foreground mt-1">
                  Detailed charts and graphs will appear here
                </p>
                <Button className="mt-4">
                  View Detailed Reports
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button variant="outline" className="h-auto p-6 justify-start" onClick={() => navigate('/admin/users')}>
          <div className="text-left">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5" />
              <span className="font-medium">Manage Users</span>
            </div>
            <p className="text-sm text-muted-foreground">
              View, edit, and manage all user accounts
            </p>
          </div>
        </Button>
        
        <Button variant="outline" className="h-auto p-6 justify-start" onClick={() => navigate('/admin/urls')}>
          <div className="text-left">
            <div className="flex items-center gap-2 mb-2">
              <LinkIcon className="w-5 h-5" />
              <span className="font-medium">Manage URLs</span>
            </div>
            <p className="text-sm text-muted-foreground">
              View and manage all shortened URLs
            </p>
          </div>
        </Button>
        
        <Button variant="outline" className="h-auto p-6 justify-start" onClick={() => navigate('/admin/analytics')}>
          <div className="text-left">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-5 h-5" />
              <span className="font-medium">View Analytics</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Detailed system analytics and reports
            </p>
          </div>
        </Button>
      </div>
    </div>
  );
}