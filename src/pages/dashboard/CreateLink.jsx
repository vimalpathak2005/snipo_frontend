import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Copy, 
  Shield, 
  Check, 
  Zap,
  Sparkles,
  Tag as TagIcon,
  BarChart3,
  QrCode,
  Clock,
  Eye,
  Link as LinkIcon,
  Calendar,
  Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { UrlShortenerForm } from '@/components/url/UrlShortenerForm';

export default function CreateLink() {
  const navigate = useNavigate();
  const [shortenedUrl, setShortenedUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLinkCreated = (link) => {
    setShortenedUrl(link);
    toast.success('🎉 Link created successfully!');
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy');
    }
  };

  const resetForm = () => {
    setShortenedUrl(null);
  };

  const handleViewAnalytics = () => {
    if (shortenedUrl?.shortCode) {
      navigate(`/dashboard/analytics/${shortenedUrl.shortCode}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Create New Short Link
          </h1>
          <p className="text-muted-foreground">
            Advanced URL shortening with customization options
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-gradient-to-r from-primary/10 to-accent/10">
            <Shield className="w-3 h-3 mr-1" />
            Secure
          </Badge>
          <Button
            variant="outline"
            size="sm"
            className="h-8 rounded-lg"
            onClick={resetForm}
            disabled={!shortenedUrl}
          >
            New Link
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Form Column */}
        <div className="lg:col-span-2">
          <UrlShortenerForm 
            onSuccess={handleLinkCreated}
            className="w-full"
          />
        </div>

        {/* Result & Info Column */}
        <div className="space-y-6">
          {/* Result Card - Only show if link is created */}
          <AnimatePresence>
            {shortenedUrl && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-4"
              >
                {/* Success Message */}
                <Card className="border-green-500/20 bg-gradient-to-br from-green-500/5 to-green-500/2 backdrop-blur-sm">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-green-600 flex items-center gap-2">
                      <Check className="w-5 h-5" />
                      Link Created Successfully!
                    </CardTitle>
                    <CardDescription>
                      Your link is now active and ready to use
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Short URL */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <LinkIcon className="w-4 h-4" />
                        Short URL
                      </label>
                      <div className="flex items-center gap-2">
                        <code className="font-mono text-sm bg-background/50 p-2 rounded-lg flex-1 truncate border border-green-500/30">
                          {shortenedUrl.shortUrl}
                        </code>
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-9 w-9 rounded-lg hover:border-green-500"
                          onClick={() => copyToClipboard(shortenedUrl.shortUrl)}
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Short Code */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Short Code:</label>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant="secondary" 
                          className="font-mono bg-gradient-to-r from-green-500/10 to-green-500/5 text-green-700 border-green-500/20"
                        >
                          {shortenedUrl.shortCode}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-green-600 hover:text-green-700 hover:bg-green-500/10"
                          onClick={() => copyToClipboard(shortenedUrl.shortCode)}
                        >
                          Copy Code
                        </Button>
                      </div>
                    </div>

                    {/* Link Details */}
                    <div className="space-y-3 pt-2">
                      {shortenedUrl.title && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="font-medium">Title:</span>
                          <span className="text-muted-foreground">{shortenedUrl.title}</span>
                        </div>
                      )}
                      
                      {shortenedUrl.tags && shortenedUrl.tags.length > 0 && (
                        <div className="flex items-center gap-2 text-sm">
                          <TagIcon className="w-4 h-4 text-muted-foreground" />
                          <div className="flex flex-wrap gap-1">
                            {shortenedUrl.tags.map((tag, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {shortenedUrl.expiresAt && (
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span className="text-muted-foreground">
                            Expires: {new Date(shortenedUrl.expiresAt).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>

                    <Separator className="bg-green-500/20" />

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        className="flex-1 rounded-lg hover:border-primary"
                        onClick={resetForm}
                      >
                        Create Another
                      </Button>
                      <Button
                        className="flex-1 rounded-lg bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                        onClick={handleViewAnalytics}
                      >
                        View Analytics
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-blue-500/2 backdrop-blur-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm text-blue-600">
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button
                      variant="outline"
                      className="w-full justify-start h-9"
                      onClick={() => navigate('/dashboard/links')}
                    >
                      <BarChart3 className="w-4 h-4 mr-2" />
                      View All Links
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start h-9"
                      onClick={() => window.open(shortenedUrl.shortUrl, '_blank')}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Test Link
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tips Card - Show when no link is created */}
          {!shortenedUrl && (
            <>
              {/* Tips Card */}
              <Card className="border-border/50 bg-card/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Tips for Better Links
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="p-1 rounded bg-blue-500/10 mt-0.5">
                      <Zap className="w-3 h-3 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Use Descriptive Titles</p>
                      <p className="text-xs text-muted-foreground">
                        Helps organize and find links later
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="p-1 rounded bg-purple-500/10 mt-0.5">
                      <Shield className="w-3 h-3 text-purple-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Password Protect Sensitive Links</p>
                      <p className="text-xs text-muted-foreground">
                        Keep confidential links secure
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="p-1 rounded bg-orange-500/10 mt-0.5">
                      <Clock className="w-3 h-3 text-orange-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Set Expiry for Temporary Links</p>
                      <p className="text-xs text-muted-foreground">
                        Great for time-sensitive content
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="p-1 rounded bg-green-500/10 mt-0.5">
                      <TagIcon className="w-3 h-3 text-green-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Use Tags for Organization</p>
                      <p className="text-xs text-muted-foreground">
                        Easily filter and manage links
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Features Card */}
              <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-accent/5 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Included Features
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="p-1 rounded bg-blue-500/10">
                      <BarChart3 className="w-3.5 h-3.5 text-blue-500" />
                    </div>
                    <span>Real-time Analytics Dashboard</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="p-1 rounded bg-purple-500/10">
                      <QrCode className="w-3.5 h-3.5 text-purple-500" />
                    </div>
                    <span>QR Code Generation</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="p-1 rounded bg-green-500/10">
                      <Shield className="w-3.5 h-3.5 text-green-500" />
                    </div>
                    <span>Enterprise Security</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="p-1 rounded bg-orange-500/10">
                      <Eye className="w-3.5 h-3.5 text-orange-500" />
                    </div>
                    <span>Click & Geo Tracking</span>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}