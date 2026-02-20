// src/components/blog/CategoryManager.jsx
import React, { useState, useEffect } from 'react';
import {
  Plus, Edit, Trash2, ChevronRight, ChevronDown,
  Folder, Tag, Save, X, Loader
} from 'lucide-react';
import ImageUpload from '../ui/ImageUpload';

const CategoryManager = ({ pageId, onClose }) => {
  const [categories, setCategories] = useState([]);
  const [tree, setTree] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCategory, setEditingCategory] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [expanded, setExpanded] = useState({});

  useEffect(() => {
    fetchCategories();
  }, [pageId]);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/blog/page/${pageId}/categories`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setCategories(data.categories);
        setTree(data.tree);
      }
    } catch (error) {
      console.error('Fetch categories error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveCategory = async (formData) => {
    try {
      const url = editingCategory
        ? `/api/blog/categories/${editingCategory._id}`
        : `/api/blog/page/${pageId}/categories`;
      
      const method = editingCategory ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      
      if (data.success) {
        await fetchCategories();
        setShowForm(false);
        setEditingCategory(null);
      }
    } catch (error) {
      console.error('Save category error:', error);
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (!confirm('Are you sure you want to delete this category?')) return;
    
    try {
      const response = await fetch(`/api/blog/categories/${categoryId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      const data = await response.json();
      
      if (data.success) {
        await fetchCategories();
      }
    } catch (error) {
      console.error('Delete category error:', error);
    }
  };

  const toggleExpand = (categoryId) => {
    setExpanded(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const renderCategoryTree = (nodes, level = 0) => {
    return nodes.map(node => (
      <div key={node._id} className="select-none">
        <div
          className={`flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg ${
            level > 0 ? 'ml-6' : ''
          }`}
        >
          <div className="flex items-center gap-2 flex-1">
            {node.children?.length > 0 && (
              <button
                onClick={() => toggleExpand(node._id)}
                className="p-1 hover:bg-gray-200 rounded"
              >
                {expanded[node._id] ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            )}
            {node.children?.length === 0 && <div className="w-6" />}
            
            {node.image?.url ? (
              <img
                src={node.image.url}
                alt={node.name}
                className="w-8 h-8 rounded-lg object-cover"
              />
            ) : (
              <Folder className="w-5 h-5 text-purple-600" />
            )}
            
            <div className="flex-1">
              <div className="font-medium text-gray-900">{node.name}</div>
              <div className="text-xs text-gray-500">
                {node.postCount} posts
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setEditingCategory(node);
                setShowForm(true);
              }}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <Edit className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={() => handleDeleteCategory(node._id)}
              className="p-2 hover:bg-red-50 rounded-lg"
            >
              <Trash2 className="w-4 h-4 text-red-600" />
            </button>
          </div>
        </div>
        
        {expanded[node._id] && node.children?.length > 0 && (
          <div className="ml-6">
            {renderCategoryTree(node.children, level + 1)}
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Categories</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Back to Posts
            </button>
            <button
              onClick={() => {
                setEditingCategory(null);
                setShowForm(true);
              }}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Category
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <Loader className="w-8 h-8 text-purple-600 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {/* Category Tree */}
            <div className="col-span-2">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="font-medium text-gray-900 mb-4">Category Structure</h3>
                {tree.length === 0 ? (
                  <div className="text-center py-8">
                    <Folder className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">No categories yet</p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {renderCategoryTree(tree)}
                  </div>
                )}
              </div>
            </div>

            {/* Category Form */}
            {showForm && (
              <div className="col-span-1">
                <CategoryForm
                  category={editingCategory}
                  categories={categories}
                  onSave={handleSaveCategory}
                  onCancel={() => {
                    setShowForm(false);
                    setEditingCategory(null);
                  }}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const CategoryForm = ({ category, categories, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: category?.name || '',
    description: category?.description || '',
    parent: category?.parent || '',
    image: category?.image || { url: '', alt: '' },
    icon: category?.icon || '',
    color: category?.color || '#7C3AED',
    order: category?.order || 0
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="font-medium text-gray-900 mb-4">
        {category ? 'Edit Category' : 'New Category'}
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Parent Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Parent Category
          </label>
          <select
            value={formData.parent}
            onChange={(e) => setFormData({ ...formData, parent: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="">None (Top Level)</option>
            {categories
              .filter(c => !category || c._id !== category._id)
              .map(c => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
          </select>
        </div>

        {/* Image */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category Image
          </label>
          <ImageUpload
            value={formData.image.url}
            onChange={(url) => setFormData({
              ...formData,
              image: { ...formData.image, url }
            })}
            onRemove={() => setFormData({
              ...formData,
              image: { url: '', alt: '' }
            })}
            aspectRatio="1:1"
            circle
            maxSize={5}
          />
        </div>

        {/* Color */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Color
          </label>
          <div className="flex gap-2">
            <input
              type="color"
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              className="w-10 h-10 p-1 border border-gray-300 rounded"
            />
            <input
              type="text"
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono"
            />
          </div>
        </div>

        {/* Order */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Display Order
          </label>
          <input
            type="number"
            value={formData.order}
            onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
            min="0"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all"
          >
            {category ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CategoryManager;