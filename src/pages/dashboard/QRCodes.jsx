import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { 
  QrCode, 
  Download, 
  Copy, 
  Share2, 
  Palette,
  Eye,
  Link2,
  ArrowLeft,
  RefreshCw,
  Plus,
  TrendingUp,
  Sparkles,
  Settings,
  Grid,
  Check,
  RotateCw,
  DownloadCloud,
  Brush,
  ZoomIn,
  ZoomOut,
  Trash2,
  Edit,
  MoreHorizontal
} from 'lucide-react';
import { urlAPI } from '@/lib/api';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';

export default function QRCodes() {
  const { shortCode } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [urls, setUrls] = useState([]);
  const [selectedUrl, setSelectedUrl] = useState(null);
  const [downloading, setDownloading] = useState(false);
  const [downloadingCard, setDownloadingCard] = useState(null);
  const [copied, setCopied] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [urlToDelete, setUrlToDelete] = useState(null);
  const [recentlyDownloaded, setRecentlyDownloaded] = useState(null);
  
  const [customization, setCustomization] = useState({
    size: 256,
    fgColor: '#000000',
    bgColor: '#ffffff',
    level: 'Q',
    gradient: false,
    gradientFrom: '#000000',
    gradientTo: '#3b82f6',
  });
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://95.216.48.247:5000';

  const qrContainerRef = useRef(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        const response = await urlAPI.getUserUrls({ limit: 50 });
        setUrls(response.data?.urls || response.data || response || []);
        
        if (shortCode) {
          try {
            const statsResponse = await urlAPI.getPublicStats(shortCode);
            setSelectedUrl(statsResponse.data || statsResponse);
          } catch (error) {
            setSelectedUrl({
              shortCode: shortCode,
              shortUrl: `${API_BASE_URL}/${shortCode}`,
              totalClicks: 0,
              clicks24h: 0
            });
          }
        }
      } catch (error) {
        console.error('Failed to load data:', error);
        toast.error('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [shortCode]);

  const captureQRAsImage = async () => {
    try {
      const qrSvgElement = qrContainerRef.current?.querySelector('svg');
      if (!qrSvgElement) {
        throw new Error('QR Code SVG not found');
      }

      const svgData = new XMLSerializer().serializeToString(qrSvgElement);
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const svgUrl = URL.createObjectURL(svgBlob);

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new window.Image();
      
      return new Promise((resolve, reject) => {
        img.onload = () => {
          const qrSize = customization.size;
          canvas.width = qrSize;
          canvas.height = qrSize;
          
          ctx.fillStyle = customization.bgColor;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          
          if (customization.gradient) {
            const gradient = ctx.createLinearGradient(0, 0, qrSize, qrSize);
            gradient.addColorStop(0, customization.gradientFrom);
            gradient.addColorStop(1, customization.gradientTo);
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
          }
          
          ctx.drawImage(img, 0, 0, qrSize, qrSize);
          
          canvas.toBlob((blob) => {
            URL.revokeObjectURL(svgUrl);
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('Failed to create image blob'));
            }
          }, 'image/png');
        };
        
        img.onerror = () => {
          URL.revokeObjectURL(svgUrl);
          reject(new Error('Failed to load SVG image'));
        };
        
        img.src = svgUrl;
      });
      
    } catch (error) {
      console.error('Error capturing QR code:', error);
      throw error;
    }
  };

  const downloadQRFromCard = async (urlCode) => {
    try {
      setDownloadingCard(urlCode);
      
      const qrElement = document.querySelector(`[data-qr-id="${urlCode}"] svg`);
      
      if (!qrElement) {
        throw new Error('QR element not found');
      }
      
      const svgData = new XMLSerializer().serializeToString(qrElement);
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const svgUrl = URL.createObjectURL(svgBlob);
      
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      const img = new window.Image();
      
      await new Promise((resolve, reject) => {
        img.onload = () => {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, 256, 256);
          
          canvas.toBlob((blob) => {
            URL.revokeObjectURL(svgUrl);
            
            if (blob) {
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `${urlCode}.png`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
              
              setRecentlyDownloaded(urlCode);
              setTimeout(() => setRecentlyDownloaded(null), 2000);
              
              toast.success(`QR Code downloaded as ${urlCode}.png`);
              resolve();
            } else {
              reject(new Error('Failed to create image'));
            }
          }, 'image/png');
        };
        
        img.onerror = reject;
        img.src = svgUrl;
      });
      
    } catch (error) {
      console.error('Failed to download QR code:', error);
      toast.error('Failed to download QR code');
    } finally {
      setDownloadingCard(null);
    }
  };

  const downloadQRCode = async () => {
    try {
      setDownloading(true);
      const blob = await captureQRAsImage();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${shortCode}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setRecentlyDownloaded(shortCode);
      setTimeout(() => setRecentlyDownloaded(null), 2000);
      
      toast.success(`QR Code downloaded as ${shortCode}.png`);
    } catch (error) {
      console.error('Failed to download QR code:', error);
      toast.error('Failed to download QR code');
    } finally {
      setDownloading(false);
    }
  };

  const copyQRAsImage = async () => {
    try {
      setDownloading(true);
      const blob = await captureQRAsImage();
      
      try {
        await navigator.clipboard.write([
          new ClipboardItem({
            'image/png': blob
          })
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        toast.success('QR Code copied to clipboard!');
      } catch (copyError) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${shortCode}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success(`QR Code downloaded as ${shortCode}.png (clipboard not available)!`);
      }
    } catch (error) {
      console.error('Failed to copy QR code:', error);
      toast.error('Failed to copy QR code');
    } finally {
      setDownloading(false);
    }
  };

  const copyShortUrl = () => {
    const shortUrl = `${API_BASE_URL}/${shortCode}`;
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Short URL copied!');
  };

  const shareQRCode = async () => {
    try {
      const shortUrl = `${API_BASE_URL}/${shortCode}`;
      
      if (navigator.share) {
        await navigator.share({
          title: `QR Code for ${shortCode}`,
          text: `Scan this QR code to open: ${shortUrl}`,
          url: shortUrl,
        });
      } else {
        await navigator.clipboard.writeText(shortUrl);
        toast.success('URL copied to clipboard for sharing!');
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleDeleteUrl = async () => {
    if (!urlToDelete) return;
    
    try {
      await urlAPI.deleteUrl(urlToDelete._id);
      setUrls(urls.filter(url => url._id !== urlToDelete._id));
      toast.success('Link deleted successfully');
    } catch (error) {
      console.error('Failed to delete URL:', error);
      toast.error('Failed to delete link');
    } finally {
      setDeleteDialogOpen(false);
      setUrlToDelete(null);
    }
  };

  const errorLevels = [
    { level: 'L', name: 'Low', desc: '7% error recovery', icon: '🟢' },
    { level: 'M', name: 'Medium', desc: '15% error recovery', icon: '🟡' },
    { level: 'Q', name: 'Quartile', desc: '25% error recovery', icon: '🟠' },
    { level: 'H', name: 'High', desc: '30% error recovery', icon: '🔴' },
  ];

  const colorPresets = [
    { name: 'Classic', fg: '#000000', bg: '#ffffff' },
    { name: 'Ocean', fg: '#1e40af', bg: '#bfdbfe' },
    { name: 'Forest', fg: '#166534', bg: '#bbf7d0' },
    { name: 'Sunset', fg: '#9a3412', bg: '#fed7aa' },
    { name: 'Royal', fg: '#6b21a8', bg: '#e9d5ff' },
    { name: 'Rose', fg: '#9d174d', bg: '#fbcfe8' },
  ];

  const totalClicks = urls.reduce((sum, url) => sum + (url.clicks || 0), 0);
  const activeUrls = urls.filter(url => url.active !== false).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <Skeleton className="h-12 w-64 rounded-xl" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!shortCode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                QR Code Studio
              </h1>
              <p className="text-muted-foreground">
                Generate and customize QR codes for all your links
              </p>
            </div>
            <div className="flex gap-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant="outline" 
                      onClick={() => window.location.reload()}
                      className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Refresh</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              
              <Button 
                asChild 
                className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-transform"
              >
                <Link to="/dashboard/create">
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Link
                </Link>
              </Button>
            </div>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="border-2 border-white/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl hover:shadow-xl transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Links</p>
                      <p className="text-3xl font-bold">{urls.length}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {activeUrls} active
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10">
                      <Link2 className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-2 border-white/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl hover:shadow-xl transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Scans</p>
                      <p className="text-3xl font-bold">{totalClicks.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground mt-1">All time QR scans</p>
                    </div>
                    <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-400/10">
                      <Eye className="w-5 h-5 text-blue-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-2 border-white/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl hover:shadow-xl transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Avg. Clicks</p>
                      <p className="text-3xl font-bold">
                        {urls.length ? Math.round(totalClicks / urls.length) : 0}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">Per link</p>
                    </div>
                    <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/20 to-green-400/10">
                      <TrendingUp className="w-5 h-5 text-green-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {urls.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className="border-2 border-white/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
                <CardContent className="pt-6">
                  <div className="text-center py-16">
                    <div className="inline-flex p-6 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 mb-6">
                      <QrCode className="w-16 h-16 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">No QR Codes Yet</h3>
                    <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                      Create your first shortened URL to generate customizable QR codes
                    </p>
                    <Button asChild className="bg-gradient-to-r from-primary to-accent hover:shadow-lg">
                      <Link to="/dashboard/create">
                        <Plus className="w-4 h-4 mr-2" />
                        Create Your First Link
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Your QR Codes</h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <AnimatePresence>
                  {urls.map((url, index) => {
                    const urlCode = url.shortCode || url.code;
                    const urlTitle = url.title || 'Untitled Link';
                    const urlClicks = url.clicks || 0;
                    
                    return (
                      <motion.div
                        key={url._id || urlCode}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ delay: index * 0.05 }}
                        layout
                      >
                        <Card className="border-2 border-white/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl hover:shadow-xl hover:border-primary/30 transition-all group relative overflow-hidden">
                          <AnimatePresence>
                            {recentlyDownloaded === urlCode && (
                              <motion.div
                                initial={{ opacity: 0, y: -50 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -50 }}
                                className="absolute top-2 right-2 z-10 bg-green-500 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1"
                              >
                                <Check className="w-3 h-3" />
                                Downloaded!
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <Badge variant="outline" className="font-mono text-xs bg-primary/5">
                                {urlCode}
                              </Badge>
                              <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                  <Eye className="w-3 h-3" />
                                  <span>{urlClicks}</span>
                                </div>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-6 w-6">
                                      <MoreHorizontal className="w-3 h-3" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                    <DropdownMenuItem onClick={() => navigate(`/dashboard/qr-codes/${urlCode}`)}>
                                      <Edit className="w-3 h-3 mr-2" />
                                      Customize QR
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => {
                                      navigator.clipboard.writeText(`${API_BASE_URL}/${shortCode}`);
                                      toast.success('URL copied!');
                                    }}>
                                      <Copy className="w-3 h-3 mr-2" />
                                      Copy URL
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => downloadQRFromCard(urlCode)}>
                                      <Download className="w-3 h-3 mr-2" />
                                      Download QR
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem 
                                      className="text-red-600"
                                      onClick={() => {
                                        setUrlToDelete(url);
                                        setDeleteDialogOpen(true);
                                      }}
                                    >
                                      <Trash2 className="w-3 h-3 mr-2" />
                                      Delete
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </div>
                            <CardTitle className="text-sm font-semibold truncate flex items-center gap-1">
                              {urlTitle}
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="pt-0 space-y-4">
                            <div 
                              data-qr-id={urlCode}
                              className="aspect-square rounded-xl border-2 border-border/50 bg-white p-4 flex items-center justify-center cursor-pointer transition-all group-hover:scale-105 group-hover:border-primary/50 group-hover:shadow-lg"
                              onClick={() => navigate(`/dashboard/qr-codes/${urlCode}`)}
                            >
                              <QRCode
                              value={`${API_BASE_URL}/${urlCode}`}
                                size={128}
                                bgColor="#ffffff"
                                fgColor="#000000"
                                level="Q"
                              />
                            </div>
                            
                            <div className="grid grid-cols-3 gap-2">
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="hover:border-primary hover:bg-primary/5"
                                      onClick={() => navigate(`/dashboard/qr-codes/${urlCode}`)}
                                    >
                                      <Palette className="w-3 h-3" />
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p>Customize QR Code</p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>

                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="hover:border-primary hover:bg-primary/5"
                                      onClick={() => {
                                        navigator.clipboard.writeText(`${API_BASE_URL}/${urlCode}`);
                                        toast.success('URL copied!');
                                      }}
                                    >
                                      <Copy className="w-3 h-3" />
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p>Copy Short URL</p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>

                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="hover:border-primary hover:bg-primary/5"
                                      onClick={() => downloadQRFromCard(urlCode)}
                                      disabled={downloadingCard === urlCode}
                                    >
                                      {downloadingCard === urlCode ? (
                                        <RotateCw className="w-3 h-3 animate-spin" />
                                      ) : (
                                        <Download className="w-3 h-3" />
                                      )}
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p>Download QR Code</p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </>
          )}

          <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the link
                  and its associated QR code.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDeleteUrl} className="bg-red-600 hover:bg-red-700">
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    );
  }

  const qrValue = `${API_BASE_URL}/${shortCode}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/dashboard/qr-codes')}
              className="hover:bg-white/50 dark:hover:bg-gray-800/50"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                QR Code Studio
              </h1>
              <p className="text-muted-foreground">
                Customize and download QR codes for <span className="font-mono">/{shortCode}</span>
              </p>
            </div>
          </div>

          <Button 
            onClick={downloadQRCode}
            className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-transform"
            disabled={downloading}
          >
            {downloading ? (
              <>
                <RotateCw className="w-4 h-4 mr-2 animate-spin" />
                Downloading...
              </>
            ) : (
              <>
                <DownloadCloud className="w-4 h-4 mr-2" />
                Download QR
              </>
            )}
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="border-2 border-white/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-2xl">
              <CardHeader className="border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-accent">
                      <QrCode className="w-5 h-5 text-white" />
                    </div>
                    Live Preview
                  </CardTitle>
                  <Badge variant="outline" className="bg-primary/5">
                    {customization.size}px
                  </Badge>
                </div>
                <CardDescription>
                  Real-time preview of your customized QR code
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div 
                  ref={qrContainerRef}
                  className="relative aspect-square rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white p-8 flex items-center justify-center shadow-inner group"
                  style={{ backgroundColor: customization.bgColor }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={customization.fgColor + customization.bgColor + customization.size + customization.level}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <QRCode
                        value={qrValue}
                        size={customization.size}
                        bgColor={customization.bgColor}
                        fgColor={customization.fgColor}
                        level={customization.level}
                      />
                    </motion.div>
                  </AnimatePresence>

                  <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                    {customization.size}px
                  </div>
                </div>

                <div className="space-y-4 mt-6">
                  <div className="space-y-3">
                    <Label className="font-medium">Short URL</Label>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 p-3 rounded-lg bg-gradient-to-r from-muted/50 to-muted/30 border border-border/50 font-mono text-sm truncate">
                        {qrValue}
                      </div>
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={copyShortUrl}
                        className="hover:bg-primary/10 hover:border-primary/50"
                      >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="outline" 
                            className="h-auto py-4 flex-col gap-2 hover:border-primary hover:bg-primary/5 transition-all group"
                            onClick={downloadQRCode}
                            disabled={downloading}
                          >
                            <div className="p-2 rounded-lg bg-gradient-to-r from-green-500/10 to-green-500/5 group-hover:scale-110 transition-transform">
                              {downloading ? (
                                <RotateCw className="w-5 h-5 text-green-500 animate-spin" />
                              ) : (
                                <Download className="w-5 h-5 text-green-500" />
                              )}
                            </div>
                            <span className="text-sm font-medium">Download</span>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Download as PNG</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="outline" 
                            className="h-auto py-4 flex-col gap-2 hover:border-primary hover:bg-primary/5 transition-all group"
                            onClick={copyQRAsImage}
                            disabled={downloading}
                          >
                            <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500/10 to-blue-500/5 group-hover:scale-110 transition-transform">
                              {copied ? (
                                <Check className="w-5 h-5 text-green-500" />
                              ) : (
                                <Copy className="w-5 h-5 text-blue-500" />
                              )}
                            </div>
                            <span className="text-sm font-medium">Copy Image</span>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Copy to clipboard</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="outline" 
                            className="h-auto py-4 flex-col gap-2 hover:border-primary hover:bg-primary/5 transition-all group"
                            onClick={shareQRCode}
                          >
                            <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-500/5 group-hover:scale-110 transition-transform">
                              <Share2 className="w-5 h-5 text-purple-500" />
                            </div>
                            <span className="text-sm font-medium">Share</span>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Share QR code</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <Card className="border-2 border-white/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-2xl">
              <CardHeader className="border-b border-gray-200 dark:border-gray-800">
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-accent/20 to-accent/10">
                    <Brush className="w-5 h-5 text-accent" />
                  </div>
                  Customize
                </CardTitle>
                <CardDescription>
                  Adjust QR code appearance
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-6">
                {/* Horizontal Tabs */}
                <Tabs defaultValue="colors" className="w-full">
                  <TabsList className="w-full grid grid-cols-3 mb-6">
                    <TabsTrigger value="colors">Colors</TabsTrigger>
                    <TabsTrigger value="size">Size</TabsTrigger>
                    <TabsTrigger value="error">Error</TabsTrigger>
                  </TabsList>

                  {/* Colors Tab */}
                  <TabsContent value="colors" className="space-y-6">
                    <div>
                      <Label className="text-sm mb-3 block">Quick Colors</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {colorPresets.map((preset, index) => (
                          <TooltipProvider key={index}>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="outline"
                                  className="h-auto py-2 px-1 flex-col gap-1"
                                  onClick={() => setCustomization(prev => ({
                                    ...prev,
                                    fgColor: preset.fg,
                                    bgColor: preset.bg
                                  }))}
                                >
                                  <div className="flex gap-1">
                                    <div 
                                      className="w-3 h-3 rounded-full border border-gray-200"
                                      style={{ backgroundColor: preset.fg }}
                                    />
                                    <div 
                                      className="w-3 h-3 rounded-full border border-gray-200"
                                      style={{ backgroundColor: preset.bg }}
                                    />
                                  </div>
                                  <span className="text-[10px]">{preset.name}</span>
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>{preset.name}</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm">Foreground Color</Label>
                        <div className="flex items-center gap-3 mt-2">
                          <div 
                            className="w-12 h-12 rounded-lg border-2 border-border cursor-pointer overflow-hidden shadow-inner"
                            style={{ backgroundColor: customization.fgColor }}
                          >
                            <input
                              type="color"
                              value={customization.fgColor}
                              onChange={(e) => setCustomization(prev => ({ ...prev, fgColor: e.target.value }))}
                              className="w-full h-full cursor-pointer opacity-0"
                            />
                          </div>
                          <Input
                            value={customization.fgColor}
                            onChange={(e) => setCustomization(prev => ({ ...prev, fgColor: e.target.value }))}
                            className="font-mono text-sm"
                            placeholder="#000000"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm">Background Color</Label>
                        <div className="flex items-center gap-3 mt-2">
                          <div 
                            className="w-12 h-12 rounded-lg border-2 border-border cursor-pointer overflow-hidden shadow-inner"
                            style={{ backgroundColor: customization.bgColor }}
                          >
                            <input
                              type="color"
                              value={customization.bgColor}
                              onChange={(e) => setCustomization(prev => ({ ...prev, bgColor: e.target.value }))}
                              className="w-full h-full cursor-pointer opacity-0"
                            />
                          </div>
                          <Input
                            value={customization.bgColor}
                            onChange={(e) => setCustomization(prev => ({ ...prev, bgColor: e.target.value }))}
                            className="font-mono text-sm"
                            placeholder="#FFFFFF"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="space-y-0.5">
                        <Label className="text-sm">Gradient Effect</Label>
                        <p className="text-xs text-muted-foreground">
                          Apply gradient to QR code
                        </p>
                      </div>
                      <Switch
                        checked={customization.gradient}
                        onCheckedChange={(checked) => 
                          setCustomization(prev => ({ ...prev, gradient: checked }))
                        }
                      />
                    </div>

                    {customization.gradient && (
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label className="text-xs">From</Label>
                          <Input
                            type="color"
                            value={customization.gradientFrom}
                            onChange={(e) => setCustomization(prev => ({
                              ...prev,
                              gradientFrom: e.target.value
                            }))}
                            className="h-10"
                          />
                        </div>
                        <div>
                          <Label className="text-xs">To</Label>
                          <Input
                            type="color"
                            value={customization.gradientTo}
                            onChange={(e) => setCustomization(prev => ({
                              ...prev,
                              gradientTo: e.target.value
                            }))}
                            className="h-10"
                          />
                        </div>
                      </div>
                    )}
                  </TabsContent>

                  {/* Size Tab */}
                  <TabsContent value="size" className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <Label>QR Code Size</Label>
                        <Badge variant="outline">{customization.size}px</Badge>
                      </div>
                      <Slider
                        value={[customization.size]}
                        min={128}
                        max={512}
                        step={32}
                        onValueChange={([value]) => setCustomization(prev => ({ ...prev, size: value }))}
                      />
                      <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                        <span>Small</span>
                        <span>Medium</span>
                        <span>Large</span>
                        <span>XL</span>
                      </div>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-4 gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCustomization(prev => ({ ...prev, size: 128 }))}
                      >
                        <ZoomOut className="w-3 h-3 mr-1" />
                        128px
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCustomization(prev => ({ ...prev, size: 256 }))}
                      >
                        256px
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCustomization(prev => ({ ...prev, size: 384 }))}
                      >
                        384px
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCustomization(prev => ({ ...prev, size: 512 }))}
                      >
                        <ZoomIn className="w-3 h-3 mr-1" />
                        512px
                      </Button>
                    </div>
                  </TabsContent>

                  {/* Error Correction Tab */}
                  <TabsContent value="error" className="space-y-6">
                    <div className="grid grid-cols-2 gap-3">
                      {errorLevels.map((level) => (
                        <Button
                          key={level.level}
                          variant={customization.level === level.level ? "default" : "outline"}
                          className="h-auto py-4 flex-col gap-2"
                          onClick={() => setCustomization(prev => ({ ...prev, level: level.level }))}
                        >
                          <span className="text-2xl">{level.icon}</span>
                          <div className="text-center">
                            <p className="font-bold">{level.level}</p>
                            <p className="text-xs text-muted-foreground">{level.name}</p>
                          </div>
                        </Button>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground text-center">
                      {errorLevels.find(l => l.level === customization.level)?.desc}
                    </p>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <Card className="border-2 border-white/50 dark:border-gray-800/50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 rounded-lg bg-primary/5">
                    <p className="text-2xl font-bold text-primary">
                      {selectedUrl?.totalClicks || 0}
                    </p>
                    <p className="text-xs text-muted-foreground">Total Scans</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-primary/5">
                    <p className="text-2xl font-bold text-primary">
                      {selectedUrl?.clicks24h || 0}
                    </p>
                    <p className="text-xs text-muted-foreground">Last 24h</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}