import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, ExternalLink, MoreVertical, QrCode, BarChart3, Trash2, Power } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { ShortenedLink } from '@/types/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from 'sonner';
import { format } from 'date-fns';

interface LinkCardProps {
  link: ShortenedLink;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}

export function LinkCard({ link, onToggleStatus, onDelete }: LinkCardProps) {
  const [showQR, setShowQR] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy');
    }
  };

  const downloadQR = () => {
    const svg = document.getElementById(`qr-${link.id}`);
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      img.onload = () => {
        canvas.width = 256;
        canvas.height = 256;
        ctx?.drawImage(img, 0, 0, 256, 256);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = `qr-${link.shortCode}.png`;
        downloadLink.href = pngFile;
        downloadLink.click();
      };
      img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
    }
  };

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="link-card"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Short URL */}
            <div className="flex items-center gap-2 mb-1">
              <a
                href={link.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline flex items-center gap-1"
              >
                {link.shortUrl.replace('https://', '')}
                <ExternalLink className="w-3 h-3" />
              </a>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => copyToClipboard(link.shortUrl)}
              >
                <Copy className="w-3 h-3" />
              </Button>
              {!link.isActive && (
                <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-muted text-muted-foreground">
                  Disabled
                </span>
              )}
            </div>

            {/* Original URL */}
            <p className="text-sm text-muted-foreground truncate mb-2">
              {link.originalUrl}
            </p>

            {/* Stats */}
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1 text-muted-foreground">
                <BarChart3 className="w-3.5 h-3.5" />
                {link.clicks.toLocaleString()} clicks
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <QrCode className="w-3.5 h-3.5" />
                {link.qrScans.toLocaleString()} scans
              </span>
              <span className="text-muted-foreground">
                {format(link.createdAt, 'MMM d, yyyy')}
              </span>
            </div>
          </div>

          {/* QR Code Preview */}
          <button
            onClick={() => setShowQR(true)}
            className="hidden sm:block p-2 rounded-lg border bg-background hover:bg-muted transition-colors"
          >
            <QRCodeSVG
              id={`qr-preview-${link.id}`}
              value={link.shortUrl}
              size={48}
              level="L"
            />
          </button>

          {/* Actions Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => copyToClipboard(link.shortUrl)}>
                <Copy className="w-4 h-4 mr-2" />
                Copy link
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setShowQR(true)}>
                <QrCode className="w-4 h-4 mr-2" />
                View QR Code
              </DropdownMenuItem>
              <DropdownMenuItem>
                <BarChart3 className="w-4 h-4 mr-2" />
                View analytics
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onToggleStatus(link.id)}>
                <Power className="w-4 h-4 mr-2" />
                {link.isActive ? 'Disable link' : 'Enable link'}
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => onDelete(link.id)}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete link
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </motion.div>

      {/* QR Code Dialog */}
      <Dialog open={showQR} onOpenChange={setShowQR}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>QR Code</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 py-4">
            <div className="p-4 bg-background rounded-xl border">
              <QRCodeSVG
                id={`qr-${link.id}`}
                value={link.shortUrl}
                size={200}
                level="H"
                includeMargin
              />
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Scan this QR code to visit <span className="font-medium text-foreground">{link.shortUrl.replace('https://', '')}</span>
            </p>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => copyToClipboard(link.shortUrl)}>
                <Copy className="w-4 h-4 mr-2" />
                Copy Link
              </Button>
              <Button onClick={downloadQR}>
                Download PNG
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
