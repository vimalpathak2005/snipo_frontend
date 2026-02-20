import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, Calendar, Tag, Shield, Clock, ExternalLink } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

interface UrlAnalyticsHeaderProps {
  data: {
    id: string;
    originalUrl: string;
    shortUrl: string;
    shortCode: string;
    title: string;
    tags: string[];
    createdAt: string;
    expiresAt: string | null;
    isActive: boolean;
    isCustom: boolean;
  };
}

export const UrlAnalyticsHeader: React.FC<UrlAnalyticsHeaderProps> = ({ data }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(data.shortUrl);
    toast({
      title: "Copied!",
      description: "Short URL copied to clipboard",
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-primary/10">
      <CardHeader>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-2xl">{data.title || 'Untitled Link'}</CardTitle>
            <p className="text-muted-foreground text-sm mt-1 truncate">
              {data.originalUrl}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={copyToClipboard}>
              <Copy className="mr-2 h-4 w-4" />
              Copy
            </Button>
            <Button variant="secondary" size="sm" asChild>
              <a href={data.shortUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Visit
              </a>
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Created</span>
            </div>
            <p className="font-medium">{formatDate(data.createdAt)}</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Tag className="h-4 w-4" />
              <span>Short Code</span>
            </div>
            <p className="font-mono font-medium">/{data.shortCode}</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4" />
              <span>Status</span>
            </div>
            <Badge variant={data.isActive ? "default" : "secondary"}>
              {data.isActive ? 'Active' : 'Inactive'}
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Expires</span>
            </div>
            <p className="font-medium">
              {data.expiresAt ? formatDate(data.expiresAt) : 'Never'}
            </p>
          </div>
        </div>

        {data.tags && data.tags.length > 0 && (
          <div className="flex items-center gap-2 mt-4">
            <span className="text-sm text-muted-foreground">Tags:</span>
            <div className="flex flex-wrap gap-2">
              {data.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default UrlAnalyticsHeader;