// src/components/blog/BlogManager.jsx
import React, { useState, useEffect } from 'react';
import {
  Plus, Search, Filter, Edit, Trash2, Eye,
  Calendar, User, Tag, Folder, ChevronDown,
  CheckCircle, XCircle, Clock, Loader,
  Download, Copy, MoreVertical, Star, FileText
} from 'lucide-react';
import BlogEditor from '../templates/blog/BlogEditor';
import CategoryManager from './CategoryManager';
import { blogAPI } from '../../lib/api';

const BlogManager = ({ pageId, onClose }) => {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showEditor, setShowEditor] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedPosts, setSelectedPosts] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchPosts();
    fetchCategories();
    fetchStats();
  }, [pageId]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/blog/page/${pageId}/posts`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setPosts(data.posts);
      }
    } catch (error) {
      console.error('Fetch posts error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(`/api/blog/page/${pageId}/categories`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setCategories(data.categories);
      }
    } catch (error) {
      console.error('Fetch categories error:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch(`/api/blog/dashboard/${pageId}/stats`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Fetch stats error:', error);
    }
  };

  const handleSavePost = async (postData) => {
    try {
      const url = selectedPost
        ? `/api/blog/posts/${selectedPost._id}`
        : `/api/blog/page/${pageId}/posts`;
      
      const method = selectedPost ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(postData)
      });

      const data = await response.json();
      
      if (data.success) {
        await fetchPosts();
        await fetchStats();
        setShowEditor(false);
        setSelectedPost(null);
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      console.error('Save post error:', error);
      throw error;
    }
  };

  const handleDeletePost = async (postId) => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    
    try {
      const response = await fetch(`/api/blog/posts/${postId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      const data = await response.json();
      
      if (data.success) {
        await fetchPosts();
        await fetchStats();
        if (selectedPost?._id === postId) {
          setShowEditor(false);
          setSelectedPost(null);
        }
      }
    } catch (error) {
      console.error('Delete post error:', error);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedPosts.length === 0) return;
    if (!confirm(`Delete ${selectedPosts.length} posts?`)) return;
    
    try {
      const response = await fetch(`/api/blog/page/${pageId}/posts/bulk/delete`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ postIds: selectedPosts })
      });

      const data = await response.json();
      
      if (data.success) {
        await fetchPosts();
        await fetchStats();
        setSelectedPosts([]);
      }
    } catch (error) {
      console.error('Bulk delete error:', error);
    }
  };

  const handleBulkUpdate = async (updates) => {
    if (selectedPosts.length === 0) return;
    
    try {
      const response = await fetch(`/api/blog/page/${pageId}/posts/bulk/update`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ postIds: selectedPosts, updates })
      });

      const data = await response.json();
      
      if (data.success) {
        await fetchPosts();
        setSelectedPosts([]);
      }
    } catch (error) {
      console.error('Bulk update error:', error);
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || post.status === filterStatus;
    
    const matchesCategory = filterCategory === 'all' || 
      post.categories?.some(c => c._id === filterCategory || c === filterCategory);
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusBadge = (status) => {
    const styles = {
      published: 'bg-green-100 text-green-700',
      draft: 'bg-yellow-100 text-yellow-700',
      scheduled: 'bg-blue-100 text-blue-700',
      private: 'bg-gray-100 text-gray-700'
    };
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs ${styles[status] || styles.draft}`}>
        {status}
      </span>
    );
  };

  if (showEditor) {
    return (
      <BlogEditor
        post={selectedPost}
        pageId={pageId}
        categories={categories}
        onSave={handleSavePost}
        onCancel={() => {
          setShowEditor(false);
          setSelectedPost(null);
        }}
        onDelete={selectedPost ? handleDeletePost : null}
      />
    );
  }

  if (showCategories) {
    return (
      <CategoryManager
        pageId={pageId}
        onClose={() => setShowCategories(false)}
      />
    );
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Blog Posts</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCategories(true)}
              className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2"
            >
              <Folder className="w-4 h-4" />
              Categories
            </button>
            <button
              onClick={() => {
                setSelectedPost(null);
                setShowEditor(true);
              }}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Post
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-4 gap-4 mt-4">
            <div className="bg-purple-50 rounded-lg p-3 border border-purple-100">
              <div className="text-2xl font-bold text-purple-700">{stats.counts.total}</div>
              <div className="text-sm text-purple-600">Total Posts</div>
            </div>
            <div className="bg-green-50 rounded-lg p-3 border border-green-100">
              <div className="text-2xl font-bold text-green-700">{stats.counts.published}</div>
              <div className="text-sm text-green-600">Published</div>
            </div>
            <div className="bg-yellow-50 rounded-lg p-3 border border-yellow-100">
              <div className="text-2xl font-bold text-yellow-700">{stats.counts.draft}</div>
              <div className="text-sm text-yellow-600">Drafts</div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
              <div className="text-2xl font-bold text-blue-700">{stats.engagement.totalViews}</div>
              <div className="text-sm text-blue-600">Total Views</div>
            </div>
          </div>
        )}
      </div>

      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="private">Private</option>
            </select>

            {/* Category Filter */}
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Bulk Actions */}
          {selectedPosts.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">
                {selectedPosts.length} selected
              </span>
              <select
                onChange={(e) => {
                  if (e.target.value === 'delete') {
                    handleBulkDelete();
                  } else if (e.target.value === 'publish') {
                    handleBulkUpdate({ status: 'published' });
                  } else if (e.target.value === 'draft') {
                    handleBulkUpdate({ status: 'draft' });
                  }
                  e.target.value = '';
                }}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              >
                <option value="">Bulk Actions</option>
                <option value="publish">Publish</option>
                <option value="draft">Move to Draft</option>
                <option value="delete" className="text-red-600">Delete</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Posts List */}
      <div className="flex-1 overflow-y-auto p-6">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <Loader className="w-8 h-8 text-purple-600 animate-spin" />
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">No posts yet</h3>
            <p className="text-gray-500 mb-4">Create your first blog post to get started</p>
            <button
              onClick={() => {
                setSelectedPost(null);
                setShowEditor(true);
              }}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Create Post
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredPosts.map(post => (
              <div
                key={post._id}
                className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all"
              >
                <div className="p-4">
                  <div className="flex items-start gap-4">
                    {/* Checkbox */}
                    <input
                      type="checkbox"
                      checked={selectedPosts.includes(post._id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedPosts([...selectedPosts, post._id]);
                        } else {
                          setSelectedPosts(selectedPosts.filter(id => id !== post._id));
                        }
                      }}
                      className="mt-1 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                    />

                    {/* Featured Image */}
                    {post.featuredImage?.url && (
                      <img
                        src={post.featuredImage.url}
                        alt={post.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                    )}

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">
                            {post.title}
                          </h3>
                          <p className="text-sm text-gray-500 line-clamp-1">
                            {post.excerpt || post.content.substring(0, 150)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <a
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => {
                              setSelectedPost(post);
                              setShowEditor(true);
                            }}
                            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeletePost(post._id)}
                            className="p-2 hover:bg-red-50 rounded-lg text-red-600"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Meta Info */}
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.createdAt).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {post.author?.name || 'Unknown'}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {post.views || 0} views
                        </div>
                        {post.readingTime > 0 && (
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {post.readingTime} min read
                          </div>
                        )}
                      </div>

                      {/* Categories & Tags */}
                      <div className="flex items-center gap-2 mt-2">
                        {post.categories?.map(cat => (
                          <span
                            key={cat._id}
                            className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs flex items-center gap-1"
                          >
                            <Folder className="w-3 h-3" />
                            {cat.name}
                          </span>
                        ))}
                        {post.tags?.slice(0, 3).map(tag => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs flex items-center gap-1"
                          >
                            <Tag className="w-3 h-3" />
                            {tag}
                          </span>
                        ))}
                        {post.tags?.length > 3 && (
                          <span className="text-xs text-gray-500">
                            +{post.tags.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Status */}
                    <div className="flex flex-col items-end gap-2">
                      {getStatusBadge(post.status)}
                      {post.isFeatured && (
                        <span className="flex items-center gap-1 text-xs text-yellow-600">
                          <Star className="w-3 h-3 fill-yellow-400" />
                          Featured
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogManager;