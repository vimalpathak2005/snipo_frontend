import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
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
import { 
  Search, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Shield,
  CheckCircle,
  XCircle,
  User,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';
import { toast } from 'sonner';
import { adminAPI } from '@/lib/api';
import { format } from 'date-fns';

export default function AdminUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    role: '',
    isActive: '',
    isVerified: ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0
  });

  const fetchUsers = async (page = 1) => {
    try {
      setLoading(true);
      const response = await adminAPI.getUsers({
        page,
        limit: pagination.limit,
        search,
        ...filters
      });
      
      console.log('Fetched users response:', response);
      
      if (response.success) {
        setUsers(response.data);
        setPagination(response.pagination || {
          page: page,
          limit: pagination.limit,
          total: response.data.length,
          totalPages: 1
        });
      } else {
        toast.error(response.message || 'Failed to fetch users');
      }
    } catch (error: any) {
      console.error('Fetch users error:', error);
      toast.error(error.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

const handleUpdateUser = async (userId: string, updates: any) => {
  try {
    console.log('🔄 Updating user:', userId, 'with:', updates);
    
    // Check if we have a valid userId
    if (!userId || userId === 'undefined') {
      toast.error('Invalid user ID');
      return;
    }
    
    // Get the auth token
    const token = localStorage.getItem('token');
    console.log('🔑 Auth token exists:', !!token);
    
    // Make the API call
    const response = await adminAPI.updateUser(userId, updates);
    
    console.log('📦 Update response:', response);
    
    if (response.success) {
      toast.success('User updated successfully');
      // Refresh the user list
      fetchUsers(pagination.page);
    } else {
      console.error('❌ API returned error:', response);
      toast.error(response.message || 'Failed to update user');
    }
  } catch (error: any) {
    console.error('🔥 Update user error:', error);
    
    // Check for specific error types
    if (error.message === 'Failed to fetch') {
      toast.error('Cannot connect to server. Please check your connection.');
    } else if (error.message === 'Session expired') {
      toast.error('Your session has expired. Please login again.');
    } else {
      toast.error(error.message || 'Failed to update user');
    }
  }
};

  const handleSearch = () => {
    fetchUsers(1);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-muted-foreground">
            Manage all users on the platform
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Role
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => {
                    setFilters({...filters, role: ''});
                    fetchUsers(1);
                  }}>
                    All Roles
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => {
                    setFilters({...filters, role: 'admin'});
                    fetchUsers(1);
                  }}>
                    Admin
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => {
                    setFilters({...filters, role: 'user'});
                    fetchUsers(1);
                  }}>
                    User
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Shield className="w-4 h-4 mr-2" />
                    Status
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => {
                    setFilters({...filters, isActive: ''});
                    fetchUsers(1);
                  }}>
                    All Status
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => {
                    setFilters({...filters, isActive: 'true'});
                    fetchUsers(1);
                  }}>
                    Active
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => {
                    setFilters({...filters, isActive: 'false'});
                    fetchUsers(1);
                  }}>
                    Inactive
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button 
                variant="outline" 
                size="sm"
                onClick={() => fetchUsers()}
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>Users ({pagination.total || users.length})</CardTitle>
          <CardDescription>
            Showing {users.length} of {pagination.total || users.length} users
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>URLs</TableHead>
                <TableHead>Clicks</TableHead>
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
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No users found
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <TableRow key={user._id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-medium">{user.username}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.role === 'admin' 
                          ? 'bg-purple-100 text-purple-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {user.role}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {user.isActive ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-green-600">Active</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-red-500" />
                            <span className="text-red-600">Inactive</span>
                          </>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{user.stats?.urlCount || 0}</span>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{user.stats?.totalClicks?.toLocaleString() || 0}</span>
                    </TableCell>
                    <TableCell>
                      {format(new Date(user.createdAt), 'MMM d, yyyy')}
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
                          <DropdownMenuItem onClick={() => window.location.href = `/admin/users/${user._id}`}>
                            <User className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          
                          {/* Role Management */}
                          <DropdownMenuItem onClick={() => handleUpdateUser(user._id, { 
                            role: user.role === 'admin' ? 'user' : 'admin' 
                          })}>
                            <Shield className="w-4 h-4 mr-2" />
                            {user.role === 'admin' ? 'Demote to User' : 'Promote to Admin'}
                          </DropdownMenuItem>
                          
                          {/* Activation/Deactivation */}
                          <DropdownMenuItem onClick={() => handleUpdateUser(user._id, { 
                            isActive: !user.isActive 
                          })}>
                            {user.isActive ? (
                              <>
                                <XCircle className="w-4 h-4 mr-2" />
                                Deactivate User
                              </>
                            ) : (
                              <>
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Activate User
                              </>
                            )}
                          </DropdownMenuItem>
                          
                          {/* REMOVED: Delete User button since we only do soft deletes */}
                          {/* <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            className="text-red-600"
                            onClick={() => handleDeleteUser(user._id)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete User
                          </DropdownMenuItem> */}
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
                  onClick={() => fetchUsers(pagination.page - 1)}
                  disabled={!pagination.hasPrevPage}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fetchUsers(pagination.page + 1)}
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