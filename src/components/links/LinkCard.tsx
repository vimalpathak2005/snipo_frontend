import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Link as LinkIcon, 
  ExternalLink, 
  Copy, 
  BarChart3, 
  Edit, 
  Trash2, 
  Eye,
  EyeOff,
  Calendar,
  Tag,
  QrCode,
  MoreVertical,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import type { Link } from '@/lib/api';
import { formatRelativeTime, copyToClipboard } from '@/lib/api';

interface LinkCardProps {
  link: Link;
  onToggleStatus: (shortCode: string, isActive: boolean) => void;
  onDelete: (shortCode: string) => void;
  onCopy?: (text: string, label: string) => void;
  onEdit?: (link: Link) => void;
  onViewAnalytics?: (link: Link) => void;
  onSelect?: (id: string) => void;
  isSelected?: boolean;
  showCheckbox?: boolean;
}

export function LinkCard({ 
  link, 
  onToggleStatus, 
  onDelete, 
  onCopy, 
  onEdit, 
  onViewAnalytics, 
  onSelect,
  isSelected = false,
  showCheckbox = false
}: LinkCardProps) {
  const [copied, setCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleCopy = async () => {
    if (onCopy) {
      onCopy(link.shortUrl, 'Short URL');
    } else {
      const success = await copyToClipboard(link.shortUrl);
      if (success) {
        setCopied(true);
        toast.success('Link copied to clipboard!');
        setTimeout(() => setCopied(false), 2000);
      } else {
        toast.error('Failed to copy link');
      }
    }
  };

  const openOriginal = () => {
    window.open(link.originalUrl, '_blank');
  };

  const openShortLink = () => {
    window.open(link.shortUrl, '_blank');
  };

  const handleToggleStatus = () => {
    onToggleStatus(link.shortCode, link.isActive);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this link?')) {
      onDelete(link.shortCode);
    }
  };

  const handleEdit = () => {
    if (onEdit) onEdit(link);
  };

  const handleViewAnalytics = () => {
    if (onViewAnalytics) onViewAnalytics(link);
  };

  const handleSelect = () => {
    if (onSelect) onSelect(link.id);
  };

  const openQrCode = () => {
    window.open(`/qr/${link.shortCode}`, '_blank');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`
        bg-card border rounded-lg p-4 hover:border-primary/50 transition-all duration-200 relative
        ${isSelected ? 'ring-2 ring-primary ring-offset-1' : ''}
        ${isHovered ? 'shadow-sm' : ''}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Checkbox for bulk selection */}
      {showCheckbox && onSelect && (
        <div className="absolute -left-2 top-4 z-10">
          <Checkbox
            checked={isSelected}
            onCheckedChange={handleSelect}
            className={`
              transition-all duration-200
              ${isHovered || isSelected ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}
            `}
          />
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-start gap-4">
        {/* Link Icon */}
        <div className="flex-shrink-0">
          <div className={`
            w-10 h-10 rounded-lg flex items-center justify-center transition-colors
            ${link.isActive ? 'bg-primary/10' : 'bg-destructive/10'}
          `}>
            <LinkIcon className={`
              w-5 h-5 transition-colors
              ${link.isActive ? 'text-primary' : 'text-destructive'}
            `} />
          </div>
        </div>

        {/* Link Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold truncate text-foreground">
                  {link.title || 'Untitled Link'}
                </h3>
                <div className="flex gap-1">
                  {link.isCustom && (
                    <Badge variant="outline" className="text-xs font-normal">
                      Custom
                    </Badge>
                  )}
                  {!link.isActive && (
                    <Badge variant="destructive" className="text-xs font-normal">
                      Disabled
                    </Badge>
                  )}
                  {link.expiresAt && new Date(link.expiresAt) < new Date() && (
                    <Badge variant="destructive" className="text-xs font-normal">
                      Expired
                    </Badge>
                  )}
                  {link.expiresAt && new Date(link.expiresAt) > new Date() && (
                    <Badge variant="warning" className="text-xs font-normal bg-amber-100 text-amber-800 border-amber-200">
                      Expiring
                    </Badge>
                  )}
                </div>
              </div>
              
              {/* URLs */}
              <div className="space-y-1 mb-2">
                <div className="flex items-center gap-1 text-sm">
                  <span className="text-muted-foreground min-w-[60px]">Short:</span>
                  <a
                    href={link.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-primary hover:underline truncate"
                    onClick={(e) => {
                      e.preventDefault();
                      openShortLink();
                    }}
                  >
                    {link.shortUrl.replace('http://localhost:5000/', '')}
                  </a>
                </div>
                <div className="flex items-start gap-1 text-sm">
                  <span className="text-muted-foreground min-w-[60px] mt-0.5">Original:</span>
                  <span 
                    className="truncate text-muted-foreground cursor-help"
                    title={link.originalUrl}
                  >
                    {link.originalUrl.length > 60 
                      ? link.originalUrl.substring(0, 60) + '...' 
                      : link.originalUrl
                    }
                  </span>
                </div>
              </div>

              {/* Tags */}
              {link.tags && link.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2 mb-3">
                  {link.tags.map((tag) => (
                    <Badge 
                      key={tag} 
                      variant="secondary" 
                      className="text-xs font-normal hover:bg-secondary/80 transition-colors"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Total Clicks</p>
                  <p className="text-sm font-semibold">{link.clicks}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Unique Clicks</p>
                  <p className="text-sm font-semibold">{link.uniqueClicks}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Created</p>
                  <p className="text-sm font-semibold">{formatRelativeTime(link.createdAt)}</p>
                </div>
                {link.lastClicked && (
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Last Click</p>
                    <p className="text-sm font-semibold">{formatRelativeTime(link.lastClicked)}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 self-start sm:self-center">
              {/* Mobile: Compact buttons */}
              <div className="flex sm:hidden items-center gap-1">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleCopy}
                  className="h-8 w-8 p-0"
                  title={copied ? 'Copied!' : 'Copy URL'}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
                
                <Button
                  size="sm"
                  variant="outline"
                  onClick={openShortLink}
                  className="h-8 w-8 p-0"
                  title="Visit link"
                >
                  <ExternalLink className="w-4 h-4" />
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={openOriginal}>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Original
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={openQrCode}>
                      <QrCode className="w-4 h-4 mr-2" />
                      QR Code
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleViewAnalytics}>
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Analytics
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleEdit}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleToggleStatus}>
                      {link.isActive ? (
                        <>
                          <EyeOff className="w-4 h-4 mr-2" />
                          Disable
                        </>
                      ) : (
                        <>
                          <Eye className="w-4 h-4 mr-2" />
                          Enable
                        </>
                      )}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={handleDelete}
                      className="text-destructive"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Desktop: Full buttons */}
              <div className="hidden sm:flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleCopy}
                  className="gap-1"
                >
                  <Copy className="w-4 h-4" />
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
                
                <Button
                  size="sm"
                  variant="outline"
                  onClick={openShortLink}
                  className="gap-1"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="sm" variant="ghost">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={openOriginal}>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Original
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={openQrCode}>
                      <QrCode className="w-4 h-4 mr-2" />
                      QR Code
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleViewAnalytics}>
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Analytics
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleEdit}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleToggleStatus}>
                      {link.isActive ? (
                        <>
                          <EyeOff className="w-4 h-4 mr-2" />
                          Disable
                        </>
                      ) : (
                        <>
                          <Eye className="w-4 h-4 mr-2" />
                          Enable
                        </>
                      )}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={handleDelete}
                      className="text-destructive"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expiration Warning */}
      {link.expiresAt && new Date(link.expiresAt) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) && (
        <div className={`
          mt-3 p-2 rounded text-sm flex items-center gap-2 transition-all duration-200
          ${new Date(link.expiresAt) < new Date() 
            ? 'bg-destructive/10 text-destructive border border-destructive/20' 
            : 'bg-amber-100 text-amber-800 border border-amber-200'
          }
        `}>
          <Calendar className="w-4 h-4" />
          <span>
            {new Date(link.expiresAt) < new Date() 
              ? `Expired ${formatRelativeTime(link.expiresAt)}`
              : `Expires ${formatRelativeTime(link.expiresAt)}`
            }
          </span>
        </div>
      )}
    </motion.div>
  );
}