// src/types/pages.ts
export interface Page {
  _id: string;
  userId: string;
  title: string;
  slug: string;
  shortId: string;
  templateId: string;
  content: {
    header?: {
      title?: string;
      subtitle?: string;
      image?: string;
    };
    posts?: Array<{
      title?: string;
      content?: string;
      excerpt?: string;
      image?: string;
      date?: string;
      category?: string;
      tags?: string[];
      likes?: number;
      comments?: number;
    }>;
    about?: {
      title?: string;
      content?: string;
      image?: string;
    };
    // Add other template-specific content types
    [key: string]: any;
  };
  settings: {
    theme: 'light' | 'dark' | 'auto';
    seo: {
      title: string;
      description: string;
      keywords: string[];
      image: string;
    };
    socialLinks: Array<{
      platform: string;
      url: string;
      icon: string;
    }>;
    header: {
      showLogo: boolean;
      showNav: boolean;
      sticky: boolean;
    };
    footer: {
      showCopyright: boolean;
      showLinks: boolean;
    };
    customCSS?: string;
    customJS?: string;
  };
  isPublished: boolean;
  views: number;
  lastViewedAt?: string;
  createdAt: string;
  updatedAt: string;
  template?: Template; // Include template data
}

export interface Template {
  _id: string;
  name: string;
  slug: string;
  description: string;
  category: 'portfolio' | 'bio' | 'product' | 'event' | 'blog';
  thumbnail: string;
  structure: {
    layout: string;
    sections: string[];
    components: string[];
  };
  defaultContent: Record<string, any>;
  components: string[];
  isActive: boolean;
  tags: string[];
}