import { useState, useCallback } from 'react';
import { ShortenedLink } from '@/types/link';
import { mockLinks } from '@/lib/mockData';
import { nanoid } from 'nanoid';

export function useLinks() {
  const [links, setLinks] = useState<ShortenedLink[]>(mockLinks);
  const [isLoading, setIsLoading] = useState(false);

  const createLink = useCallback(async (originalUrl: string, alias?: string) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const shortCode = alias || nanoid(7);
    const newLink: ShortenedLink = {
      id: nanoid(),
      originalUrl,
      shortCode,
      shortUrl: `https://snip.ly/${shortCode}`,
      alias: alias || undefined,
      createdAt: new Date(),
      isActive: true,
      clicks: 0,
      qrScans: 0,
    };
    
    setLinks(prev => [newLink, ...prev]);
    setIsLoading(false);
    
    return newLink;
  }, []);

  const toggleLinkStatus = useCallback((linkId: string) => {
    setLinks(prev => 
      prev.map(link => 
        link.id === linkId ? { ...link, isActive: !link.isActive } : link
      )
    );
  }, []);

  const deleteLink = useCallback((linkId: string) => {
    setLinks(prev => prev.filter(link => link.id !== linkId));
  }, []);

  const copyToClipboard = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      console.error('Failed to copy:', err);
      return false;
    }
  }, []);

  return {
    links,
    isLoading,
    createLink,
    toggleLinkStatus,
    deleteLink,
    copyToClipboard,
  };
}
