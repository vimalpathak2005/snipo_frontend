// src/components/pages/TemplateSelector.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { 
  Sparkles, Palette, Users, FileText, 
  Zap, Star, Eye, LayoutTemplate, Search,
  TrendingUp, ShoppingCart, Briefcase, Award,
  CheckCircle, Clock, Download, Heart, X,
  ChevronRight, Grid, List, Filter, XCircle,
  ArrowLeft, Info, Layers, Code, Smartphone,
  Globe, Rocket, Shield, Clock3
} from 'lucide-react';
import { pagesAPI } from '../../lib/api';
import LoadingSpinner from '../ui/LoadingSpinner';
import { motion, AnimatePresence } from 'framer-motion';

// Custom hook for theme detection
const useTheme = () => {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          const isDark = document.documentElement.classList.contains('dark');
          setTheme(isDark ? 'dark' : 'light');
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  return theme;
};

const TemplateSelector = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isDark = theme === 'dark';
  
  // State management
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    difficulty: 'all',
    premium: 'all',
    sortBy: 'popular'
  });

  // Template categories with proper theming
  const templateCategories = useMemo(() => [
    { id: 'all', name: 'All Templates', icon: LayoutTemplate, color: 'gray', count: 0 },
    { id: 'portfolio', name: 'Portfolio', icon: Palette, color: 'purple', count: 12 },
    { id: 'business', name: 'Business', icon: Briefcase, color: 'blue', count: 8 },
    { id: 'ecommerce', name: 'E-commerce', icon: ShoppingCart, color: 'green', count: 6 },
    { id: 'blog', name: 'Blog', icon: FileText, color: 'orange', count: 10 },
    { id: 'landing', name: 'Landing Pages', icon: Zap, color: 'yellow', count: 15 },
    { id: 'resume', name: 'Resume', icon: Award, color: 'red', count: 5 },
    { id: 'agency', name: 'Agency', icon: TrendingUp, color: 'indigo', count: 7 },
  ], []);

  // Load templates with filters
  useEffect(() => {
    loadTemplates();
  }, [selectedCategory, searchQuery, filters]);

  const loadTemplates = async () => {
    setLoading(true);
    try {
      const result = await pagesAPI.getTemplates({
        category: selectedCategory === 'all' ? undefined : selectedCategory,
        search: searchQuery || undefined,
        difficulty: filters.difficulty !== 'all' ? filters.difficulty : undefined,
        premium: filters.premium !== 'all' ? filters.premium === 'premium' : undefined,
        sortBy: filters.sortBy
      });
      
      if (result.success) {
        setTemplates(result.templates || []);
      }
    } catch (error) {
      toast.error('Failed to load templates');
    } finally {
      setLoading(false);
    }
  };

  const handleTemplateSelect = async (template) => {
    try {
      const result = await pagesAPI.createPage({
        title: `My ${template.name} Page`,
        templateId: template._id,
        slug: template.slug || template.name.toLowerCase().replace(/\s+/g, '-')
      });

      if (result.success && result.page) {
        toast.success('🎉 Page created successfully!', {
          description: 'Start customizing your template',
          duration: 4000,
        });
        navigate(`/dashboard/pages/edit/${result.page._id}`);
      } else {
        toast.error(result.error || 'Failed to create page');
      }
    } catch (error) {
      toast.error('Error creating page');
    }
  };

  // Helper functions
  const getCategoryIcon = (category, className = "w-5 h-5") => {
    switch(category?.toLowerCase()) {
      case 'portfolio': return <Palette className={className} />;
      case 'business': return <Briefcase className={className} />;
      case 'ecommerce': return <ShoppingCart className={className} />;
      case 'blog': return <FileText className={className} />;
      case 'landing': return <Zap className={className} />;
      case 'resume': return <Award className={className} />;
      case 'agency': return <TrendingUp className={className} />;
      default: return <LayoutTemplate className={className} />;
    }
  };

  const getCategoryGradient = (category) => {
    const gradients = {
      portfolio: 'from-purple-500 to-pink-500',
      business: 'from-blue-500 to-cyan-500',
      ecommerce: 'from-green-500 to-emerald-500',
      blog: 'from-orange-500 to-red-500',
      landing: 'from-indigo-500 to-purple-500',
      resume: 'from-red-500 to-orange-500',
      agency: 'from-indigo-500 to-blue-500',
      default: 'from-gray-500 to-gray-600'
    };
    return gradients[category?.toLowerCase()] || gradients.default;
  };

  const getCategoryColors = (category, isDark) => {
    const colors = {
      portfolio: isDark ? 'bg-purple-900/30 text-purple-300' : 'bg-purple-50 text-purple-700',
      business: isDark ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-50 text-blue-700',
      ecommerce: isDark ? 'bg-green-900/30 text-green-300' : 'bg-green-50 text-green-700',
      blog: isDark ? 'bg-orange-900/30 text-orange-300' : 'bg-orange-50 text-orange-700',
      landing: isDark ? 'bg-indigo-900/30 text-indigo-300' : 'bg-indigo-50 text-indigo-700',
      resume: isDark ? 'bg-red-900/30 text-red-300' : 'bg-red-50 text-red-700',
      agency: isDark ? 'bg-indigo-900/30 text-indigo-300' : 'bg-indigo-50 text-indigo-700',
      default: isDark ? 'bg-gray-800 text-gray-300' : 'bg-gray-50 text-gray-700'
    };
    return colors[category?.toLowerCase()] || colors.default;
  };

  // Preview Modal Component
  const TemplatePreviewModal = ({ template, onClose }) => {
    if (!template) return null;

    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 overflow-y-auto"
        >
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 transition-opacity"
              onClick={onClose}
            >
              <div className={`absolute inset-0 ${isDark ? 'bg-black/80' : 'bg-gray-900/70'} backdrop-blur-sm`}></div>
            </motion.div>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", duration: 0.3 }}
              className={`inline-block align-bottom rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full ${
                isDark ? 'bg-gray-900' : 'bg-white'
              }`}
            >
              {/* Modal Header */}
              <div className={`relative h-48 bg-gradient-to-r ${getCategoryGradient(template.category)}`}>
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 bg-black/20 backdrop-blur rounded-full text-white hover:bg-black/30 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-6 left-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                      {getCategoryIcon(template.category, "w-8 h-8 text-white")}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{template.name}</h3>
                      <p className="text-white/80 capitalize">{template.category}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <h4 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Description
                      </h4>
                      <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
                        {template.description || 'Professional template for your website'}
                      </p>
                    </div>

                    <div>
                      <h4 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Features
                      </h4>
                      <div className="grid grid-cols-2 gap-3">
                        {(template.features || [
                          'Fully Responsive',
                          'SEO Optimized',
                          'Fast Loading',
                          'Easy Customization',
                          'Cross-browser Compatible',
                          'Modern Design'
                        ]).map((feature, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className={`w-4 h-4 ${isDark ? 'text-green-400' : 'text-green-500'}`} />
                            <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className={`text-lg font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Sections Included
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {(template.structure?.sections || [
                          { type: 'hero' },
                          { type: 'about' },
                          { type: 'projects' },
                          { type: 'contact' }
                        ]).map((section, index) => (
                          <span
                            key={index}
                            className={`px-3 py-1 rounded-full text-sm capitalize ${
                              isDark 
                                ? 'bg-gray-800 text-gray-300' 
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {section.title || section.type}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className={`rounded-xl p-5 space-y-4 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                    <h4 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      Template Stats
                    </h4>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Rating</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {template.stats?.averageRating || '4.9'}
                          </span>
                          <span className={isDark ? 'text-gray-500' : 'text-gray-500'}>
                            ({template.stats?.reviewCount || '128'})
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Total Uses</span>
                        <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {template.stats?.usedCount || '1.2k'}+
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Last Updated</span>
                        <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {template.updatedAt ? new Date(template.updatedAt).toLocaleDateString() : 'Today'}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Difficulty</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          template.metadata?.difficulty === 'beginner' 
                            ? 'bg-green-100 text-green-700'
                            : template.metadata?.difficulty === 'intermediate'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {template.metadata?.difficulty || 'Beginner'}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 space-y-2">
                      <button
                        onClick={() => {
                          handleTemplateSelect(template);
                          onClose();
                        }}
                        className="w-full px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 flex items-center justify-center gap-2 font-medium transition-colors"
                      >
                        Use This Template
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => window.open(`/preview/template/${template._id}`, '_blank')}
                        className={`w-full px-4 py-3 rounded-lg flex items-center justify-center gap-2 font-medium transition-colors border ${
                          isDark
                            ? 'bg-gray-800 text-white border-gray-700 hover:bg-gray-700'
                            : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <Eye className="w-4 h-4" />
                        Live Preview
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  };

  // Template Card Component
  const TemplateCard = ({ template, index }) => {
    const gradient = getCategoryGradient(template.category);
    const categoryColors = getCategoryColors(template.category, isDark);

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        whileHover={{ y: -4 }}
        className={`group rounded-xl overflow-hidden cursor-pointer transition-all duration-300 ${
          isDark 
            ? 'bg-gray-800 hover:shadow-2xl hover:shadow-primary/10' 
            : 'bg-white hover:shadow-xl border border-gray-100'
        }`}
        onClick={() => {
          setSelectedTemplate(template);
          setShowPreview(true);
        }}
      >
        <div className={`relative h-40 bg-gradient-to-r ${gradient} p-6`}>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center text-white">
            {getCategoryIcon(template.category, "w-8 h-8")}
          </div>
          {template.isPremium && (
            <span className="absolute top-4 right-4 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 shadow-lg">
              <Award className="w-3 h-3" />
              Premium
            </span>
          )}
        </div>
        
        <div className="p-5">
          <div className="flex items-start justify-between mb-2">
            <h3 className={`font-semibold group-hover:text-primary transition-colors ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              {template.name}
            </h3>
            <span className={`text-xs px-2 py-1 rounded-full ${categoryColors}`}>
              {template.category}
            </span>
          </div>
          
          <p className={`text-sm mb-4 line-clamp-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {template.description || 'Professional template for your website'}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm">
              <span className={`flex items-center gap-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                {template.stats?.averageRating || '4.9'}
              </span>
              <span className={isDark ? 'text-gray-600' : 'text-gray-300'}>•</span>
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                {template.stats?.usedCount || '1.2k'} uses
              </span>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                handleTemplateSelect(template);
              }}
              className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
            >
              Use Template
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  };

  // Category Section Component
  const CategorySection = ({ category }) => {
    const categoryTemplates = templates.filter(t => t.category === category.id);
    if (categoryTemplates.length === 0 || selectedCategory !== 'all') return null;

    const Icon = category.icon;
    const colors = getCategoryColors(category.id, isDark);

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-12"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-xl ${colors}`}>
              <Icon className={`w-6 h-6 ${isDark ? 'text-purple-300' : `text-${category.color}-600`}`} />
            </div>
            <div>
              <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {category.name}
              </h2>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                {categoryTemplates.length} professional templates
              </p>
            </div>
          </div>
          <motion.button
            whileHover={{ x: 4 }}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
              isDark 
                ? 'text-primary hover:bg-primary/10' 
                : 'text-primary hover:bg-primary/5'
            }`}
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryTemplates.slice(0, 4).map((template, idx) => (
            <TemplateCard key={template._id} template={template} index={idx} />
          ))}
        </div>
      </motion.div>
    );
  };

  // Filter Panel Component
  const FilterPanel = () => (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className={`mt-4 p-4 rounded-xl border ${
        isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Difficulty
          </label>
          <select
            value={filters.difficulty}
            onChange={(e) => setFilters(prev => ({ ...prev, difficulty: e.target.value }))}
            className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary ${
              isDark 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-200 text-gray-900'
            }`}
          >
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Type
          </label>
          <select
            value={filters.premium}
            onChange={(e) => setFilters(prev => ({ ...prev, premium: e.target.value }))}
            className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary ${
              isDark 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-200 text-gray-900'
            }`}
          >
            <option value="all">All Templates</option>
            <option value="free">Free Only</option>
            <option value="premium">Premium Only</option>
          </select>
        </div>

        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Sort By
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
            className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary ${
              isDark 
                ? 'bg-gray-700 border-gray-600 text-white' 
                : 'bg-white border-gray-200 text-gray-900'
            }`}
          >
            <option value="popular">Most Popular</option>
            <option value="newest">Newest</option>
            <option value="rating">Highest Rated</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>
    </motion.div>
  );

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-gray-50 to-white'
      }`}>
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className={`mt-4 animate-pulse ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Loading amazing templates...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'}`}>
      <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6 sm:space-y-8">
        {/* Back Button (Mobile) */}
        <button
          onClick={() => navigate('/dashboard/pages')}
          className={`sm:hidden flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            isDark ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Pages
        </button>



        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2 scrollbar-hide"
        >
          {templateCategories.map((category, index) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.id;
            const colors = getCategoryColors(category.id, isDark);
            
            return (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium capitalize whitespace-nowrap
                  flex items-center gap-2 transition-all
                  ${isSelected 
                    ? `bg-gradient-to-r ${getCategoryGradient(category.id)} text-white shadow-md` 
                    : isDark
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                {category.name}
                {category.count > 0 && (
                  <span className={`ml-1 px-1.5 py-0.5 text-xs rounded-full ${
                    isSelected 
                      ? 'bg-white/20 text-white' 
                      : isDark
                        ? 'bg-gray-700 text-gray-300'
                        : 'bg-gray-100 text-gray-600'
                  }`}>
                    {category.count}
                  </span>
                )}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Templates Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {selectedCategory === 'all' ? (
            // Show all categories
            <div className="space-y-12">
              {templateCategories.slice(1).map(category => (
                <CategorySection key={category.id} category={category} />
              ))}
            </div>
          ) : (
            // Show selected category
            <div>
              {templates.length > 0 ? (
                viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {templates.map((template, index) => (
                      <TemplateCard key={template._id} template={template} index={index} />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {templates.map((template, index) => (
                      <motion.div
                        key={template._id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`p-4 rounded-xl border cursor-pointer hover:shadow-md transition-all ${
                          isDark 
                            ? 'bg-gray-800 border-gray-700 hover:border-primary' 
                            : 'bg-white border-gray-200 hover:border-primary'
                        }`}
                        onClick={() => {
                          setSelectedTemplate(template);
                          setShowPreview(true);
                        }}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${getCategoryGradient(template.category)} flex items-center justify-center text-white`}>
                            {getCategoryIcon(template.category, "w-8 h-8")}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                                {template.name}
                              </h3>
                              <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColors(template.category, isDark)}`}>
                                {template.category}
                              </span>
                              {template.isPremium && (
                                <span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                                  <Award className="w-3 h-3" />
                                  Premium
                                </span>
                              )}
                            </div>
                            <p className={`text-sm mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                              {template.description || 'Professional template for your website'}
                            </p>
                            <div className="flex items-center gap-4 text-sm">
                              <span className={`flex items-center gap-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                {template.stats?.averageRating || '4.9'}
                              </span>
                              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                                {template.stats?.usedCount || '1.2k'} uses
                              </span>
                            </div>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleTemplateSelect(template);
                            }}
                            className="px-6 py-3 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors whitespace-nowrap"
                          >
                            Use Template
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <LayoutTemplate className={`w-16 h-16 mx-auto mb-4 ${
                    isDark ? 'text-gray-600' : 'text-gray-400'
                  }`} />
                  <h3 className={`text-xl font-medium mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    No templates found
                  </h3>
                  <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                    Try adjusting your search or filter to find what you're looking for
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setFilters({ difficulty: 'all', premium: 'all', sortBy: 'popular' });
                    }}
                    className={`mt-4 px-6 py-3 rounded-lg transition-colors ${
                      isDark
                        ? 'bg-gray-800 text-white hover:bg-gray-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Clear Filters
                  </button>
                </motion.div>
              )}
            </div>
          )}
        </motion.div>

        {/* Load More Button (if applicable) */}
        {templates.length > 0 && templates.length >= 12 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center pt-8"
          >
            <button
              onClick={() => {/* Implement load more */}}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                isDark
                  ? 'bg-gray-800 text-white hover:bg-gray-700'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              Load More Templates
            </button>
          </motion.div>
        )}
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {showPreview && selectedTemplate && (
          <TemplatePreviewModal
            template={selectedTemplate}
            onClose={() => {
              setShowPreview(false);
              setSelectedTemplate(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default TemplateSelector;