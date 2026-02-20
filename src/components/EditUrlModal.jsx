// src/components/EditUrlModal.jsx - SIMPLIFIED VERSION
import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { urlAPI } from '@/lib/api';
import { Link2, Globe, Save, RefreshCw } from 'lucide-react';

export default function EditUrlModal({ url, open, onOpenChange, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [newUrl, setNewUrl] = useState('');

  // Initialize form data
  useEffect(() => {
    if (url) {
      setNewUrl(url.originalUrl || '');
    }
  }, [url]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!newUrl.trim()) {
      toast.error('URL is required');
      return;
    }

    setLoading(true);

    try {
      // Send update with only originalUrl
      const response = await urlAPI.updateUrl(url.shortCode, { originalUrl: newUrl });
      
      if (response.error) {
        throw new Error(response.error);
      }

      toast.success('URL updated successfully');
      onSuccess?.();
      onOpenChange(false);
      
    } catch (error) {
      toast.error(error.message || 'Failed to update URL');
    } finally {
      setLoading(false);
    }
  };

  if (!url) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Link2 className="w-5 h-5 text-primary" />
            Edit URL: {url.shortCode}
          </DialogTitle>
          <DialogDescription>
            Change the destination URL
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          {/* Original URL */}
          <div className="space-y-2">
            <Label htmlFor="originalUrl" className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Destination URL
            </Label>
            <Input
              id="originalUrl"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="https://example.com"
              required
              className="font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground">
              Enter the new URL where this short link should redirect to
            </p>
          </div>

          <DialogFooter className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={loading}
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Update URL
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}