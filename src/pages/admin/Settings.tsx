import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { 
  Save, 
  RefreshCw,
  Shield,
  Database,
  Bell,
  Mail,
  Globe,
  Users,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'sonner';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    // General Settings
    siteName: 'Snipzo',
    siteDescription: 'Professional URL Shortener',
    siteUrl: 'https://snipzo.com',
    adminEmail: 'admin@snipzo.com',
    supportEmail: 'support@snipzo.com',
    
    // Security Settings
    requireEmailVerification: true,
    requireStrongPasswords: true,
    enableRateLimiting: true,
    maxLoginAttempts: 5,
    sessionTimeout: 24,
    
    // Cache Settings
    enableCaching: true,
    cacheDuration: 300,
    cacheUsers: true,
    cacheURLs: true,
    
    // Notification Settings
    sendWelcomeEmail: true,
    sendVerificationEmail: true,
    sendPasswordResetEmail: true,
    notifyNewUser: true,
    notifyNewURL: false,
    
    // Analytics Settings
    trackAnalytics: true,
    anonymizeIP: true,
    retentionPeriod: 90,
    
    // URL Settings
    defaultURLLength: 6,
    maxURLLength: 10,
    customAliasMinLength: 3,
    customAliasMaxLength: 20,
    allowCustomAliases: true,
    
    // Maintenance Settings
    maintenanceMode: false,
    maintenanceMessage: 'System is under maintenance. We will be back soon!',
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      // Reset to default values
      setSettings({
        siteName: 'Snipzo',
        siteDescription: 'Professional URL Shortener',
        siteUrl: 'https://snipzo.com',
        adminEmail: 'admin@snipzo.com',
        supportEmail: 'support@snipzo.com',
        requireEmailVerification: true,
        requireStrongPasswords: true,
        enableRateLimiting: true,
        maxLoginAttempts: 5,
        sessionTimeout: 24,
        enableCaching: true,
        cacheDuration: 300,
        cacheUsers: true,
        cacheURLs: true,
        sendWelcomeEmail: true,
        sendVerificationEmail: true,
        sendPasswordResetEmail: true,
        notifyNewUser: true,
        notifyNewURL: false,
        trackAnalytics: true,
        anonymizeIP: true,
        retentionPeriod: 90,
        defaultURLLength: 6,
        maxURLLength: 10,
        customAliasMinLength: 3,
        customAliasMaxLength: 20,
        allowCustomAliases: true,
        maintenanceMode: false,
        maintenanceMessage: 'System is under maintenance. We will be back soon!',
      });
      toast.success('Settings reset to defaults');
    }
  };

  const handleChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
          <p className="text-muted-foreground">
            Configure platform settings and preferences
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleReset}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              General Settings
            </CardTitle>
            <CardDescription>
              Basic platform configuration
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="siteName">Site Name</Label>
                <Input
                  id="siteName"
                  value={settings.siteName}
                  onChange={(e) => handleChange('siteName', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="siteUrl">Site URL</Label>
                <Input
                  id="siteUrl"
                  value={settings.siteUrl}
                  onChange={(e) => handleChange('siteUrl', e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="siteDescription">Site Description</Label>
              <Input
                id="siteDescription"
                value={settings.siteDescription}
                onChange={(e) => handleChange('siteDescription', e.target.value)}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="adminEmail">Admin Email</Label>
                <Input
                  id="adminEmail"
                  type="email"
                  value={settings.adminEmail}
                  onChange={(e) => handleChange('adminEmail', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="supportEmail">Support Email</Label>
                <Input
                  id="supportEmail"
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => handleChange('supportEmail', e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Security Settings
            </CardTitle>
            <CardDescription>
              Platform security and authentication
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Require Email Verification</Label>
                  <p className="text-sm text-muted-foreground">
                    Users must verify their email before using the platform
                  </p>
                </div>
                <Switch
                  checked={settings.requireEmailVerification}
                  onCheckedChange={(checked) => handleChange('requireEmailVerification', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Require Strong Passwords</Label>
                  <p className="text-sm text-muted-foreground">
                    Enforce password complexity requirements
                  </p>
                </div>
                <Switch
                  checked={settings.requireStrongPasswords}
                  onCheckedChange={(checked) => handleChange('requireStrongPasswords', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enable Rate Limiting</Label>
                  <p className="text-sm text-muted-foreground">
                    Limit API requests to prevent abuse
                  </p>
                </div>
                <Switch
                  checked={settings.enableRateLimiting}
                  onCheckedChange={(checked) => handleChange('enableRateLimiting', checked)}
                />
              </div>
              
              <Separator />
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                  <Input
                    id="maxLoginAttempts"
                    type="number"
                    min="1"
                    max="10"
                    value={settings.maxLoginAttempts}
                    onChange={(e) => handleChange('maxLoginAttempts', parseInt(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Session Timeout (hours)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    min="1"
                    max="720"
                    value={settings.sessionTimeout}
                    onChange={(e) => handleChange('sessionTimeout', parseInt(e.target.value))}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cache Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Cache Settings
            </CardTitle>
            <CardDescription>
              Performance and caching configuration
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable Caching</Label>
                <p className="text-sm text-muted-foreground">
                  Cache frequently accessed data for better performance
                </p>
              </div>
              <Switch
                checked={settings.enableCaching}
                onCheckedChange={(checked) => handleChange('enableCaching', checked)}
              />
            </div>
            
            {settings.enableCaching && (
              <>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cacheDuration">Cache Duration (seconds)</Label>
                    <Input
                      id="cacheDuration"
                      type="number"
                      min="10"
                      max="3600"
                      value={settings.cacheDuration}
                      onChange={(e) => handleChange('cacheDuration', parseInt(e.target.value))}
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Label>Cache Targets</Label>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="cacheUsers"
                        checked={settings.cacheUsers}
                        onCheckedChange={(checked) => handleChange('cacheUsers', checked)}
                      />
                      <Label htmlFor="cacheUsers">Cache User Data</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="cacheURLs"
                        checked={settings.cacheURLs}
                        onCheckedChange={(checked) => handleChange('cacheURLs', checked)}
                      />
                      <Label htmlFor="cacheURLs">Cache URL Data</Label>
                    </div>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Maintenance Mode */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Maintenance Mode
            </CardTitle>
            <CardDescription>
              Take the platform offline for maintenance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable Maintenance Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Show maintenance message to all users
                </p>
              </div>
              <Switch
                checked={settings.maintenanceMode}
                onCheckedChange={(checked) => handleChange('maintenanceMode', checked)}
              />
            </div>
            
            {settings.maintenanceMode && (
              <div className="space-y-2">
                <Label htmlFor="maintenanceMessage">Maintenance Message</Label>
                <Textarea
                  id="maintenanceMessage"
                  value={settings.maintenanceMessage}
                  onChange={(e) => handleChange('maintenanceMessage', e.target.value)}
                  rows={3}
                  placeholder="Explain why the platform is down and when it will be back..."
                />
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}