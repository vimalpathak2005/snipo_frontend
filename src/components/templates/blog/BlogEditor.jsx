// src/components/templates/blog/BlogEditor.jsx - IMPROVED WITH DARK/LIGHT MODE
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import {
  Plus, Edit, Trash2, Search, X, Calendar,
  FileText, Save, Loader, Copy, Eye,
  Settings, ChevronDown, ChevronUp, Image as ImageIcon,
  Tag, Folder, Globe, Clock, User,
  CheckCircle, AlertCircle, RefreshCw,
  Moon, Sun, Layout, Grid3X3, List
} from 'lucide-react';
import { blogAPI } from '../../../lib/api';
import DynamicImageUpload from '../../ui/DynamicImageUpload';
import { cn } from '@/lib/utils';

// Custom hook for theme detection
const useTheme = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    checkTheme();

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          checkTheme();
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });

    const handleThemeChange = () => checkTheme();
    window.addEventListener('themechange', handleThemeChange);

    return () => {
      observer.disconnect();
      window.removeEventListener('themechange', handleThemeChange);
    };
  }, []);

  return isDark;
};

const BlogEditor = ({ content = {}, onContentChange }) => {
  const isDark = useTheme();
  const { pageId } = useParams();
  
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showPostEditor, setShowPostEditor] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [activeTab, setActiveTab] = useState('posts');
  const [stats, setStats] = useState({ total: 0, published: 0, draft: 0 });
  const [refreshing, setRefreshing] = useState(false);

  // Load posts
  useEffect(() => {
    if (pageId) {
      loadPosts();
    }
  }, [pageId]);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const response = await blogAPI.getPosts(pageId, { 
        status: filterStatus,
        search: searchQuery 
      });
      
      if (response.success) {
        setPosts(response.posts);
        
        // Calculate stats
        const published = response.posts.filter(p => p.status === 'published').length;
        const draft = response.posts.filter(p => p.status === 'draft').length;
        setStats({
          total: response.posts.length,
          published,
          draft
        });
      } else {
        toast.error('Failed to load posts');
      }
    } catch (error) {
      console.error('Load posts error:', error);
      toast.error('Error loading posts');
    } finally {
      setLoading(false);
    }
  };

  // Debounced search
  useEffect(() => {
    if (!pageId) return;
    const timer = setTimeout(() => {
      loadPosts();
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, filterStatus]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadPosts();
    setRefreshing(false);
    toast.success('Posts refreshed');
  };

  const handleSavePost = async (postData) => {
    console.log('📥 Saving post:', postData);
    
    try {
      let response;
      if (selectedPost) {
        response = await blogAPI.updatePost(selectedPost._id, postData);
      } else {
        response = await blogAPI.createPost(pageId, postData);
      }

      if (response.success) {
        toast.success(selectedPost ? 'Post updated!' : 'Post created!');
        await loadPosts();
        setShowPostEditor(false);
        setSelectedPost(null);
      } else {
        toast.error(response.error || 'Failed to save post');
      }
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Error saving post');
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) return;
    
    try {
      const response = await blogAPI.deletePost(postId);
      if (response.success) {
        toast.success('Post deleted successfully');
        await loadPosts();
      } else {
        toast.error(response.error || 'Failed to delete post');
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Error deleting post');
    }
  };

  const handleDuplicatePost = async (post) => {
    const duplicateData = {
      title: `${post.title} (Copy)`,
      excerpt: post.excerpt,
      content: post.content,
      featuredImage: post.featuredImage,
      categories: post.categories,
      tags: post.tags,
      status: 'draft'
    };

    try {
      const response = await blogAPI.createPost(pageId, duplicateData);
      if (response.success) {
        toast.success('Post duplicated successfully');
        await loadPosts();
      } else {
        toast.error(response.error || 'Failed to duplicate post');
      }
    } catch (error) {
      console.error('Duplicate error:', error);
      toast.error('Error duplicating post');
    }
  };

  const handleStatusChange = async (postId, newStatus) => {
    try {
      const post = posts.find(p => p._id === postId);
      if (!post) return;

      const response = await blogAPI.updatePost(postId, { ...post, status: newStatus });
      if (response.success) {
        toast.success(`Post ${newStatus === 'published' ? 'published' : 'unpublished'}`);
        await loadPosts();
      }
    } catch (error) {
      console.error('Status change error:', error);
      toast.error('Failed to update status');
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = searchQuery === '' || 
      post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || post.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Post Editor Modal */}
      {showPostEditor && (
        <PostEditorModal
          post={selectedPost}
          pageId={pageId}
          onSave={handleSavePost}
          onClose={() => {
            setShowPostEditor(false);
            setSelectedPost(null);
          }}
          isDark={isDark}
        />
      )}

      {/* Tabs */}
      <div className={cn(
        "rounded-xl border overflow-hidden",
        isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      )}>
        <div className={cn(
          "flex border-b overflow-x-auto scrollbar-hide",
          isDark ? "border-gray-700" : "border-gray-200"
        )}>
          <button
            onClick={() => setActiveTab('posts')}
            className={cn(
              "flex-1 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors",
              activeTab === 'posts'
                ? isDark
                  ? "text-purple-400 border-b-2 border-purple-400 bg-purple-900/20"
                  : "text-purple-600 border-b-2 border-purple-600 bg-purple-50"
                : isDark
                  ? "text-gray-400 hover:text-gray-200 hover:bg-gray-700"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            )}
          >
            <FileText className="w-4 h-4 inline mr-2" />
            Posts ({posts.length})
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={cn(
              "flex-1 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors",
              activeTab === 'settings'
                ? isDark
                  ? "text-purple-400 border-b-2 border-purple-400 bg-purple-900/20"
                  : "text-purple-600 border-b-2 border-purple-600 bg-purple-50"
                : isDark
                  ? "text-gray-400 hover:text-gray-200 hover:bg-gray-700"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            )}
          >
            <Settings className="w-4 h-4 inline mr-2" />
            Blog Settings
          </button>
        </div>

        <div className="p-4 md:p-5">
          {activeTab === 'posts' ? (
            <div className="space-y-4 md:space-y-6">
              {/* Header with actions */}
              <div className="flex flex-col sm:flex-row justify-between gap-3">
                <h2 className={cn(
                  "text-lg font-semibold",
                  isDark ? "text-white" : "text-gray-900"
                )}>Manage Posts</h2>
                <div className="flex gap-2">
                  <button
                    onClick={handleRefresh}
                    disabled={refreshing}
                    className={cn(
                      "px-3 py-2 border rounded-lg flex items-center gap-2 text-sm transition-colors",
                      isDark 
                        ? "border-gray-700 text-gray-300 hover:bg-gray-700" 
                        : "border-gray-300 text-gray-700 hover:bg-gray-50"
                    )}
                    title="Refresh"
                  >
                    <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                    <span className="hidden sm:inline">Refresh</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedPost(null);
                      setShowPostEditor(true);
                    }}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-2 text-sm transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    New Post
                  </button>
                </div>
              </div>

              {/* Search & Filter */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Search className={cn(
                    "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4",
                    isDark ? "text-gray-500" : "text-gray-400"
                  )} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search posts by title or excerpt..."
                    className={cn(
                      "w-full pl-10 pr-4 py-2 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm",
                      isDark 
                        ? "bg-gray-700 border-gray-600 text-white placeholder:text-gray-400" 
                        : "bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
                    )}
                  />
                </div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className={cn(
                    "w-full sm:w-40 px-3 py-2 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm",
                    isDark 
                      ? "bg-gray-700 border-gray-600 text-white" 
                      : "bg-white border-gray-300 text-gray-900"
                  )}
                >
                  <option value="all">All Status</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Total', value: stats.total, color: 'blue' },
                  { label: 'Published', value: stats.published, color: 'green' },
                  { label: 'Draft', value: stats.draft, color: 'yellow' }
                ].map((stat, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "p-3 rounded-lg border",
                      isDark ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-200"
                    )}
                  >
                    <p className={cn(
                      "text-xs",
                      isDark ? "text-gray-400" : "text-gray-500"
                    )}>{stat.label}</p>
                    <p className={cn(
                      "text-xl font-semibold",
                      isDark ? "text-white" : "text-gray-900"
                    )}>{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Posts List */}
              {loading ? (
                <div className="text-center py-12">
                  <Loader className={cn(
                    "w-8 h-8 animate-spin mx-auto",
                    isDark ? "text-purple-400" : "text-purple-600"
                  )} />
                  <p className={cn(
                    "mt-2",
                    isDark ? "text-gray-400" : "text-gray-500"
                  )}>Loading posts...</p>
                </div>
              ) : filteredPosts.length === 0 ? (
                <div className={cn(
                  "text-center py-12 rounded-lg",
                  isDark ? "bg-gray-700" : "bg-gray-50"
                )}>
                  <FileText className={cn(
                    "w-12 h-12 mx-auto mb-3",
                    isDark ? "text-gray-500" : "text-gray-400"
                  )} />
                  <p className={cn(
                    "font-medium",
                    isDark ? "text-gray-300" : "text-gray-600"
                  )}>No posts found</p>
                  <p className={cn(
                    "text-sm mt-1",
                    isDark ? "text-gray-400" : "text-gray-500"
                  )}>
                    {searchQuery || filterStatus !== 'all' 
                      ? 'Try adjusting your search or filters'
                      : 'Create your first post to get started'}
                  </p>
                  {(searchQuery || filterStatus !== 'all') && (
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setFilterStatus('all');
                      }}
                      className={cn(
                        "mt-4 text-sm",
                        isDark ? "text-purple-400 hover:text-purple-300" : "text-purple-600 hover:text-purple-700"
                      )}
                    >
                      Clear filters
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                  {filteredPosts.map(post => (
                    <PostCard
                      key={post._id}
                      post={post}
                      isDark={isDark}
                      onEdit={() => {
                        setSelectedPost(post);
                        setShowPostEditor(true);
                      }}
                      onDuplicate={() => handleDuplicatePost(post)}
                      onStatusChange={() => handleStatusChange(
                        post._id, 
                        post.status === 'published' ? 'draft' : 'published'
                      )}
                      onDelete={() => handleDeletePost(post._id)}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <BlogSettings
              content={content}
              onContentChange={onContentChange}
              pageId={pageId}
              isDark={isDark}
            />
          )}
        </div>
      </div>
    </div>
  );
};

// Post Card Component
const PostCard = ({ post, isDark, onEdit, onDuplicate, onStatusChange, onDelete }) => {
  return (
    <div className={cn(
      "border rounded-lg p-4 transition-all hover:shadow-md",
      isDark 
        ? "bg-gray-700 border-gray-600 hover:border-purple-500/50" 
        : "bg-white border-gray-200 hover:border-purple-300"
    )}>
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Featured Image */}
        {post.featuredImage?.url && (
          <img
            src={post.featuredImage.url}
            alt={post.title}
            className="w-full sm:w-24 h-32 sm:h-24 object-cover rounded-lg"
          />
        )}

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row justify-between gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h3 className={cn(
                  "font-semibold break-words",
                  isDark ? "text-white" : "text-gray-900"
                )}>
                  {post.title}
                </h3>
                <span className={cn(
                  "px-2 py-0.5 rounded-full text-xs whitespace-nowrap",
                  post.status === 'published'
                    ? isDark
                      ? "bg-green-500/20 text-green-300 border border-green-500/30"
                      : "bg-green-100 text-green-700 border border-green-200"
                    : isDark
                      ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                      : "bg-yellow-100 text-yellow-700 border border-yellow-200"
                )}>
                  {post.status}
                </span>
              </div>
              
              <p className={cn(
                "text-sm line-clamp-2 mb-2 break-words",
                isDark ? "text-gray-300" : "text-gray-600"
              )}>
                {post.excerpt || 'No excerpt'}
              </p>
              
              {/* Meta info */}
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className={cn(
                  "flex items-center gap-1",
                  isDark ? "text-gray-400" : "text-gray-500"
                )}>
                  <Calendar className="w-3 h-3" />
                  {new Date(post.createdAt).toLocaleDateString()}
                </span>
                <span className={cn(
                  "flex items-center gap-1",
                  isDark ? "text-gray-400" : "text-gray-500"
                )}>
                  <Eye className="w-3 h-3" />
                  {post.views || 0} views
                </span>
                {post.categories?.length > 0 && (
                  <span className={cn(
                    "flex items-center gap-1",
                    isDark ? "text-gray-400" : "text-gray-500"
                  )}>
                    <Folder className="w-3 h-3" />
                    {post.categories.join(', ')}
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex sm:flex-col gap-1 justify-end">
              <ActionButton
                onClick={onEdit}
                icon={Edit}
                label="Edit"
                isDark={isDark}
                color="blue"
              />
              
              <ActionButton
                onClick={onDuplicate}
                icon={Copy}
                label="Duplicate"
                isDark={isDark}
                color="purple"
              />
              
              <ActionButton
                onClick={onStatusChange}
                icon={post.status === 'published' ? Eye : CheckCircle}
                label={post.status === 'published' ? 'Unpublish' : 'Publish'}
                isDark={isDark}
                color={post.status === 'published' ? 'yellow' : 'green'}
              />
              
              <ActionButton
                onClick={onDelete}
                icon={Trash2}
                label="Delete"
                isDark={isDark}
                color="red"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Action Button Component
const ActionButton = ({ onClick, icon: Icon, label, isDark, color }) => {
  const colorClasses = {
    blue: isDark 
      ? 'hover:bg-blue-500/10 text-blue-400 hover:text-blue-300' 
      : 'hover:bg-blue-50 text-blue-600 hover:text-blue-700',
    purple: isDark 
      ? 'hover:bg-purple-500/10 text-purple-400 hover:text-purple-300' 
      : 'hover:bg-purple-50 text-purple-600 hover:text-purple-700',
    green: isDark 
      ? 'hover:bg-green-500/10 text-green-400 hover:text-green-300' 
      : 'hover:bg-green-50 text-green-600 hover:text-green-700',
    yellow: isDark 
      ? 'hover:bg-yellow-500/10 text-yellow-400 hover:text-yellow-300' 
      : 'hover:bg-yellow-50 text-yellow-600 hover:text-yellow-700',
    red: isDark 
      ? 'hover:bg-red-500/10 text-red-400 hover:text-red-300' 
      : 'hover:bg-red-50 text-red-600 hover:text-red-700',
    gray: isDark 
      ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-300' 
      : 'hover:bg-gray-100 text-gray-600 hover:text-gray-700'
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "p-2 rounded-lg transition-all",
        colorClasses[color] || colorClasses.gray
      )}
      title={label}
    >
      <Icon className="w-4 h-4" />
    </button>
  );
};

// Post Editor Modal - Full Featured with Dark Mode
const PostEditorModal = ({ post, pageId, onSave, onClose, isDark }) => {
  const [formData, setFormData] = useState({
    title: post?.title || '',
    excerpt: post?.excerpt || '',
    content: post?.content || '',
    featuredImage: { url: post?.featuredImage?.url || '' },
    categories: post?.categories || [],
    tags: post?.tags || [],
    status: post?.status || 'draft'
  });
  const [tagInput, setTagInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('write'); // 'write' or 'preview'

  const handleImageUpload = (url) => {
    let cleanUrl = url;
    if (typeof url === 'object') {
      cleanUrl = url.url || '';
    }
    cleanUrl = String(cleanUrl).replace('[object Object]', '');
    
    setFormData({
      ...formData,
      featuredImage: { url: cleanUrl }
    });
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tagInput.trim()]
      });
      setTagInput('');
    }
  };

  const removeTag = (tag) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(t => t !== tag)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      toast.error('Title is required');
      return;
    }

    const postToSave = {
      title: formData.title,
      content: formData.content || '',
      excerpt: formData.excerpt || '',
      featuredImage: formData.featuredImage?.url ? { url: formData.featuredImage.url } : { url: '' },
      categories: formData.categories || [],
      tags: formData.tags || [],
      status: formData.status || 'draft'
    };

    setSaving(true);
    try {
      await onSave(postToSave);
    } catch (error) {
      toast.error('Failed to save post');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 p-2 sm:p-4 overflow-y-auto">
      <div className={cn(
        "rounded-xl w-full max-w-4xl my-4 sm:my-8",
        isDark ? "bg-gray-800" : "bg-white"
      )}>
        {/* Header */}
        <div className={cn(
          "sticky top-0 border-b px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center rounded-t-xl z-10",
          isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
        )}>
          <h2 className={cn(
            "text-lg sm:text-xl font-semibold truncate pr-4",
            isDark ? "text-white" : "text-gray-900"
          )}>
            {post ? 'Edit Post' : 'Create New Post'}
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab(activeTab === 'write' ? 'preview' : 'write')}
              className={cn(
                "px-3 py-1.5 text-sm rounded-lg transition-colors",
                isDark 
                  ? "border border-gray-700 text-gray-300 hover:bg-gray-700" 
                  : "border border-gray-300 text-gray-700 hover:bg-gray-100"
              )}
            >
              {activeTab === 'write' ? 'Preview' : 'Write'}
            </button>
            <button 
              onClick={onClose} 
              className={cn(
                "p-2 rounded-lg transition-colors",
                isDark ? "hover:bg-gray-700" : "hover:bg-gray-100"
              )}
            >
              <X className={cn("w-5 h-5", isDark ? "text-gray-400" : "text-gray-600")} />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 max-h-[70vh] sm:max-h-[calc(90vh-120px)] overflow-y-auto">
            {/* Title */}
            <div className="space-y-1">
              <label className={cn(
                "block text-sm font-medium",
                isDark ? "text-gray-300" : "text-gray-700"
              )}>
                Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className={cn(
                  "w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-base",
                  isDark 
                    ? "bg-gray-700 border-gray-600 text-white placeholder:text-gray-400" 
                    : "bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
                )}
                placeholder="Enter post title"
                required
                autoFocus
              />
            </div>

            {/* Featured Image */}
            <div className="space-y-1">
              <label className={cn(
                "block text-sm font-medium",
                isDark ? "text-gray-300" : "text-gray-700"
              )}>Featured Image</label>
              <DynamicImageUpload
                value={formData.featuredImage?.url}
                onChange={handleImageUpload}
                onRemove={() => setFormData({
                  ...formData,
                  featuredImage: { url: '' }
                })}
                field={{
                  type: 'image',
                  label: 'Featured Image',
                  validation: { maxSize: 5 },
                  galleryOptions: { aspectRatio: '16:9' }
                }}
              />
            </div>

            {/* Content */}
            <div className="space-y-1">
              <label className={cn(
                "block text-sm font-medium",
                isDark ? "text-gray-300" : "text-gray-700"
              )}>Content</label>
              {activeTab === 'write' ? (
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={10}
                  className={cn(
                    "w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm font-mono",
                    isDark 
                      ? "bg-gray-700 border-gray-600 text-white placeholder:text-gray-400" 
                      : "bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
                  )}
                  placeholder="Write your post content here... (HTML supported)"
                />
              ) : (
                <div className={cn(
                  "border rounded-lg p-4 min-h-[200px] prose max-w-none overflow-auto",
                  isDark 
                    ? "bg-gray-700 border-gray-600 text-white" 
                    : "bg-white border-gray-200 text-gray-900"
                )}>
                  {formData.content ? (
                    <div dangerouslySetInnerHTML={{ __html: formData.content }} />
                  ) : (
                    <p className={isDark ? "text-gray-400" : "text-gray-400"}>No content to preview</p>
                  )}
                </div>
              )}
            </div>

            {/* Excerpt */}
            <div className="space-y-1">
              <label className={cn(
                "block text-sm font-medium",
                isDark ? "text-gray-300" : "text-gray-700"
              )}>Excerpt</label>
              <textarea
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                rows={3}
                className={cn(
                  "w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm",
                  isDark 
                    ? "bg-gray-700 border-gray-600 text-white placeholder:text-gray-400" 
                    : "bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
                )}
                placeholder="Brief summary (optional) - Will be shown in post listings"
              />
            </div>

            {/* Categories */}
            <div className="space-y-2">
              <label className={cn(
                "block text-sm font-medium",
                isDark ? "text-gray-300" : "text-gray-700"
              )}>Categories</label>
              <div className="flex flex-wrap gap-2">
                {['Technology', 'Lifestyle', 'Tutorial', 'News', 'Design', 'Productivity'].map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      const newCats = formData.categories.includes(cat)
                        ? formData.categories.filter(c => c !== cat)
                        : [...formData.categories, cat];
                      setFormData({ ...formData, categories: newCats });
                    }}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-sm transition-colors",
                      formData.categories.includes(cat)
                        ? "bg-purple-600 text-white"
                        : isDark
                          ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="space-y-2">
              <label className={cn(
                "block text-sm font-medium",
                isDark ? "text-gray-300" : "text-gray-700"
              )}>Tags</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {formData.tags.map(tag => (
                  <span
                    key={tag}
                    className={cn(
                      "px-2 py-1 rounded-full text-sm flex items-center gap-1",
                      isDark 
                        ? "bg-purple-900/30 text-purple-300" 
                        : "bg-purple-100 text-purple-700"
                    )}
                  >
                    #{tag}
                    <button type="button" onClick={() => removeTag(tag)} className="hover:text-red-600">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  className={cn(
                    "flex-1 px-3 py-2 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm",
                    isDark 
                      ? "bg-gray-700 border-gray-600 text-white placeholder:text-gray-400" 
                      : "bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
                  )}
                  placeholder="Add tag and press Enter"
                />
                <button 
                  type="button" 
                  onClick={addTag} 
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors",
                    isDark 
                      ? "bg-gray-700 text-gray-300 hover:bg-gray-600" 
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  )}
                >
                  Add Tag
                </button>
              </div>
            </div>

            {/* Status */}
            <div className="space-y-1">
              <label className={cn(
                "block text-sm font-medium",
                isDark ? "text-gray-300" : "text-gray-700"
              )}>Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className={cn(
                  "w-full px-3 py-2.5 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm",
                  isDark 
                    ? "bg-gray-700 border-gray-600 text-white" 
                    : "bg-white border-gray-300 text-gray-900"
                )}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className={cn(
            "sticky bottom-0 border-t px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row justify-end gap-2 sm:gap-3 rounded-b-xl",
            isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
          )}>
            <button 
              type="button" 
              onClick={onClose} 
              className={cn(
                "px-4 py-2.5 rounded-lg text-sm order-2 sm:order-1 transition-colors",
                isDark 
                  ? "hover:bg-gray-700 text-gray-300" 
                  : "hover:bg-gray-100 text-gray-700"
              )}
              disabled={saving}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 flex items-center justify-center gap-2 text-sm order-1 sm:order-2 transition-colors"
            >
              {saving ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  {post ? 'Update Post' : 'Publish Post'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Blog Settings Component with Dark Mode
const BlogSettings = ({ content, onContentChange, pageId, isDark }) => {
  const [saving, setSaving] = useState(false);

  const updateContent = (section, field, value) => {
    onContentChange({
      ...content,
      [section]: {
        ...(content[section] || {}),
        [field]: value
      }
    });
  };

  const getValue = (section, field, defaultValue = '') => {
    return content[section]?.[field] ?? defaultValue;
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    // Simulate save
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSaving(false);
    toast.success('Settings saved successfully');
  };

  return (
    <div className="space-y-6">
      {/* Header Settings */}
      <div className={cn(
        "rounded-lg border p-5",
        isDark ? "bg-gray-700 border-gray-600" : "bg-white border-gray-200"
      )}>
        <h3 className={cn(
          "text-lg font-semibold mb-4 flex items-center gap-2",
          isDark ? "text-white" : "text-gray-900"
        )}>
          <Globe className={cn("w-5 h-5", isDark ? "text-purple-400" : "text-purple-600")} />
          Header Settings
        </h3>
        <div className="space-y-4">
          <div>
            <label className={cn(
              "block text-sm font-medium mb-1",
              isDark ? "text-gray-300" : "text-gray-700"
            )}>Blog Title</label>
            <input
              type="text"
              value={getValue('blog_header', 'logo_text', 'My Blog')}
              onChange={(e) => updateContent('blog_header', 'logo_text', e.target.value)}
              className={cn(
                "w-full px-3 py-2 rounded-lg focus:ring-2 focus:ring-purple-500",
                isDark 
                  ? "bg-gray-600 border-gray-500 text-white placeholder:text-gray-400" 
                  : "bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
              )}
              placeholder="Enter blog title"
            />
          </div>

          <div>
            <label className={cn(
              "block text-sm font-medium mb-1",
              isDark ? "text-gray-300" : "text-gray-700"
            )}>Navigation Items</label>
            <input
              type="text"
              value={getValue('blog_header', 'nav_items', ['Home', 'Blog', 'About', 'Contact']).join(', ')}
              onChange={(e) => updateContent('blog_header', 'nav_items', 
                e.target.value.split(',').map(item => item.trim())
              )}
              className={cn(
                "w-full px-3 py-2 rounded-lg focus:ring-2 focus:ring-purple-500",
                isDark 
                  ? "bg-gray-600 border-gray-500 text-white placeholder:text-gray-400" 
                  : "bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
              )}
              placeholder="Home, Blog, About, Contact"
            />
            <p className={cn(
              "text-xs mt-1",
              isDark ? "text-gray-400" : "text-gray-500"
            )}>Comma-separated list</p>
          </div>

          <ToggleSetting
            label="Sticky Header"
            description="Keep header fixed at top"
            value={getValue('blog_header', 'sticky_header', true)}
            onChange={(value) => updateContent('blog_header', 'sticky_header', value)}
            isDark={isDark}
          />

          <ToggleSetting
            label="Show Search"
            description="Display search in header"
            value={getValue('blog_header', 'show_search', true)}
            onChange={(value) => updateContent('blog_header', 'show_search', value)}
            isDark={isDark}
          />
        </div>
      </div>

      {/* Hero Section */}
      <div className={cn(
        "rounded-lg border p-5",
        isDark ? "bg-gray-700 border-gray-600" : "bg-white border-gray-200"
      )}>
        <h3 className={cn(
          "text-lg font-semibold mb-4 flex items-center gap-2",
          isDark ? "text-white" : "text-gray-900"
        )}>
          <ImageIcon className={cn("w-5 h-5", isDark ? "text-purple-400" : "text-purple-600")} />
          Hero Section
        </h3>
        <div className="space-y-4">
          <div>
            <label className={cn(
              "block text-sm font-medium mb-1",
              isDark ? "text-gray-300" : "text-gray-700"
            )}>Hero Title</label>
            <input
              type="text"
              value={getValue('blog_hero', 'hero_title', 'Welcome to My Blog')}
              onChange={(e) => updateContent('blog_hero', 'hero_title', e.target.value)}
              className={cn(
                "w-full px-3 py-2 rounded-lg focus:ring-2 focus:ring-purple-500",
                isDark 
                  ? "bg-gray-600 border-gray-500 text-white placeholder:text-gray-400" 
                  : "bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
              )}
            />
          </div>

          <div>
            <label className={cn(
              "block text-sm font-medium mb-1",
              isDark ? "text-gray-300" : "text-gray-700"
            )}>Hero Subtitle</label>
            <textarea
              value={getValue('blog_hero', 'hero_subtitle', 'Read our latest stories')}
              onChange={(e) => updateContent('blog_hero', 'hero_subtitle', e.target.value)}
              rows={2}
              className={cn(
                "w-full px-3 py-2 rounded-lg focus:ring-2 focus:ring-purple-500",
                isDark 
                  ? "bg-gray-600 border-gray-500 text-white placeholder:text-gray-400" 
                  : "bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
              )}
            />
          </div>

          <div>
            <label className={cn(
              "block text-sm font-medium mb-2",
              isDark ? "text-gray-300" : "text-gray-700"
            )}>Hero Background</label>
            <DynamicImageUpload
              value={getValue('blog_hero', 'hero_image')}
              onChange={(url) => updateContent('blog_hero', 'hero_image', url)}
              onRemove={() => updateContent('blog_hero', 'hero_image', '')}
              field={{
                type: 'image',
                label: 'Hero Image',
                validation: { maxSize: 5 },
                galleryOptions: { aspectRatio: '21:9' }
              }}
            />
          </div>
        </div>
      </div>

      {/* Posts Grid Settings */}
      <div className={cn(
        "rounded-lg border p-5",
        isDark ? "bg-gray-700 border-gray-600" : "bg-white border-gray-200"
      )}>
        <h3 className={cn(
          "text-lg font-semibold mb-4 flex items-center gap-2",
          isDark ? "text-white" : "text-gray-900"
        )}>
          <FileText className={cn("w-5 h-5", isDark ? "text-purple-400" : "text-purple-600")} />
          Posts Grid
        </h3>
        <div className="space-y-4">
          <div>
            <label className={cn(
              "block text-sm font-medium mb-1",
              isDark ? "text-gray-300" : "text-gray-700"
            )}>Posts Per Page</label>
            <input
              type="number"
              value={getValue('blog_posts', 'posts_per_page', 9)}
              onChange={(e) => updateContent('blog_posts', 'posts_per_page', parseInt(e.target.value))}
              min="1"
              max="50"
              className={cn(
                "w-full px-3 py-2 rounded-lg focus:ring-2 focus:ring-purple-500",
                isDark 
                  ? "bg-gray-600 border-gray-500 text-white placeholder:text-gray-400" 
                  : "bg-white border-gray-300 text-gray-900 placeholder:text-gray-500"
              )}
            />
          </div>

          <div>
            <label className={cn(
              "block text-sm font-medium mb-1",
              isDark ? "text-gray-300" : "text-gray-700"
            )}>Layout Style</label>
            <select
              value={getValue('blog_posts', 'layout_style', 'grid')}
              onChange={(e) => updateContent('blog_posts', 'layout_style', e.target.value)}
              className={cn(
                "w-full px-3 py-2 rounded-lg focus:ring-2 focus:ring-purple-500",
                isDark 
                  ? "bg-gray-600 border-gray-500 text-white" 
                  : "bg-white border-gray-300 text-gray-900"
              )}
            >
              <option value="grid">Grid</option>
              <option value="list">List</option>
              <option value="cards">Cards</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <ToggleSetting
              label="Show Featured Image"
              value={getValue('blog_posts', 'show_featured_image', true)}
              onChange={(value) => updateContent('blog_posts', 'show_featured_image', value)}
              isDark={isDark}
              compact
            />
            <ToggleSetting
              label="Show Excerpt"
              value={getValue('blog_posts', 'show_excerpt', true)}
              onChange={(value) => updateContent('blog_posts', 'show_excerpt', value)}
              isDark={isDark}
              compact
            />
            <ToggleSetting
              label="Show Author Avatar"
              value={getValue('blog_posts', 'show_author_avatar', true)}
              onChange={(value) => updateContent('blog_posts', 'show_author_avatar', value)}
              isDark={isDark}
              compact
            />
            <ToggleSetting
              label="Show Categories"
              value={getValue('blog_posts', 'show_categories', true)}
              onChange={(value) => updateContent('blog_posts', 'show_categories', value)}
              isDark={isDark}
              compact
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSaveSettings}
          disabled={saving}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 flex items-center gap-2 transition-colors"
        >
          {saving ? <Loader className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Settings
        </button>
      </div>
    </div>
  );
};

// Toggle Setting Component
const ToggleSetting = ({ label, description, value, onChange, isDark, compact = false }) => {
  return (
    <div className={cn(
      "flex items-center justify-between",
      compact ? "" : "py-2"
    )}>
      <div>
        <p className={cn(
          "text-sm",
          compact ? "font-normal" : "font-medium",
          isDark ? "text-gray-300" : "text-gray-700"
        )}>{label}</p>
        {description && (
          <p className={cn(
            "text-xs",
            isDark ? "text-gray-400" : "text-gray-500"
          )}>{description}</p>
        )}
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only peer"
        />
        <div className={cn(
          "w-11 h-6 rounded-full peer transition-colors",
          value
            ? "bg-purple-600"
            : isDark ? "bg-gray-600" : "bg-gray-200",
          "peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"
        )} />
      </label>
    </div>
  );
};

export default BlogEditor;