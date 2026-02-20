// hooks/usePageEditor.js
import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import pagesAPI from '@/lib/api/pagesAPI';
import documentService from '@/lib/documentService';

export const usePageEditor = (pageId) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [page, setPage] = useState(null);
  const [template, setTemplate] = useState(null);
  const [formStructure, setFormStructure] = useState([]);
  const [isDirty, setIsDirty] = useState(false);
  const [pageImages, setPageImages] = useState([]);
  const [uploadingImages, setUploadingImages] = useState({});

  // Load page data
  useEffect(() => {
    if (pageId && pageId !== 'create') {
      loadPage();
    }
  }, [pageId]);

  const loadPage = async () => {
    try {
      setLoading(true);
      const response = await pagesAPI.getPage(pageId);
      
      if (!response.success) {
        throw new Error(response.error || 'Failed to load page');
      }

      const { page: pageData, template: templateData, formStructure: structure } = response;
      
      setPage(pageData);
      setTemplate(templateData);
      setFormStructure(structure || []);

      // Load page images
      await loadPageImages(pageData._id);

      toast.success('Page loaded successfully');
    } catch (error) {
      console.error('Failed to load page:', error);
      toast.error(error.message || 'Failed to load page');
      navigate('/dashboard/pages');
    } finally {
      setLoading(false);
    }
  };

  const loadPageImages = async (id) => {
    try {
      const response = await pagesAPI.getPageImages(id);
      if (response.success) {
        setPageImages(response.images || []);
      }
    } catch (error) {
      console.error('Failed to load page images:', error);
    }
  };

  // Handle content change
  const handleContentChange = useCallback((fieldPath, value) => {
    setPage(prev => {
      if (!prev) return prev;
      
      const newContent = { ...prev.content };
      const path = fieldPath.split('.');
      let current = newContent;
      
      for (let i = 0; i < path.length - 1; i++) {
        if (!current[path[i]]) {
          current[path[i]] = {};
        }
        current = current[path[i]];
      }
      
      current[path[path.length - 1]] = value;
      
      return {
        ...prev,
        content: newContent
      };
    });
    
    setIsDirty(true);
  }, []);

  // Handle bulk content update
  const handleBulkContentChange = useCallback((updates) => {
    setPage(prev => {
      if (!prev) return prev;
      
      return {
        ...prev,
        content: { ...prev.content, ...updates }
      };
    });
    
    setIsDirty(true);
  }, []);

  // Handle image upload
  const handleImageUpload = async (fieldPath, file) => {
    if (!pageId || !page) {
      toast.error('Page not loaded');
      return;
    }
    
    setUploadingImages(prev => ({ ...prev, [fieldPath]: true }));
    
    try {
      // Determine upload type based on field path
      let uploadType = 'page_image';
      if (fieldPath.includes('profile')) uploadType = 'profile';
      if (fieldPath.includes('gallery')) uploadType = 'gallery';
      if (fieldPath.includes('background')) uploadType = 'background';
      if (file.type.includes('pdf') || file.type.includes('document')) uploadType = 'document';

      // Validate file
      const validation = documentService.validateFile(file);
      if (!validation.valid) {
        throw new Error(validation.errors.join(', '));
      }

      // Upload to document service
      const result = await documentService.uploadPageImage(
        file,
        pageId,
        fieldPath.split('.')[0], // sectionId
        fieldPath.split('.')[1]  // fieldId
      );

      if (result.success && result.data) {
        // Store complete file data in content
        const fileData = {
          url: result.data.url,
          documentId: result.data.id.toString(),
          filename: result.data.filename,
          originalName: result.data.originalName,
          size: result.data.size,
          type: uploadType,
          uploadedAt: new Date().toISOString(),
          mimeType: file.type
        };
        
        // Update page content
        handleContentChange(fieldPath, fileData);
        
        // Also save image reference to page in database
        await pagesAPI.addPageImage(page._id, {
          url: result.data.url,
          documentId: result.data.id,
          filename: result.data.filename,
          originalName: result.data.originalName,
          size: result.data.size,
          type: uploadType,
          alt: fieldPath,
          mimeType: file.type
        });
        
        // Reload page images
        await loadPageImages(page._id);
        
        toast.success(`${uploadType === 'profile' ? 'Profile photo' : 'File'} uploaded successfully`);
        return fileData;
      } else {
        throw new Error(result.error || 'Failed to upload file');
      }
    } catch (error) {
      console.error('File upload error:', error);
      toast.error(error.message || 'Failed to upload file');
      return null;
    } finally {
      setUploadingImages(prev => ({ ...prev, [fieldPath]: false }));
    }
  };

  // Save page
  const savePage = async (isAutoSave = false) => {
    if (!pageId || !page) return;
    
    setSaving(true);
    try {
      const saveData = {
        content: page.content,
        title: page.title,
        customization: page.customization,
        settings: page.settings,
        note: isAutoSave ? 'Auto-save' : 'Manual save'
      };

      const result = await pagesAPI.updatePageContent(pageId, saveData);
      
      if (!isAutoSave) {
        toast.success('Page saved successfully');
      }
      
      setIsDirty(false);
      return result;
    } catch (error) {
      console.error('Failed to save page:', error);
      if (!isAutoSave) {
        toast.error(error.message || 'Failed to save page');
      }
      throw error;
    } finally {
      setSaving(false);
    }
  };

  // Publish/unpublish page
  const togglePublish = async () => {
    if (!pageId || !page) return;
    
    try {
      const result = await pagesAPI.publishPage(pageId, !page.isPublished);
      setPage(prev => prev ? { ...prev, isPublished: result.page.isPublished } : null);
      toast.success(`Page ${result.page.isPublished ? 'published' : 'unpublished'}`);
      return result;
    } catch (error) {
      toast.error(error.message || 'Failed to update publish status');
      throw error;
    }
  };

  // Delete page
  const deletePage = async () => {
    if (!pageId) return;
    
    try {
      await pagesAPI.deletePage(pageId);
      toast.success('Page deleted successfully');
      navigate('/dashboard/pages');
    } catch (error) {
      toast.error(error.message || 'Failed to delete page');
      throw error;
    }
  };

  // Export page
  const exportPage = async () => {
    if (!pageId) return;
    
    try {
      const data = await pagesAPI.exportPage(pageId);
      
      // Create download link
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${page.slug}-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast.success('Page exported successfully');
    } catch (error) {
      toast.error(error.message || 'Failed to export page');
      throw error;
    }
  };

  // Update page settings
  const updateSettings = async (settings) => {
    if (!pageId) return;
    
    try {
      const result = await pagesAPI.updatePageSettings(pageId, settings);
      setPage(prev => prev ? { ...prev, settings: result.page.settings } : null);
      toast.success('Settings updated successfully');
      return result;
    } catch (error) {
      toast.error(error.message || 'Failed to update settings');
      throw error;
    }
  };

  // Update page customization
  const updateCustomization = async (customization) => {
    if (!pageId) return;
    
    try {
      const result = await pagesAPI.updatePageCustomization(pageId, customization);
      setPage(prev => prev ? { ...prev, customization: result.page.customization } : null);
      toast.success('Customization updated successfully');
      return result;
    } catch (error) {
      toast.error(error.message || 'Failed to update customization');
      throw error;
    }
  };

  return {
    // State
    loading,
    saving,
    page,
    template,
    formStructure,
    isDirty,
    pageImages,
    uploadingImages,
    
    // Setters
    setPage,
    setTemplate,
    setFormStructure,
    setIsDirty,
    
    // Actions
    loadPage,
    handleContentChange,
    handleBulkContentChange,
    handleImageUpload,
    savePage,
    togglePublish,
    deletePage,
    exportPage,
    updateSettings,
    updateCustomization,
    
    // Utilities
    loadPageImages
  };
};