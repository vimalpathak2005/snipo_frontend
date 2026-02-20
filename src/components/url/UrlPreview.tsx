// src/components/url/UrlPreview.tsx
interface UrlPreviewProps {
  url: string;
  maxLength?: number;
}

export function UrlPreview({ url, maxLength = 50 }: UrlPreviewProps) {
  const getDisplayUrl = (url: string) => {
    try {
      const urlObj = new URL(url);
      return urlObj.hostname + urlObj.pathname;
    } catch {
      return url;
    }
  };

  const displayUrl = getDisplayUrl(url);
  
  return (
    <div className="group relative">
      <p 
        className="text-sm text-muted-foreground truncate cursor-help"
        title={url}
      >
        {displayUrl.length > maxLength 
          ? displayUrl.substring(0, maxLength) + '...'
          : displayUrl
        }
      </p>
      <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block bg-popover text-popover-foreground text-xs rounded-md p-2 z-50 max-w-xs break-all shadow-md border">
        {url}
        <div className="absolute top-full left-4 -mt-1 border-4 border-transparent border-t-popover"></div>
      </div>
    </div>
  );
}