// src/components/DashboardLayout.jsx - FIXED VERSION
import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { 
  Link2, BarChart3, Settings, LogOut, Menu, X, 
  QrCode, Home, Zap, HelpCircle, FileText, 
  Plus, ChevronLeft, ChevronRight, Layout,
  User, Moon, Sun,
  TrendingUp, Globe, Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';
import { authAPI, userAPI } from '@/lib/api';

const navItems = [
  { 
    section: 'Main',
    items: [
      { icon: Home, label: 'Dashboard', path: '/dashboard', end: true },
      { icon: Link2, label: 'My Links', path: '/dashboard/links' },
      { icon: Layout, label: 'My Pages', path: '/dashboard/pages' },
      { icon: QrCode, label: 'QR Codes', path: '/dashboard/qr-codes' },
    ]
  },
  { 
    section: 'Analytics',
    items: [
      { icon: BarChart3, label: 'Overview', path: '/dashboard/analytics' },
    ]
  },
  { 
    section: 'Settings',
    items: [
      { icon: User, label: 'Profile', path: '/dashboard/settings' },
      { icon: FileText, label: 'Documentation', path: '/dashboard/docs' },
    ]
  },
];

export function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userData, setUserData] = useState({
    name: 'User',
    email: '',
    profilePhoto: null,
    avatar: null,
    tier: 'Free'
  });

  // Fetch user profile on mount
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        const result = await userAPI.getProfile();
        if (result.success && result.data?.user) {
          const user = result.data.user;
          const normalizedUser = {
            name: user.name || user.username || 'User',
            username: user.username,
            email: user.email || '',
            profilePhoto: user.profilePhoto || null,
            avatar: user.profilePhoto || null,
            tier: user.tier || 'Free',
            plan: user.plan || 'Free',
            isVerified: user.isVerified,
          };
          setUserData(normalizedUser);
          
          localStorage.setItem('user', JSON.stringify({
            ...JSON.parse(localStorage.getItem('user') || '{}'),
            ...normalizedUser
          }));
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
      }
    };

    fetchUserProfile();
  }, []);

  // Load from localStorage as fallback
  useEffect(() => {
    const loadFromStorage = () => {
      try {
        const stored = localStorage.getItem('user');
        if (stored) {
          const parsed = JSON.parse(stored);
          setUserData(prev => ({
            ...prev,
            name: parsed.name || parsed.username || prev.name,
            email: parsed.email || prev.email,
            profilePhoto: parsed.profilePhoto || parsed.avatar || prev.profilePhoto,
            avatar: parsed.avatar || parsed.profilePhoto || prev.avatar,
            tier: parsed.tier || parsed.plan || 'Free'
          }));
        }
      } catch (error) {
        console.error('Error loading from localStorage:', error);
      }
    };

    loadFromStorage();
  }, []);

  // Listen for user updates
  useEffect(() => {
    const handleUserUpdate = (e) => {
      if (e.detail) {
        setUserData(prev => ({
          ...prev,
          profilePhoto: e.detail.profilePhoto || e.detail.avatar || prev.profilePhoto,
          avatar: e.detail.avatar || e.detail.profilePhoto || prev.avatar,
          ...e.detail
        }));
      }
    };

    window.addEventListener('user:update', handleUserUpdate);
    return () => window.removeEventListener('user:update', handleUserUpdate);
  }, []);

  // Handle responsive sidebar - FIXED
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarCollapsed(false);
        setIsMobileMenuOpen(false);
      } else {
        // Only apply saved preference on desktop
        const saved = localStorage.getItem('sidebarCollapsed');
        setIsSidebarCollapsed(saved === 'true');
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Handle theme
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setIsDarkMode(isDark);
  }, []);

  const toggleTheme = () => {
    const newTheme = isDarkMode ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark');
    setIsDarkMode(!isDarkMode);
    localStorage.setItem('theme', newTheme);
  };

  const toggleSidebar = useCallback(() => {
    setIsSidebarCollapsed(prev => {
      const newState = !prev;
      localStorage.setItem('sidebarCollapsed', newState.toString());
      return newState;
    });
  }, []);

  const handleLogout = useCallback(() => {
    authAPI.logout();
    toast.success('Logged out successfully');
    navigate('/login');
  }, [navigate]);

  const isRouteActive = (item) => {
    if (item.end) {
      return location.pathname === item.path;
    }
    return location.pathname.startsWith(item.path);
  };

  const userName = userData.name || userData.username || 'User';
  const userEmail = userData.email || 'user@example.com';
  const userTier = userData.tier || userData.plan || 'Free';
  const profilePhotoUrl = userData.profilePhoto || userData.avatar;

  const getUserInitials = useCallback(() => {
    if (!userName || userName === 'User') return 'U';
    return userName
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }, [userName]);

  // Sidebar width classes
  const sidebarWidth = isSidebarCollapsed ? 'w-20' : 'w-64';

  return (
    <TooltipProvider delayDuration={100}>
      <div className="flex h-screen overflow-hidden bg-background">
        {/* Desktop Sidebar */}
        <aside
          className={cn(
            "hidden lg:flex flex-col h-full bg-card border-r border-border transition-all duration-300 ease-in-out",
            sidebarWidth
          )}
        >
          {/* Logo Section */}
          <div className={cn(
            "flex items-center h-16 px-4 border-b border-border flex-shrink-0",
            isSidebarCollapsed ? "justify-center" : "justify-between"
          )}>
            <Link to="/dashboard" className="flex items-center gap-3 group">
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-70 group-hover:opacity-100 transition-opacity" />
                <div className="relative w-9 h-9 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center shadow-lg">
                  <Zap className="w-4 h-4 text-white" />
                </div>
              </div>
              {!isSidebarCollapsed && (
                <div className="flex flex-col">
                  <span className="text-lg font-bold">Snipzo</span>
                  <span className="text-xs text-muted-foreground">Dashboard</span>
                </div>
              )}
            </Link>
            
            {!isSidebarCollapsed && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted flex-shrink-0"
                    onClick={toggleSidebar}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">Collapse sidebar</TooltipContent>
              </Tooltip>
            )}
          </div>

          {/* Scrollable Navigation */}
          <ScrollArea className="flex-1">
            <div className="px-3 py-4">
              {/* User Profile - Simplified */}
              <div className={cn(
                "mb-6 p-3 rounded-lg bg-muted/50",
                isSidebarCollapsed ? "flex justify-center" : ""
              )}>
                {isSidebarCollapsed ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Avatar className="h-10 w-10 border-2 border-primary/20 cursor-pointer">
                        {profilePhotoUrl ? (
                          <AvatarImage src={profilePhotoUrl} alt={userName} className="object-cover" />
                        ) : null}
                        <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-sm font-semibold">
                          {getUserInitials()}
                        </AvatarFallback>
                      </Avatar>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="p-3">
                      <div>
                        <p className="font-medium">{userName}</p>
                        <p className="text-xs text-muted-foreground">{userEmail}</p>
                        <Badge variant="secondary" className="mt-1 capitalize">{userTier}</Badge>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-primary/20 flex-shrink-0">
                      {profilePhotoUrl ? (
                        <AvatarImage src={profilePhotoUrl} alt={userName} className="object-cover" />
                      ) : null}
                      <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-sm font-semibold">
                        {getUserInitials()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm truncate">{userName}</p>
                        <Badge variant="secondary" className="ml-2 h-5 text-xs capitalize flex-shrink-0">
                          {userTier}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Create Buttons */}
              <div className="space-y-2 mb-6">
                <Button 
                  className={cn(
                    "bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-all rounded-lg shadow-lg",
                    isSidebarCollapsed ? "w-10 h-10 p-0 mx-auto" : "w-full h-10"
                  )}
                  asChild
                >
                  <Link to="/dashboard/create">
                    <Plus className={cn("h-4 w-4", !isSidebarCollapsed && "mr-2")} />
                    {!isSidebarCollapsed && 'Create Link'}
                  </Link>
                </Button>
              </div>

              {/* Navigation */}
              <div className="space-y-6">
                {navItems.map((section) => (
                  <div key={section.section}>
                    {!isSidebarCollapsed && (
                      <div className="px-3 mb-2">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          {section.section}
                        </p>
                      </div>
                    )}
                    <div className="space-y-1">
                      {section.items.map((item) => {
                        const isActive = isRouteActive(item);
                        return (
                          <Tooltip key={item.path} delayDuration={0}>
                            <TooltipTrigger asChild>
                              <Link
                                to={item.path}
                                className={cn(
                                  'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative',
                                  'hover:bg-accent',
                                  isActive 
                                    ? 'bg-primary/10 text-primary' 
                                    : 'text-muted-foreground hover:text-foreground',
                                  isSidebarCollapsed && 'justify-center'
                                )}
                              >
                                <div className={cn(
                                  "flex items-center justify-center w-8 h-8 rounded-lg transition-colors flex-shrink-0",
                                  isActive 
                                    ? "bg-primary text-primary-foreground" 
                                    : "text-muted-foreground group-hover:text-primary"
                                )}>
                                  <item.icon className="w-4 h-4" />
                                </div>
                                {!isSidebarCollapsed && (
                                  <span className="text-sm font-medium flex-1">{item.label}</span>
                                )}
                                {isActive && !isSidebarCollapsed && (
                                  <div className="w-1 h-6 bg-primary rounded-full absolute right-0" />
                                )}
                              </Link>
                            </TooltipTrigger>
                            {isSidebarCollapsed && (
                              <TooltipContent side="right">{item.label}</TooltipContent>
                            )}
                          </Tooltip>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollArea>

          {/* Bottom Section */}
          <div className="border-t border-border p-3 flex-shrink-0">
            <div className={cn(
              "space-y-2",
              isSidebarCollapsed ? "flex flex-col items-center" : ""
            )}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size={isSidebarCollapsed ? "icon" : "default"}
                    className={cn(
                      "w-full text-muted-foreground hover:text-foreground hover:bg-muted",
                      isSidebarCollapsed ? "h-10 w-10" : "justify-start"
                    )}
                    onClick={toggleTheme}
                  >
                    {isDarkMode ? (
                      <Sun className="w-4 h-4" />
                    ) : (
                      <Moon className="w-4 h-4" />
                    )}
                    {!isSidebarCollapsed && (
                      <span className="ml-2 text-sm">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size={isSidebarCollapsed ? "icon" : "default"}
                    className={cn(
                      "w-full text-red-500 hover:text-red-600 hover:bg-red-500/10",
                      isSidebarCollapsed ? "h-10 w-10" : "justify-start"
                    )}
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4" />
                    {!isSidebarCollapsed && <span className="ml-2 text-sm">Logout</span>}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">Logout</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </aside>

        {/* Mobile Header - Fixed */}
        <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
          <div className="flex items-center justify-between px-4 h-16">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <Link to="/dashboard" className="flex items-center gap-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-r from-primary to-accent">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span className="text-base font-bold">Snipzo</span>
              </Link>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Profile Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0">
                    <Avatar className="h-10 w-10 border-2 border-primary/20">
                      {profilePhotoUrl ? (
                        <AvatarImage src={profilePhotoUrl} alt={userName} className="object-cover" />
                      ) : null}
                      <AvatarFallback className="bg-gradient-to-r from-primary to-accent text-white">
                        {getUserInitials()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{userName}</p>
                      <p className="text-xs leading-none text-muted-foreground">{userEmail}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate('/dashboard/settings')}>
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={toggleTheme}>
                    {isDarkMode ? (
                      <Sun className="w-4 h-4 mr-2" />
                    ) : (
                      <Moon className="w-4 h-4 mr-2" />
                    )}
                    {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {/* Mobile Menu Sheet - FIXED: Now scrollable */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetContent side="left" className="w-72 p-0">
            <SheetHeader className="p-4 border-b">
              <SheetTitle className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span>Snipzo</span>
              </SheetTitle>
            </SheetHeader>
            
            {/* FIXED: Scrollable content */}
            <ScrollArea className="h-[calc(100vh-5rem)]">
              <div className="p-4">
                {/* User Profile */}
                <div className="mb-6 p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-primary/20">
                      {profilePhotoUrl ? (
                        <AvatarImage src={profilePhotoUrl} alt={userName} className="object-cover" />
                      ) : null}
                      <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-sm font-semibold">
                        {getUserInitials()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{userName}</p>
                      <p className="text-xs text-muted-foreground">{userEmail}</p>
                      <Badge variant="secondary" className="mt-1 text-xs capitalize">{userTier}</Badge>
                    </div>
                  </div>
                </div>

                {/* Create Button */}
                <Button 
                  className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg mb-6"
                  asChild
                >
                  <Link to="/dashboard/create">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Link
                  </Link>
                </Button>

                {/* Navigation */}
                <div className="space-y-4">
                  {navItems.map((section) => (
                    <div key={section.section}>
                      <div className="px-3 mb-2">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          {section.section}
                        </p>
                      </div>
                      <div className="space-y-1">
                        {section.items.map((item) => {
                          const isActive = isRouteActive(item);
                          return (
                            <Link
                              key={item.path}
                              to={item.path}
                              className={cn(
                                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all',
                                'hover:bg-accent',
                                isActive && 'bg-primary/10 text-primary'
                              )}
                            >
                              <div className={cn(
                                "flex items-center justify-center w-8 h-8 rounded-lg",
                                isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                              )}>
                                <item.icon className="w-4 h-4" />
                              </div>
                              <span className="text-sm font-medium">{item.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Theme Toggle */}
                <div className="mt-6 pt-4 border-t">
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={toggleTheme}
                  >
                    {isDarkMode ? (
                      <Sun className="w-4 h-4 mr-2" />
                    ) : (
                      <Moon className="w-4 h-4 mr-2" />
                    )}
                    {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                  </Button>
                </div>
              </div>
            </ScrollArea>
          </SheetContent>
        </Sheet>

        {/* Main Content Area - FIXED: Added padding-top for mobile header */}
        <main className="flex-1 flex flex-col h-full overflow-hidden">
          {/* Desktop Header */}
          <header className="hidden lg:flex h-16 items-center justify-between px-6 border-b border-border bg-card/50">
            <div className="flex items-center flex-1">
              {/* Empty for now */}
            </div>

            <div className="flex items-center gap-3">
              {/* Profile Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 rounded-full p-0">
                    <Avatar className="h-9 w-9 border-2 border-primary/20">
                      {profilePhotoUrl ? (
                        <AvatarImage src={profilePhotoUrl} alt={userName} className="object-cover" />
                      ) : null}
                      <AvatarFallback className="bg-gradient-to-r from-primary to-accent text-white text-sm">
                        {getUserInitials()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{userName}</p>
                      <p className="text-xs leading-none text-muted-foreground">{userEmail}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate('/dashboard/settings')}>
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={toggleTheme}>
                    {isDarkMode ? (
                      <Sun className="w-4 h-4 mr-2" />
                    ) : (
                      <Moon className="w-4 h-4 mr-2" />
                    )}
                    {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Page Content - FIXED: Added padding-top for mobile */}
          <ScrollArea className="flex-1">
            <div className="pt-16 lg:pt-0 p-4 sm:p-10 lg:p-8">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                <Outlet />
              </motion.div>
            </div>
          </ScrollArea>
        </main>
      </div>
    </TooltipProvider>
  );
}