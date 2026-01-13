import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link2, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLinks } from '@/hooks/useLinks';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

interface UrlShortenerFormProps {
  variant?: 'hero' | 'compact';
  onSuccess?: () => void;
}

export function UrlShortenerForm({ variant = 'hero', onSuccess }: UrlShortenerFormProps) {
  const [url, setUrl] = useState('');
  const [alias, setAlias] = useState('');
  const [showAlias, setShowAlias] = useState(false);
  const { createLink, isLoading } = useLinks();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!url.trim()) {
      toast.error('Please enter a URL');
      return;
    }

    // Simple URL validation
    try {
      new URL(url.startsWith('http') ? url : `https://${url}`);
    } catch {
      toast.error('Please enter a valid URL');
      return;
    }

    const fullUrl = url.startsWith('http') ? url : `https://${url}`;
    const link = await createLink(fullUrl, alias || undefined);
    
    toast.success('Link created successfully!', {
      description: link.shortUrl,
      action: {
        label: 'Copy',
        onClick: () => navigator.clipboard.writeText(link.shortUrl),
      },
    });

    setUrl('');
    setAlias('');
    setShowAlias(false);
    onSuccess?.();

    if (variant === 'hero') {
      navigate('/dashboard');
    }
  };

  if (variant === 'compact') {
    return (
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Paste your long URL here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Shorten'}
          </Button>
        </div>
      </form>
    );
  }

  return (
    <motion.form 
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="bg-card rounded-2xl shadow-xl border p-2">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Paste your long URL here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="pl-12 h-14 text-base border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>
          <Button 
            type="submit" 
            size="lg" 
            variant="hero"
            disabled={isLoading}
            className="h-14 px-8"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Shorten URL
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </Button>
        </div>
        
        {/* Custom Alias Toggle */}
        <motion.div
          initial={false}
          animate={{ height: showAlias ? 'auto' : 0, opacity: showAlias ? 1 : 0 }}
          className="overflow-hidden"
        >
          <div className="pt-2 px-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <span>snip.ly/</span>
              <Input
                type="text"
                placeholder="custom-alias (optional)"
                value={alias}
                onChange={(e) => setAlias(e.target.value.replace(/[^a-zA-Z0-9-]/g, ''))}
                className="h-9 flex-1"
              />
            </div>
          </div>
        </motion.div>
        
        <div className="flex items-center justify-between px-2 pt-2 border-t mt-2">
          <button
            type="button"
            onClick={() => setShowAlias(!showAlias)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {showAlias ? 'Hide custom alias' : '+ Add custom alias'}
          </button>
          <span className="text-xs text-muted-foreground">Free, no signup required</span>
        </div>
      </div>
    </motion.form>
  );
}
