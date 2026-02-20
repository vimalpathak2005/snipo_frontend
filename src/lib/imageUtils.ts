// src/lib/imageUtils.ts
export const getSafeImageUrl = (image: any, type: 'profile' | 'gallery' | 'logo' = 'profile'): string => {
  const fallbacks = {
    profile: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    gallery: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop',
    logo: 'https://via.placeholder.com/100x100?text=LOGO'
  };

  if (!image) return fallbacks[type];

  // Handle string URLs
  if (typeof image === 'string') {
    const url = image.trim();
    
    // Already valid URL
    if (url.startsWith('http')) return url;
    if (url.startsWith('//')) return `https:${url}`;
    if (url.startsWith('/')) return `${window.location.origin}${url}`;
    
    // Might be a base64 or data URL
    if (url.startsWith('data:')) return url;
    
    return fallbacks[type];
  }

  // Handle image objects
  if (typeof image === 'object') {
    if (image.url) return getSafeImageUrl(image.url, type);
    if (image.src) return getSafeImageUrl(image.src, type);
    if (image.profile_image) return getSafeImageUrl(image.profile_image, type);
  }

  return fallbacks[type];
};

export const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>, fallbackType: 'profile' | 'gallery' | 'logo' = 'profile') => {
  const fallbacks = {
    profile: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    gallery: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop',
    logo: 'https://via.placeholder.com/100x100?text=LOGO'
  };
  e.currentTarget.src = fallbacks[fallbackType];
  e.currentTarget.onerror = null; // Prevent infinite loop
};