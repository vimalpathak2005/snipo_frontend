// src/components/Settings.jsx - UPDATED with profile fetch
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { 
  User, Mail, Shield, Bell, Key, Download, Trash2,
  RefreshCw, CheckCircle, AlertTriangle, LogOut,
  Calendar, Clock, Settings as SettingsIcon, Database
} from 'lucide-react';
import { motion } from 'framer-motion';
import ProfilePhotoUpload from '@/components/ui/ProfilePhotoUpload';
import { getUserData, userAPI } from '@/lib/api';

const Settings = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  // Profile settings
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    profilePhoto: null
  });

  // ============= FETCH FRESH PROFILE FROM BACKEND =============
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setLoading(false);
          return;
        }

        console.log('🔄 Settings: Fetching user profile from API...');
        const result = await userAPI.getProfile();
        console.log('📥 Settings: Profile API response:', result);

        if (result.success && result.data?.user) {
          const apiUser = result.data.user;
          
          // Normalize user data
          const normalizedUser = {
            ...apiUser,
            name: apiUser.name || apiUser.username || 'User',
            username: apiUser.username,
            email: apiUser.email || '',
            profilePhoto: apiUser.profilePhoto || null,
            avatar: apiUser.profilePhoto || null,
            plan: apiUser.plan || 'Free',
            tier: apiUser.tier || apiUser.plan || 'Free',
            isVerified: apiUser.isVerified || false,
            createdAt: apiUser.createdAt,
            lastLogin: apiUser.lastLogin
          };

          setUser(normalizedUser);
          setProfileForm({
            name: normalizedUser.name,
            email: normalizedUser.email,
            profilePhoto: normalizedUser.profilePhoto
          });

          // Update localStorage
          const currentUser = getUserData();
          localStorage.setItem('user', JSON.stringify({
            ...currentUser,
            ...normalizedUser
          }));

          console.log('✅ Settings: User profile loaded:', normalizedUser);
        } else {
          // Fallback to localStorage
          loadUserData();
        }
      } catch (error) {
        console.error('❌ Settings: Error fetching profile:', error);
        // Fallback to localStorage
        loadUserData();
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  // ============= LOAD FROM LOCALSTORAGE AS FALLBACK =============
  const loadUserData = () => {
    try {
      const userData = getUserData();
      console.log('📊 Settings: Loaded from localStorage:', userData);
      if (userData) {
        setUser(userData);
        setProfileForm({
          name: userData.name || userData.username || 'User',
          email: userData.email || '',
          profilePhoto: userData.profilePhoto || userData.avatar || null
        });
      }
    } catch (error) {
      console.error('Error loading user data:', error);
      toast.error('Failed to load user data');
    }
  };

  // ============= LISTEN FOR USER UPDATES =============
  useEffect(() => {
    const handleUserUpdate = (e) => {
      console.log('📡 Settings: User update event received:', e.detail);
      if (e.detail) {
        setUser(prev => ({ 
          ...prev, 
          profilePhoto: e.detail.profilePhoto || e.detail.avatar || prev?.profilePhoto,
          avatar: e.detail.avatar || e.detail.profilePhoto || prev?.avatar
        }));
        setProfileForm(prev => ({ 
          ...prev, 
          profilePhoto: e.detail.profilePhoto || e.detail.avatar || prev.profilePhoto 
        }));
      }
    };

    window.addEventListener('user:update', handleUserUpdate);
    return () => window.removeEventListener('user:update', handleUserUpdate);
  }, []);

  const handleProfilePhotoChange = (photoUrl) => {
    console.log('🖼️ Settings: Profile photo changed to:', photoUrl);
    setUser(prev => ({ ...prev, profilePhoto: photoUrl, avatar: photoUrl }));
    setProfileForm(prev => ({ ...prev, profilePhoto: photoUrl }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const result = await userAPI.updateProfile({
        username: profileForm.name
      });
      
      if (result.success) {
        const updatedUser = { 
          ...user, 
          name: profileForm.name, 
          username: profileForm.name 
        };
        
        setUser(updatedUser);
        
        // Update localStorage
        const currentUser = getUserData();
        localStorage.setItem('user', JSON.stringify({
          ...currentUser,
          ...updatedUser
        }));
        
        // Dispatch update event
        window.dispatchEvent(new CustomEvent('user:update', {
          detail: { name: profileForm.name, username: profileForm.name }
        }));
        
        toast.success('Profile updated successfully');
      } else {
        throw new Error(result.error || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Update profile error:', error);
      toast.error(error.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const exportData = async () => {
    try {
      const userData = getUserData();
      
      // Get additional data from localStorage
      const preferences = localStorage.getItem('userPreferences');
      const token = localStorage.getItem('token');
      
      const exportData = {
        user: userData,
        preferences: preferences ? JSON.parse(preferences) : {},
        token: token ? '***' : null,
        exportDate: new Date().toISOString(),
        version: '1.0.0'
      };
      
      const dataStr = JSON.stringify(exportData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = window.URL.createObjectURL(dataBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `snipzo-data-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      toast.success('Data exported successfully');
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export data');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    toast.success('Logged out successfully');
    window.location.href = '/login';
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-32 w-full rounded-xl" />
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-96 rounded-xl" />
          <Skeleton className="h-96 rounded-xl lg:col-span-2" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-accent/5 p-6 lg:p-8 border border-border/50 backdrop-blur-sm"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-xl bg-gradient-to-r from-primary to-accent">
              <SettingsIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">
                Account{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Settings
                </span>
              </h1>
              <p className="text-muted-foreground mt-2 text-lg">
                Manage your account, preferences, and security settings
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Sidebar Profile with Profile Photo Upload */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1 space-y-6"
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <ProfilePhotoUpload
                  currentPhoto={user?.profilePhoto || user?.avatar}
                  userName={profileForm.name}
                  onPhotoChange={handleProfilePhotoChange}
                  size="xl"
                  editable={true}
                  showUploadHint={true}
                />
                
                <div>
                  <h2 className="text-xl font-semibold">{profileForm.name}</h2>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="flex items-center gap-1 bg-gradient-to-r from-primary/10 to-accent/10">
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    {user?.isVerified ? 'Verified' : 'Pending'}
                  </Badge>
                  <Badge className="bg-gradient-to-r from-primary to-accent">
                    {user?.plan || 'Free'} Plan
                  </Badge>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Member Since</span>
                  </div>
                  <span className="text-sm font-medium">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    }) : 'N/A'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Last Login</span>
                  </div>
                  <span className="text-sm font-medium">
                    {user?.lastLogin ? new Date(user.lastLogin).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    }) : 'Today'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start hover:bg-primary/5 hover:text-primary transition-colors" 
                onClick={exportData}
              >
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10 transition-colors"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="grid grid-cols-2 md:grid-cols-2 bg-card/50 backdrop-blur-sm border-border/50">
              <TabsTrigger value="profile" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent">
                <User className="w-4 h-4 mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-cyan-500">
                <Shield className="w-4 h-4 mr-2" />
                Security
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div>Profile Information</div>
                      <CardDescription>
                        Update your personal information and profile photo
                      </CardDescription>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProfileSubmit} className="space-y-6">
                    <div className="grid gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Display Name</Label>
                        <Input
                          id="name"
                          value={profileForm.name}
                          onChange={(e) => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Enter your display name"
                          className="bg-background/50 border-border/50 focus:ring-2 focus:ring-primary"
                        />
                        <p className="text-xs text-muted-foreground">
                          Your name will be displayed on your profile
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profileForm.email}
                          disabled
                          className="bg-muted/50 border-border/50 cursor-not-allowed"
                        />
                        <p className="text-xs text-muted-foreground">
                          Email cannot be changed. Contact support for assistance.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border/30">
                      <p className="text-sm text-muted-foreground">
                        Changes take effect immediately
                      </p>
                      <Button 
                        type="submit" 
                        disabled={saving || profileForm.name === (user?.name || user?.username)} 
                        className="bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all"
                      >
                        {saving ? (
                          <>
                            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            Save Changes
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>

              {/* Data Management Card */}
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-red-500/20 to-red-500/10">
                      <Database className="w-5 h-5 text-red-500" />
                    </div>
                    <div>
                      <div>Data Management</div>
                      <CardDescription>
                        Manage your account data and privacy
                      </CardDescription>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg border border-border/50 bg-gradient-to-r from-primary/5 to-accent/5 hover:border-primary/30 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Download className="w-5 h-5 text-muted-foreground" />
                          <div>
                            <h4 className="font-medium">Export Account Data</h4>
                            <p className="text-sm text-muted-foreground">
                              Download all your links, pages, and account information
                            </p>
                          </div>
                        </div>
                        <Button 
                          variant="outline" 
                          onClick={exportData}
                          className="hover:bg-primary hover:text-white transition-colors"
                        >
                          Export Data
                        </Button>
                      </div>
                    </div>

                    <div className="p-4 rounded-lg border border-destructive/50 bg-gradient-to-r from-destructive/5 to-red-500/5 hover:border-destructive/70 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Trash2 className="w-5 h-5 text-destructive" />
                          <div>
                            <h4 className="font-medium text-destructive">Delete Account</h4>
                            <p className="text-sm text-muted-foreground">
                              Permanently delete your account and all associated data
                            </p>
                          </div>
                        </div>
                        <Button 
                          variant="destructive"
                          className="bg-destructive hover:bg-destructive/90"
                          onClick={() => {
                            toast.error('Please contact support to delete your account');
                          }}
                        >
                          Delete Account
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="space-y-6">
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-500/10">
                      <Shield className="w-5 h-5 text-blue-500" />
                    </div>
                    <div>
                      <div>Security Settings</div>
                      <CardDescription>
                        Manage your password and security preferences
                      </CardDescription>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-center py-8">
                    Security settings coming soon...
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;