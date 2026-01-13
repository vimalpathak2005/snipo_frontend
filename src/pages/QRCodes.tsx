import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, QrCode as QrCodeIcon, Copy, ExternalLink } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useLinks } from '@/hooks/useLinks';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function QRCodes() {
  const { links } = useLinks();
  const [selectedSize, setSelectedSize] = useState<'small' | 'medium' | 'large'>('medium');

  const sizes = {
    small: 128,
    medium: 200,
    large: 300,
  };

  const downloadQR = (linkId: string, shortCode: string) => {
    const svg = document.getElementById(`qr-full-${linkId}`);
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      img.onload = () => {
        canvas.width = sizes[selectedSize];
        canvas.height = sizes[selectedSize];
        ctx?.drawImage(img, 0, 0, sizes[selectedSize], sizes[selectedSize]);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = `qr-${shortCode}.png`;
        downloadLink.href = pngFile;
        downloadLink.click();
        toast.success('QR code downloaded!');
      };
      img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
    }
  };

  const copyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Link copied!');
    } catch {
      toast.error('Failed to copy');
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">QR Codes</h1>
            <p className="text-muted-foreground mt-1">
              Generate and download QR codes for your links
            </p>
          </div>
          
          {/* Size Selector */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Size:</span>
            <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
              {(['small', 'medium', 'large'] as const).map((size) => (
                <Button
                  key={size}
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedSize(size)}
                  className={selectedSize === size ? 'bg-background shadow-sm' : ''}
                >
                  {size.charAt(0).toUpperCase() + size.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* QR Codes Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {links.map((link, index) => (
            <motion.div
              key={link.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border bg-card p-6 flex flex-col items-center"
            >
              {/* QR Code */}
              <div className="p-4 bg-background rounded-xl border mb-4">
                <QRCodeSVG
                  id={`qr-full-${link.id}`}
                  value={link.shortUrl}
                  size={sizes[selectedSize]}
                  level="H"
                  includeMargin
                />
              </div>

              {/* Link Info */}
              <div className="w-full text-center mb-4">
                <a
                  href={link.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
                >
                  {link.shortUrl.replace('https://', '')}
                  <ExternalLink className="w-3 h-3" />
                </a>
                <p className="text-sm text-muted-foreground truncate mt-1 max-w-[200px] mx-auto">
                  {link.originalUrl}
                </p>
                <div className="flex items-center justify-center gap-2 mt-2 text-sm text-muted-foreground">
                  <QrCodeIcon className="w-3.5 h-3.5" />
                  <span>{link.qrScans.toLocaleString()} scans</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 w-full">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => copyLink(link.shortUrl)}
                >
                  <Copy className="w-4 h-4 mr-1" />
                  Copy
                </Button>
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => downloadQR(link.id, link.shortCode)}
                >
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {links.length === 0 && (
          <div className="text-center py-12">
            <QrCodeIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No links yet. Create a link to generate a QR code.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
