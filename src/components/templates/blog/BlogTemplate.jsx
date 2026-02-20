// src/components/templates/blog/BlogTemplate.jsx - COMPLETELY REDESIGNED
import React, { useState, useEffect, useRef } from 'react';
import {
  Menu, Search, ChevronRight, Clock, Calendar, User,
  Heart, MessageCircle, Share2, Bookmark, Eye,
  ArrowLeft, ArrowRight, X, Sun, Moon,
  Mail, Tag, ChevronDown, ChevronUp,
  Sparkles, Star, Download,
  CheckCircle, AlertCircle,
  Home, BookOpen, Loader,
  Github, Twitter, Linkedin, Facebook,
  Instagram, Youtube, TrendingUp,
  Filter, Layout, Grid3X3, List,
  ArrowUp, Maximize2, Minimize2
} from 'lucide-react';
import { blogAPI } from '../../../lib/api';
import { useParams } from 'react-router-dom';

// ========== THEME SYSTEM ==========
const THEMES = {
  light: {
    id: 'light',
    name: 'Light',
    colors: {
      primary: '#7C3AED',
      secondary: '#8B5CF6',
      accent: '#F59E0B',
      background: '#FFFFFF',
      surface: '#F9FAFB',
      card: '#FFFFFF',
      text: '#1F2937',
      textSecondary: '#6B7280',
      textMuted: '#9CA3AF',
      border: '#E5E7EB',
      borderLight: '#F3F4F6',
      success: '#10B981',
      error: '#EF4444',
      warning: '#F59E0B',
      info: '#3B82F6'
    },
    gradients: {
      primary: 'from-purple-600 to-purple-400',
      secondary: 'from-purple-400 to-pink-400',
      accent: 'from-amber-400 to-orange-400'
    }
  },
  dark: {
    id: 'dark',
    name: 'Dark',
    colors: {
      primary: '#8B5CF6',
      secondary: '#A78BFA',
      accent: '#FBBF24',
      background: '#0B1120',
      surface: '#1E293B',
      card: '#1E293B',
      text: '#F1F5F9',
      textSecondary: '#94A3B8',
      textMuted: '#64748B',
      border: '#334155',
      borderLight: '#1E293B',
      success: '#34D399',
      error: '#F87171',
      warning: '#FBBF24',
      info: '#60A5FA'
    },
    gradients: {
      primary: 'from-purple-500 to-purple-300',
      secondary: 'from-purple-400 to-pink-400',
      accent: 'from-amber-400 to-yellow-400'
    }
  }
};

// ========== HOOKS ==========
const useTheme = (darkMode) => {
  const theme = darkMode ? THEMES.dark : THEMES.light;
  
  const getColor = (key) => theme.colors[key] || theme.colors.text;
  const getGradient = (key) => theme.gradients[key] || theme.gradients.primary;
  
  return { theme: theme.colors, gradients: theme.gradients, getColor, getGradient };
};

const useWindowSize = () => {
  const [size, setSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
    isMobile: false,
    isTablet: false,
    isDesktop: true
  });

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setSize({
        width,
        height: window.innerHeight,
        isMobile: width < 640,
        isTablet: width >= 640 && width < 1024,
        isDesktop: width >= 1024
      });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
};

const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = useState('up');
  const [scrollY, setScrollY] = useState(0);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setScrollDirection('down');
      } else if (currentScrollY < lastScrollY.current) {
        setScrollDirection('up');
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { scrollDirection, scrollY };
};

// ========== UTILITIES ==========
const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

const formatReadingTime = (content) => {
  if (!content) return '1 min read';
  const words = content.split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  return `${minutes} min read`;
};

// ========== ANIMATION COMPONENTS ==========
const AnimatedSection = ({ children, className = '', delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transform transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const HoverScale = ({ children, className = '' }) => (
  <div className={`transform transition-all duration-300 hover:scale-105 hover:shadow-xl ${className}`}>
    {children}
  </div>
);

// ========== LOADING SKELETON ==========
const PostSkeleton = ({ theme, viewMode = 'grid' }) => {
  if (viewMode === 'list') {
    return (
      <div className="flex flex-col md:flex-row gap-4 p-4 rounded-xl animate-pulse" style={{ backgroundColor: theme.surface }}>
        <div className="md:w-48 h-48 rounded-lg" style={{ backgroundColor: theme.border }} />
        <div className="flex-1 space-y-3">
          <div className="h-4 w-24 rounded" style={{ backgroundColor: theme.border }} />
          <div className="h-6 w-3/4 rounded" style={{ backgroundColor: theme.border }} />
          <div className="h-4 w-full rounded" style={{ backgroundColor: theme.border }} />
          <div className="h-4 w-2/3 rounded" style={{ backgroundColor: theme.border }} />
          <div className="flex gap-2">
            <div className="h-8 w-8 rounded-full" style={{ backgroundColor: theme.border }} />
            <div className="h-8 w-24 rounded" style={{ backgroundColor: theme.border }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden animate-pulse" style={{ backgroundColor: theme.surface }}>
      <div className="h-48" style={{ backgroundColor: theme.border }} />
      <div className="p-4 space-y-3">
        <div className="h-4 w-20 rounded" style={{ backgroundColor: theme.border }} />
        <div className="h-6 w-3/4 rounded" style={{ backgroundColor: theme.border }} />
        <div className="h-4 w-full rounded" style={{ backgroundColor: theme.border }} />
        <div className="h-4 w-2/3 rounded" style={{ backgroundColor: theme.border }} />
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full" style={{ backgroundColor: theme.border }} />
            <div className="h-4 w-24 rounded" style={{ backgroundColor: theme.border }} />
          </div>
          <div className="h-4 w-16 rounded" style={{ backgroundColor: theme.border }} />
        </div>
      </div>
    </div>
  );
};

// ========== MAIN COMPONENT ==========
const BlogTemplate = ({ content = {}, customization = {}, isPreview = false, page }) => {
  const { pageId } = useParams();
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('latest');
  const [likedPosts, setLikedPosts] = useState([]);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Data states
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState(['All']);
  
  // Hooks
  const { theme, gradients, getColor } = useTheme(darkMode);
  const { width, isMobile, isTablet, isDesktop } = useWindowSize();
  const { scrollDirection, scrollY } = useScrollDirection();
  const searchInputRef = useRef(null);

  // Configuration from content
  const postsPerPage = content?.blog_posts?.posts_per_page || (isMobile ? 4 : 6);
  const showFeaturedImage = content?.blog_posts?.show_featured_image !== false;
  const showExcerpt = content?.blog_posts?.show_excerpt !== false;
  const showAuthor = content?.blog_posts?.show_author !== false;
  const showCategories = content?.blog_posts?.show_categories !== false;
  const blogTitle = content?.blog_header?.logo_text || 'Mindful Musings';
  const heroTitle = content?.blog_hero?.hero_title || 'Thoughts & Ideas';
  const heroSubtitle = content?.blog_hero?.hero_subtitle || 'Exploring ideas that matter';
  const heroImage = content?.blog_hero?.hero_image || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&h=400&fit=crop';
  const navItems = content?.blog_header?.nav_items || ['Home', 'Blog', 'About', 'Contact'];

  // Fetch posts
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const currentPageId = page?._id || page?.id || pageId;
        
        if (currentPageId) {
          const response = await blogAPI.getPublicPosts(currentPageId);
          
          if (response.success) {
            setPosts(response.posts);
            
            const uniqueCategories = ['All', ...new Set(
              response.posts
                .flatMap(post => post.categories || [])
                .filter(Boolean)
            )];
            setCategories(uniqueCategories);
          }
        }
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [page, pageId]);

  // Scroll to top button
  useEffect(() => {
    setShowScrollTop(scrollY > 500);
  }, [scrollY]);

  // Focus search input
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Filter and sort posts
  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.categories?.includes(selectedCategory);
    const matchesSearch = !searchQuery || 
      post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return (b.views || 0) - (a.views || 0);
      case 'trending':
        return ((b.views || 0) + (b.likes || 0)) - ((a.views || 0) + (a.likes || 0));
      default:
        return new Date(b.createdAt) - new Date(a.createdAt);
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedPosts.length / postsPerPage);
  const paginatedPosts = sortedPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  // Handlers
  const handleLike = (postId) => {
    setLikedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const handleNavClick = (item) => {
    if (item === 'Home') {
      setSelectedPost(null);
      setSelectedCategory('All');
      setCurrentPage(1);
    }
    setMobileMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Responsive classes
  const containerClass = isMobile ? 'px-4' : isTablet ? 'px-6' : 'px-8';
  const gridClass = isMobile 
    ? 'grid-cols-1' 
    : isTablet 
      ? viewMode === 'grid' ? 'grid-cols-2' : 'grid-cols-1'
      : viewMode === 'grid' ? 'grid-cols-3' : 'grid-cols-1 max-w-3xl mx-auto';

  return (
    <div 
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: theme.background, color: theme.text }}
    >
      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
          <div 
            className="w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden"
            style={{ backgroundColor: theme.card }}
          >
            <div className="p-4 border-b flex items-center gap-3" style={{ borderColor: theme.border }}>
              <Search className="w-5 h-5" style={{ color: theme.textSecondary }} />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="flex-1 outline-none text-lg bg-transparent"
                style={{ color: theme.text }}
              />
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                className="p-2 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {searchQuery && (
              <div className="max-h-96 overflow-y-auto p-4">
                {filteredPosts.length === 0 ? (
                  <p className="text-center py-8" style={{ color: theme.textSecondary }}>
                    No articles found
                  </p>
                ) : (
                  filteredPosts.map(post => (
                    <button
                      key={post._id}
                      onClick={() => {
                        setSelectedPost(post);
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="w-full text-left p-3 rounded-lg mb-2 transition-all hover:translate-x-1"
                      style={{ 
                        backgroundColor: 'transparent',
                        ':hover': { backgroundColor: theme.surface }
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = theme.surface}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <h4 className="font-medium" style={{ color: theme.text }}>{post.title}</h4>
                      <p className="text-sm" style={{ color: theme.textSecondary }}>
                        {post.excerpt?.substring(0, 100)}...
                      </p>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Header */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrollDirection === 'down' && scrollY > 100 ? '-translate-y-full' : 'translate-y-0'
        }`}
        style={{ 
          backgroundColor: `${theme.background}CC`,
          backdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${theme.border}`
        }}
      >
        <nav className={`max-w-7xl mx-auto ${containerClass}`}>
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <button 
              onClick={() => handleNavClick('Home')}
              className="text-xl sm:text-2xl font-bold transition-all hover:scale-105"
              style={{ color: theme.primary }}
            >
              {isMobile && blogTitle.length > 15 ? `${blogTitle.substring(0, 12)}...` : blogTitle}
            </button>

            {/* Desktop Navigation */}
            {!isMobile && (
              <div className="flex items-center gap-6">
                {navItems.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleNavClick(item)}
                    className="text-sm font-medium transition-all hover:scale-105 relative group"
                    style={{ color: theme.text }}
                  >
                    {item}
                    <span 
                      className="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300"
                      style={{ backgroundColor: theme.primary }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg transition-all hover:scale-110"
                style={{ ':hover': { backgroundColor: theme.surface } }}
                aria-label="Search"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg transition-all hover:scale-110"
                style={{ ':hover': { backgroundColor: theme.surface } }}
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
              </button>

              {isMobile && (
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 rounded-lg transition-all hover:scale-110"
                  style={{ ':hover': { backgroundColor: theme.surface } }}
                  aria-label="Menu"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobile && mobileMenuOpen && (
            <div className="py-4 border-t animate-slideDown" style={{ borderColor: theme.border }}>
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => handleNavClick(item)}
                  className="block w-full text-left py-3 text-sm font-medium transition-all hover:translate-x-2"
                  style={{ color: theme.text }}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className={`max-w-7xl mx-auto ${containerClass} py-6 sm:py-8 md:py-12`}>
        {!selectedPost ? (
          <>
            {/* Hero Section - Simplified on mobile */}
            <AnimatedSection>
              <div className="relative rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden mb-6 sm:mb-8 md:mb-12">
                <div className={`absolute inset-0 bg-gradient-to-r ${
                  darkMode ? 'from-black/90 via-black/70' : 'from-black/70 via-black/50'
                } to-transparent`} />
                
                <img 
                  src={heroImage}
                  alt="Hero"
                  className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover"
                />
                
                <div className="absolute inset-0 flex items-center">
                  <div className="p-4 sm:p-6 md:p-10 max-w-2xl">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 text-white">
                      {heroTitle}
                    </h1>
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200">
                      {heroSubtitle}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Controls */}
            <AnimatedSection delay={100}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
                {/* Categories - Horizontal scroll on mobile */}
                {categories.length > 1 && (
                  <div className="w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
                    <div className="flex gap-2 min-w-max sm:min-w-0">
                      {categories.map(category => (
                        <button
                          key={category}
                          onClick={() => {
                            setSelectedCategory(category);
                            setCurrentPage(1);
                          }}
                          className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                            selectedCategory === category ? 'text-white' : ''
                          }`}
                          style={{
                            backgroundColor: selectedCategory === category ? theme.primary : theme.surface,
                            color: selectedCategory === category ? 'white' : theme.text
                          }}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Controls */}
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm border focus:outline-none focus:ring-2"
                    style={{ 
                      borderColor: theme.border,
                      backgroundColor: theme.surface,
                      color: theme.text
                    }}
                  >
                    <option value="latest">Latest</option>
                    <option value="popular">Popular</option>
                    <option value="trending">Trending</option>
                  </select>

                  {!isMobile && (
                    <div className="flex items-center gap-1 border rounded-lg p-1" style={{ borderColor: theme.border }}>
                      <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded transition-all ${
                          viewMode === 'grid' ? 'bg-gray-100 dark:bg-gray-700' : ''
                        }`}
                      >
                        <Grid3X3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded transition-all ${
                          viewMode === 'list' ? 'bg-gray-100 dark:bg-gray-700' : ''
                        }`}
                      >
                        <List className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </AnimatedSection>

            {/* Posts Grid */}
            {loading ? (
              <div className={`grid ${gridClass} gap-4 sm:gap-6 md:gap-8`}>
                {[...Array(postsPerPage)].map((_, i) => (
                  <PostSkeleton key={i} theme={theme} viewMode={viewMode} />
                ))}
              </div>
            ) : paginatedPosts.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg sm:text-xl font-medium mb-2">No posts found</h3>
                <p className="text-sm sm:text-base" style={{ color: theme.textSecondary }}>
                  {searchQuery ? 'Try a different search term' : 'Check back later for new content!'}
                </p>
              </div>
            ) : (
              <div className={`grid ${gridClass} gap-4 sm:gap-6 md:gap-8`}>
                {paginatedPosts.map((post, index) => (
                  <AnimatedSection key={post._id} delay={index * 50}>
                    <HoverScale>
                      <article
                        className="rounded-xl overflow-hidden cursor-pointer border transition-all h-full flex flex-col"
                        style={{ 
                          borderColor: theme.border,
                          backgroundColor: theme.card 
                        }}
                        onClick={() => setSelectedPost(post)}
                      >
                        {/* Image */}
                        {showFeaturedImage && post.featuredImage?.url && (
                          <div className="relative aspect-video overflow-hidden">
                            <img 
                              src={post.featuredImage.url} 
                              alt={post.title}
                              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                            />
                          </div>
                        )}

                        {/* Content */}
                        <div className="p-3 sm:p-4 md:p-5 flex-1 flex flex-col">
                          {/* Category */}
                          {showCategories && post.categories?.[0] && (
                            <div className="flex items-center gap-2 mb-2">
                              <span 
                                className="px-2 py-0.5 text-xs rounded-full"
                                style={{ 
                                  backgroundColor: `${theme.primary}20`,
                                  color: theme.primary
                                }}
                              >
                                {post.categories[0]}
                              </span>
                              <span className="text-xs flex items-center gap-1" style={{ color: theme.textSecondary }}>
                                <Clock className="w-3 h-3" />
                                {formatReadingTime(post.content)}
                              </span>
                            </div>
                          )}

                          {/* Title */}
                          <h3 className="text-base sm:text-lg font-semibold mb-2 line-clamp-2">
                            {post.title}
                          </h3>

                          {/* Excerpt */}
                          {showExcerpt && post.excerpt && (
                            <p className="text-xs sm:text-sm mb-3 line-clamp-2 flex-1" style={{ color: theme.textSecondary }}>
                              {post.excerpt}
                            </p>
                          )}

                          {/* Meta */}
                          <div className="flex items-center justify-between mt-auto pt-2 border-t" style={{ borderColor: theme.borderLight }}>
                            <div className="flex items-center gap-2">
                              {showAuthor && (
                                <div 
                                  className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                                  style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
                                >
                                  {post.author?.charAt(0) || 'A'}
                                </div>
                              )}
                              <div>
                                <p className="text-xs font-medium">{post.author || 'Admin'}</p>
                                <p className="text-xs" style={{ color: theme.textSecondary }}>
                                  {formatDate(post.createdAt)}
                                </p>
                              </div>
                            </div>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleLike(post._id);
                              }}
                              className="flex items-center gap-1 text-xs transition-all hover:scale-110"
                            >
                              <Heart 
                                className={`w-3 h-3 sm:w-4 sm:h-4 ${
                                  likedPosts.includes(post._id) ? 'fill-red-500 text-red-500' : ''
                                }`} 
                              />
                              <span>{(post.likes || 0) + (likedPosts.includes(post._id) ? 1 : 0)}</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    </HoverScale>
                  </AnimatedSection>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <AnimatedSection delay={200}>
                <div className="flex justify-center mt-6 sm:mt-8 md:mt-12">
                  <nav className="flex items-center gap-1 sm:gap-2">
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="p-1.5 sm:p-2 rounded-lg border disabled:opacity-50 transition-all hover:scale-110"
                      style={{ borderColor: theme.border }}
                    >
                      <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                    
                    {[...Array(Math.min(totalPages, isMobile ? 3 : 5))].map((_, i) => {
                      let pageNum;
                      if (isMobile) {
                        if (totalPages <= 3) {
                          pageNum = i + 1;
                        } else if (currentPage <= 2) {
                          pageNum = i + 1;
                        } else if (currentPage >= totalPages - 1) {
                          pageNum = totalPages - 2 + i;
                        } else {
                          pageNum = currentPage - 1 + i;
                        }
                      } else {
                        pageNum = i + 1;
                      }
                      
                      return (
                        <button
                          key={i}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg text-xs sm:text-sm transition-all hover:scale-110 ${
                            currentPage === pageNum ? 'text-white' : ''
                          }`}
                          style={{
                            backgroundColor: currentPage === pageNum ? theme.primary : 'transparent',
                            color: currentPage === pageNum ? 'white' : theme.text
                          }}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                    
                    <button
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="p-1.5 sm:p-2 rounded-lg border disabled:opacity-50 transition-all hover:scale-110"
                      style={{ borderColor: theme.border }}
                    >
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </nav>
                </div>
              </AnimatedSection>
            )}
          </>
        ) : (
          /* Single Post View */
          <div className="max-w-3xl mx-auto">
            <button
              onClick={() => setSelectedPost(null)}
              className="flex items-center gap-2 mb-4 sm:mb-6 transition-all hover:translate-x-[-4px] group"
              style={{ color: theme.primary }}
            >
              <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4 transition-transform group-hover:-translate-x-1" />
              <span className="text-sm sm:text-base">Back to all posts</span>
            </button>

            <article>
              {/* Header */}
              <AnimatedSection>
                <header className="mb-6 sm:mb-8">
                  {showCategories && selectedPost.categories?.[0] && (
                    <span 
                      className="inline-block px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm mb-3"
                      style={{ 
                        backgroundColor: `${theme.primary}20`,
                        color: theme.primary
                      }}
                    >
                      {selectedPost.categories[0]}
                    </span>
                  )}

                  <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
                    {selectedPost.title}
                  </h1>

                  <div className="flex items-center gap-3 sm:gap-4">
                    <div 
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white text-sm sm:text-lg font-bold"
                      style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})` }}
                    >
                      {selectedPost.author?.charAt(0) || 'A'}
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-semibold">{selectedPost.author || 'Admin'}</p>
                      <div className="flex items-center gap-2 text-xs sm:text-sm" style={{ color: theme.textSecondary }}>
                        <Calendar className="w-3 h-3" />
                        {formatDate(selectedPost.createdAt)}
                        <Eye className="w-3 h-3 ml-2" />
                        {selectedPost.views || 0} views
                      </div>
                    </div>
                  </div>
                </header>
              </AnimatedSection>

              {/* Featured Image */}
              {showFeaturedImage && selectedPost.featuredImage?.url && (
                <AnimatedSection delay={100}>
                  <div className="rounded-lg sm:rounded-xl overflow-hidden mb-6 sm:mb-8">
                    <img 
                      src={selectedPost.featuredImage.url} 
                      alt={selectedPost.title}
                      className="w-full h-auto"
                    />
                  </div>
                </AnimatedSection>
              )}

              {/* Content */}
              <AnimatedSection delay={200}>
                <div 
                  className="prose prose-sm sm:prose-base max-w-none"
                  style={{ color: theme.text }}
                  dangerouslySetInnerHTML={{ __html: selectedPost.content || '<p>No content available</p>' }}
                />
              </AnimatedSection>

              {/* Footer */}
              <AnimatedSection delay={300}>
                <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t" style={{ borderColor: theme.border }}>
                  <div className="flex flex-wrap justify-between items-center gap-4">
                    {selectedPost.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {selectedPost.tags.map(tag => (
                          <span
                            key={tag}
                            className="px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm"
                            style={{ 
                              backgroundColor: `${theme.primary}10`,
                              color: theme.primary
                            }}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleLike(selectedPost._id)}
                        className="p-1.5 sm:p-2 rounded-lg border transition-all hover:scale-110"
                        style={{ borderColor: theme.border }}
                      >
                        <Heart 
                          className={`w-4 h-4 sm:w-5 sm:h-5 ${
                            likedPosts.includes(selectedPost._id) ? 'fill-red-500 text-red-500' : ''
                          }`} 
                        />
                      </button>
                      <button
                        className="p-1.5 sm:p-2 rounded-lg border transition-all hover:scale-110"
                        style={{ borderColor: theme.border }}
                      >
                        <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </article>
          </div>
        )}
      </main>

      {/* Newsletter - Responsive */}
      {!selectedPost && !loading && posts.length > 0 && (
        <AnimatedSection>
          <section className="border-t" style={{ borderColor: theme.border }}>
            <div className={`max-w-7xl mx-auto ${containerClass} py-8 sm:py-12 md:py-16`}>
              <div className="max-w-2xl mx-auto text-center">
                <Mail className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mx-auto mb-4" style={{ color: theme.primary }} />
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3">
                  Never miss a post
                </h2>
                <p className="text-sm sm:text-base mb-4 sm:mb-6" style={{ color: theme.textSecondary }}>
                  Get the latest articles delivered straight to your inbox.
                </p>
                
                {subscribed ? (
                  <div 
                    className="p-3 sm:p-4 rounded-lg"
                    style={{ backgroundColor: `${theme.success}20` }}
                  >
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2" style={{ color: theme.success }} />
                    <p className="text-sm sm:text-base font-medium">Thanks for subscribing!</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 sm:gap-3 max-w-md mx-auto">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                      className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base rounded-lg border focus:outline-none focus:ring-2"
                      style={{ 
                        borderColor: theme.border,
                        backgroundColor: theme.surface,
                        color: theme.text
                      }}
                    />
                    <button
                      type="submit"
                      className="px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-white text-sm sm:text-base font-medium transition-all hover:scale-105"
                      style={{ 
                        background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`
                      }}
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        </AnimatedSection>
      )}

      {/* Footer */}
      <footer className="border-t" style={{ borderColor: theme.border }}>
        <div className={`max-w-7xl mx-auto ${containerClass} py-4 sm:py-6 md:py-8`}>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-xs sm:text-sm order-2 sm:order-1" style={{ color: theme.textSecondary }}>
              © {new Date().getFullYear()} {blogTitle}
            </p>
            
            <div className="flex items-center gap-3 sm:gap-4 order-1 sm:order-2">
              <a href="#" className="transition-all hover:scale-110" style={{ color: theme.textSecondary }}>
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="transition-all hover:scale-110" style={{ color: theme.textSecondary }}>
                <Github className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="transition-all hover:scale-110" style={{ color: theme.textSecondary }}>
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 p-2 sm:p-3 rounded-full shadow-lg transition-all hover:scale-110 z-50"
          style={{ backgroundColor: theme.primary, color: 'white' }}
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      )}

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default BlogTemplate;