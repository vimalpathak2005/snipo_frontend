import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { 
  Link as LinkIcon, 
  Lock, 
  Calendar, 
  Tag as TagIcon, 
  ArrowRight, 
  Copy, 
  RefreshCw,
  Zap,
  Sparkles,
  Shield,
  QrCode,
  BarChart3,
  Plus,
  Globe
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { createShortUrl } from '@/lib/api';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const formSchema = z.object({
  originalUrl: z.string().min(1, 'URL is required'),
  customAlias: z.string()
    .optional()
    .refine((val) => !val || /^[a-zA-Z0-9_-]+$/.test(val), {
      message: 'Only letters, numbers, hyphens, and underscores allowed'
    }),
  title: z.string().optional(),
  tags: z.string().optional(),
  password: z.string().optional(),
  expiresInDays: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface UrlShortenerFormProps {
  variant?: 'default' | 'compact';
  onSuccess?: (link: any) => void;
  initialData?: Partial<FormData>;
  className?: string;
  navigate?: (to: string) => void; // Add navigate prop
}

export function UrlShortenerForm({ 
  variant = 'default', 
  onSuccess,
  initialData,
  className,
  navigate: navigateProp // Rename prop to avoid conflict
}: UrlShortenerFormProps) {
  // Use the prop if provided, otherwise use useNavigate
  const internalNavigate = useNavigate();
  const navigate = navigateProp || internalNavigate; // Use prop if available
  
  const [isLoading, setIsLoading] = useState(false);
  const [hasPassword, setHasPassword] = useState(false);
  const [hasExpiry, setHasExpiry] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || {
      originalUrl: '',
      customAlias: '',
      title: '',
      tags: '',
      password: '',
      expiresInDays: '30',
    },
  });

  const originalUrl = watch('originalUrl');
  const customAlias = watch('customAlias');
  const title = watch('title');
  const tagsString = watch('tags');

  const tags = tagsString
    ? tagsString.split(',').map(tag => tag.trim()).filter(tag => tag)
    : [];

  // Generate preview URL
  useEffect(() => {
    const baseUrl = window.location.origin.includes('localhost') 
      ? 'http://localhost:5000'
      : window.location.origin;
    
    const code = customAlias || 'example';
    setPreviewUrl(`${baseUrl}/${code}`);
  }, [customAlias]);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy');
    }
  };

  // Only call navigate if it exists
  const handleGetStarted = () => {
    if (navigate) {
      navigate('/login');
    } else {
      // Fallback: show toast or open in new tab
      window.open('/login', '_blank');
      toast.info('Redirecting to login page');
    }
  };

const onSubmit = async (data: FormData) => {
  console.log("=== FORM SUBMISSION START ===");
  
  if (!data.originalUrl.trim()) {
    toast.error('Please enter a URL');
    return;
  }

  setIsLoading(true);
  
  try {
    const linkData: any = {
      originalUrl: data.originalUrl,
    };

    // IMPORTANT: Always send shortCode, even if empty string
    // Backend will check if it's empty and generate random
    linkData.shortCode = data.customAlias?.trim() || '';
    
    console.log("📤 Sending to API:", {
      shortCode: linkData.shortCode,
      hasCustomAlias: linkData.shortCode !== ''
    });

    if (data.title && data.title.trim()) {
      linkData.title = data.title.trim();
    }
    
    if (tags.length > 0) {
      linkData.tags = tags;
    }
    
    if (hasPassword && data.password && data.password.trim()) {
      linkData.password = data.password.trim();
    }
    
    if (hasExpiry && data.expiresInDays && data.expiresInDays.trim()) {
      const days = parseInt(data.expiresInDays);
      if (!isNaN(days) && days > 0) {
        linkData.expiresInDays = days;
      }
    }

    const result = await createShortUrl(linkData);
    
    if (result.success) {
      toast.success('🎉 Link created successfully!');
      
      // Reset form
      reset({
        originalUrl: '',
        customAlias: '',
        title: '',
        tags: '',
        password: '',
        expiresInDays: '30',
      });
      setHasPassword(false);
      setHasExpiry(false);
      
      if (onSuccess) {
        onSuccess(result.data);
      }
    } else {
      toast.error(result.error || 'Failed to create link');
    }
  } catch (error: any) {
    console.error('❌ Create link error:', error);
    toast.error(error.message || 'Failed to create link');
  } finally {
    setIsLoading(false);
    console.log("=== FORM SUBMISSION END ===");
  }
};

  // Generate a random alias
  const generateRandomAlias = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setValue('customAlias', result, { shouldValidate: true });
  };

  // Reset form
  const resetForm = () => {
    reset({
      originalUrl: '',
      customAlias: '',
      title: '',
      tags: '',
      password: '',
      expiresInDays: '30',
    });
    setHasPassword(false);
    setHasExpiry(false);
  };

  if (variant === 'compact') {
    return (
      <div className={cn("w-full", className)}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="originalUrl" className="text-sm font-medium">
              Destination URL
            </Label>
            <Input
              id="originalUrl"
              placeholder="https://example.com/very-long-url"
              {...register('originalUrl')}
              className={cn(
                errors.originalUrl && 'border-destructive',
                "w-full h-11 rounded-xl border-border/50"
              )}
              size={undefined}
            />
            {errors.originalUrl && (
              <p className="text-xs text-destructive mt-1">{errors.originalUrl.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="customAlias" className="text-sm font-medium">
              Custom Alias (Optional)
            </Label>
            <div className="flex">
              <div className="flex items-center px-3 border border-r-0 rounded-l-xl bg-muted/50 text-muted-foreground text-sm border-border/50">
                localhost:5000/
              </div>
              <Input
                id="customAlias"
                placeholder="my-link"
                {...register('customAlias')}
                className="rounded-l-none flex-1 h-11 rounded-r-xl border-border/50"
                size={undefined}
              />
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Letters, numbers, hyphens, underscores
              </p>
              <Button
                type="button"
                variant="link"
                size="sm"
                className="text-xs h-6 text-primary"
                onClick={generateRandomAlias}
              >
                Generate
              </Button>
            </div>
            {errors.customAlias && (
              <p className="text-xs text-destructive mt-1">{errors.customAlias.message}</p>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full h-11 rounded-xl bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all"
            disabled={isLoading}
          >
            {isLoading ? 'Creating...' : (
              <>
                <Zap className="w-4 h-4 mr-2" />
                Create Short Link
              </>
            )}
          </Button>
        </form>
      </div>
    );
  }

  // Default variant
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("w-full max-w-2xl mx-auto", className)}
    >
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-xl">
        <CardHeader className="pb-6">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl md:text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Create New Short Link
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Advanced URL shortening with customization options
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-gradient-to-r from-primary/10 to-accent/10">
                <Shield className="w-3 h-3 mr-1" />
                Secure
              </Badge>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={resetForm}
                className="h-8 rounded-lg"
              >
                <RefreshCw className="w-3.5 h-3.5 mr-2" />
                Reset
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Preview Section */}
          {customAlias && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-4 space-y-3 border border-primary/20 backdrop-blur-sm"
            >
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-gradient-to-r from-primary/20 to-primary/10">
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <h3 className="font-semibold text-sm text-primary">Live Preview</h3>
              </div>
              
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-muted-foreground">Short URL</p>
                  <div className="flex items-center gap-2">
                    <code className="font-mono text-sm bg-background/50 p-2 rounded-lg flex-1 truncate border border-border/50">
                      {previewUrl}
                    </code>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(previewUrl)}
                      className="h-9 flex-shrink-0 rounded-lg hover:border-primary"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
                
                {title && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-muted-foreground">Title</p>
                    <p className="text-sm text-foreground">{title}</p>
                  </div>
                )}
                
                {tags.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-muted-foreground">Tags</p>
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag, index) => (
                        <Badge 
                          key={index} 
                          variant="secondary" 
                          className="text-xs h-6 bg-gradient-to-r from-muted to-muted/50 border-border/50"
                        >
                          <TagIcon className="w-3 h-3 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Original URL */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="originalUrl" className="text-sm font-medium">
                  Destination URL *
                </Label>
                {errors.originalUrl && (
                  <span className="text-xs text-destructive">{errors.originalUrl.message}</span>
                )}
              </div>
              <div className="relative">
                <Input
                  id="originalUrl"
                  placeholder="https://example.com/very-long-url"
                  {...register('originalUrl')}
                  className={cn(
                    errors.originalUrl && 'border-destructive',
                    "w-full h-11 text-sm md:text-base pl-10 rounded-xl border-border/50 focus:border-primary"
                  )}
                  size={undefined}
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="p-1 rounded-md bg-gradient-to-r from-primary/10 to-primary/5">
                    <LinkIcon className="w-4 h-4 text-primary" />
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Enter the full URL including http:// or https://
              </p>
            </div>

            {/* Custom Alias */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="customAlias" className="text-sm font-medium">
                  Custom Alias (Optional)
                </Label>
                {errors.customAlias && (
                  <span className="text-xs text-destructive">{errors.customAlias.message}</span>
                )}
              </div>
              <div className="flex">
                <div className="flex items-center px-3 border border-r-0 rounded-l-xl bg-muted/50 text-muted-foreground text-sm md:text-sm border-border/50">
                  localhost:5000/
                </div>
                <Input
                  id="customAlias"
                  placeholder="my-link"
                  {...register('customAlias')}
                  className="rounded-l-none flex-1 h-11 text-sm md:text-base rounded-r-xl border-border/50"
                  size={undefined}
                />
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  6-32 characters, letters, numbers, hyphens, underscores only
                </p>
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  className="text-xs h-6 text-primary hover:text-primary/80"
                  onClick={generateRandomAlias}
                >
                  Generate random
                </Button>
              </div>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-medium">
                Title (Optional)
              </Label>
              <Input
                id="title"
                placeholder="My Awesome Link"
                {...register('title')}
                className="w-full h-11 text-sm md:text-base rounded-xl border-border/50"
                size={undefined}
              />
              <p className="text-xs text-muted-foreground">
                Helpful for organizing and identifying your links
              </p>
            </div>

            {/* Tags */}
            <div className="space-y-2">
              <Label htmlFor="tags" className="text-sm font-medium">
                Tags (Optional)
              </Label>
              <Input
                id="tags"
                placeholder="marketing, social, campaign"
                {...register('tags')}
                className="w-full h-11 text-sm md:text-base rounded-xl border-border/50"
                size={undefined}
              />
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {tags.map((tag, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="text-xs h-6 bg-gradient-to-r from-muted to-muted/50 border-border/50"
                    >
                      <TagIcon className="w-3 h-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
              <p className="text-xs text-muted-foreground">
                Separate tags with commas. Useful for filtering and organization.
              </p>
            </div>

            {/* Advanced Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Password Protection */}
              <Card className="border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/30 transition-colors">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-gradient-to-r from-purple-500/10 to-purple-500/5">
                        <Lock className="w-4 h-4 text-purple-500" />
                      </div>
                      <Label className="text-sm font-medium cursor-pointer">
                        Password Protection
                      </Label>
                    </div>
                    <Switch
                      checked={hasPassword}
                      onCheckedChange={setHasPassword}
                      className="data-[state=checked]:bg-purple-500"
                    />
                  </div>
                  {hasPassword && (
                    <div className="space-y-2">
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter password"
                        {...register('password')}
                        className="w-full h-9 text-sm rounded-lg border-border/50"
                        size={undefined}
                      />
                      <p className="text-xs text-muted-foreground">
                        Users will need this password to access the link
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Expiration */}
              <Card className="border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/30 transition-colors">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-gradient-to-r from-orange-500/10 to-orange-500/5">
                        <Calendar className="w-4 h-4 text-orange-500" />
                      </div>
                      <Label className="text-sm font-medium cursor-pointer">
                        Link Expiration
                      </Label>
                    </div>
                    <Switch
                      checked={hasExpiry}
                      onCheckedChange={setHasExpiry}
                      className="data-[state=checked]:bg-orange-500"
                    />
                  </div>
                  {hasExpiry && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Input
                          id="expiresInDays"
                          type="number"
                          min="1"
                          max="365"
                          placeholder="Days"
                          {...register('expiresInDays')}
                          className="flex-1 h-9 text-sm rounded-lg border-border/50"
                          size={undefined}
                        />
                        <span className="text-sm text-muted-foreground whitespace-nowrap">
                          days
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Link will expire after specified days (1-365)
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Features Preview */}
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-4 border border-border/50">
              <h4 className="text-sm font-medium mb-3 text-primary">What you'll get:</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-xs">
                  <div className="p-1 rounded bg-gradient-to-r from-blue-500/10 to-blue-500/5">
                    <BarChart3 className="w-3 h-3 text-blue-500" />
                  </div>
                  <span>Analytics Dashboard</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="p-1 rounded bg-gradient-to-r from-purple-500/10 to-purple-500/5">
                    <QrCode className="w-3 h-3 text-purple-500" />
                  </div>
                  <span>QR Code Generation</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="p-1 rounded bg-gradient-to-r from-green-500/10 to-green-500/5">
                    <Shield className="w-3 h-3 text-green-500" />
                  </div>
                  <span>Security Features</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="p-1 rounded bg-gradient-to-r from-orange-500/10 to-orange-500/5">
                    <Globe className="w-3 h-3 text-orange-500" />
                  </div>
                  <span>Custom Domains</span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <Button 
                type="submit" 
                className="flex-1 h-11 text-sm md:text-base rounded-xl bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-all"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="animate-spin mr-2">⏳</span>
                    Creating Link...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Create Short Link
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-11 rounded-xl hover:border-primary hover:bg-primary/5"
                onClick={resetForm}
              >
                Clear Form
              </Button>
            </div>

            <div className="text-xs text-muted-foreground text-center pt-2">
              <p className="flex items-center justify-center gap-1">
                <Shield className="w-3 h-3" />
                Your links are secured with enterprise-grade encryption and privacy protection
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Update GetStartedButton and HomepageCTA components to not use useNavigate
// OR make them accept navigate prop as well

// Simple Get Started Button for Homepage
export function GetStartedButton({ navigate }: { navigate?: (to: string) => void }) {
  const internalNavigate = useNavigate();
  const handleNavigate = navigate || internalNavigate;

  return (
    <Button
      onClick={() => handleNavigate('/login')}
      size="lg"
      className="rounded-xl bg-gradient-to-r from-primary to-accent hover:shadow-xl hover:scale-105 transition-all px-8 py-6 text-base font-semibold"
    >
      <Zap className="w-5 h-5 mr-2" />
      Get Started Free
      <ArrowRight className="w-5 h-5 ml-2" />
    </Button>
  );
}

// Simple URL Input for Homepage (no creation, just CTA)
export function HomepageCTA({ navigate }: { navigate?: (to: string) => void }) {
  const internalNavigate = useNavigate();
  const handleNavigate = navigate || internalNavigate;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto"
    >
      <Card className="border-none shadow-2xl bg-gradient-to-br from-card/80 to-card/50 backdrop-blur-sm">
        <CardHeader className="text-center pb-6">
          <div className="inline-flex p-2 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 mb-4">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="text-2xl md:text-3xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Ready to Transform Your Links?
          </CardTitle>
          <CardDescription className="text-lg text-muted-foreground">
            Join thousands of professionals using Snipzo
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="text-center p-3 rounded-lg bg-gradient-to-br from-primary/5 to-primary/10">
                <div className="text-xl font-bold text-primary">15M+</div>
                <div className="text-xs text-muted-foreground">Links Created</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-gradient-to-br from-blue-500/5 to-blue-500/10">
                <div className="text-xl font-bold text-blue-500">99.9%</div>
                <div className="text-xs text-muted-foreground">Uptime</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-gradient-to-br from-green-500/5 to-green-500/10">
                <div className="text-xl font-bold text-green-500">50K+</div>
                <div className="text-xs text-muted-foreground">Businesses</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-gradient-to-br from-purple-500/5 to-purple-500/10">
                <div className="text-xl font-bold text-purple-500">200+</div>
                <div className="text-xs text-muted-foreground">Countries</div>
              </div>
            </div>

            <GetStartedButton navigate={handleNavigate} />

            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                No credit card required • Start with 1,000 free links • Cancel anytime
              </p>
              <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  Enterprise Security
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  Real-time Analytics
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-purple-500" />
                  Custom Domains
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}