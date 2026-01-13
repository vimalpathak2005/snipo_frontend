import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, Bell, Palette, Globe, CreditCard, Shield } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

const settingsSections = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'domains', label: 'Custom Domains', icon: Globe },
  { id: 'billing', label: 'Billing', icon: CreditCard },
];

export default function Settings() {
  const [activeSection, setActiveSection] = useState('profile');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(true);
  const [linkAlerts, setLinkAlerts] = useState(false);

  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your account settings and preferences
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <nav className="lg:w-64 space-y-1">
            {settingsSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === section.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <section.icon className="w-4 h-4" />
                {section.label}
              </button>
            ))}
          </nav>

          {/* Content */}
          <div className="flex-1">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-xl border bg-card p-6"
            >
              {activeSection === 'profile' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold">Profile Settings</h2>
                    <p className="text-sm text-muted-foreground">
                      Update your personal information
                    </p>
                  </div>
                  <Separator />
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" defaultValue="John Doe" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" defaultValue="john@example.com" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="company">Company</Label>
                      <Input id="company" placeholder="Your company name" />
                    </div>
                  </div>
                  <Button onClick={handleSave}>Save Changes</Button>
                </div>
              )}

              {activeSection === 'security' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold">Security Settings</h2>
                    <p className="text-sm text-muted-foreground">
                      Manage your password and security options
                    </p>
                  </div>
                  <Separator />
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="current-password">Current Password</Label>
                      <Input id="current-password" type="password" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="new-password">New Password</Label>
                      <Input id="new-password" type="password" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="confirm-password">Confirm New Password</Label>
                      <Input id="confirm-password" type="password" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Two-Factor Authentication</p>
                        <p className="text-sm text-muted-foreground">
                          Add an extra layer of security
                        </p>
                      </div>
                    </div>
                    <Switch />
                  </div>
                  <Button onClick={handleSave}>Update Password</Button>
                </div>
              )}

              {activeSection === 'notifications' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold">Notification Preferences</h2>
                    <p className="text-sm text-muted-foreground">
                      Choose what notifications you receive
                    </p>
                  </div>
                  <Separator />
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border">
                      <div>
                        <p className="font-medium">Email Notifications</p>
                        <p className="text-sm text-muted-foreground">
                          Receive important updates via email
                        </p>
                      </div>
                      <Switch
                        checked={emailNotifications}
                        onCheckedChange={setEmailNotifications}
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border">
                      <div>
                        <p className="font-medium">Weekly Performance Report</p>
                        <p className="text-sm text-muted-foreground">
                          Get a summary of your link performance
                        </p>
                      </div>
                      <Switch
                        checked={weeklyReport}
                        onCheckedChange={setWeeklyReport}
                      />
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border">
                      <div>
                        <p className="font-medium">Link Activity Alerts</p>
                        <p className="text-sm text-muted-foreground">
                          Get notified when links hit click milestones
                        </p>
                      </div>
                      <Switch
                        checked={linkAlerts}
                        onCheckedChange={setLinkAlerts}
                      />
                    </div>
                  </div>
                  <Button onClick={handleSave}>Save Preferences</Button>
                </div>
              )}

              {activeSection === 'appearance' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold">Appearance</h2>
                    <p className="text-sm text-muted-foreground">
                      Customize how SnipLink looks
                    </p>
                  </div>
                  <Separator />
                  <div className="p-8 text-center text-muted-foreground">
                    Theme customization coming soon...
                  </div>
                </div>
              )}

              {activeSection === 'domains' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold">Custom Domains</h2>
                    <p className="text-sm text-muted-foreground">
                      Use your own branded domain for short links
                    </p>
                  </div>
                  <Separator />
                  <div className="p-8 text-center">
                    <Globe className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="font-medium mb-2">Upgrade to Pro</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Custom domains are available on Pro and Enterprise plans
                    </p>
                    <Button>Upgrade Now</Button>
                  </div>
                </div>
              )}

              {activeSection === 'billing' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold">Billing & Plans</h2>
                    <p className="text-sm text-muted-foreground">
                      Manage your subscription and billing
                    </p>
                  </div>
                  <Separator />
                  <div className="p-4 rounded-lg border bg-muted/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">Free Plan</p>
                        <p className="text-sm text-muted-foreground">
                          You're currently on the free plan
                        </p>
                      </div>
                      <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
                        Current
                      </span>
                    </div>
                  </div>
                  <Button className="w-full" size="lg">
                    Upgrade to Pro - $19/month
                  </Button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
