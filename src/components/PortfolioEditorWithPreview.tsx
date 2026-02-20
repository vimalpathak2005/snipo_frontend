// src/components/PortfolioEditorWithPreview.tsx
import React, { useState, useEffect } from 'react';
import { 
  Save, Eye, ArrowLeft, Smartphone, Tablet, Monitor,
  RefreshCw, Maximize2, Minimize2, Settings, Palette,
  FileText, LayoutGrid, Zap, Copy, Globe
} from 'lucide-react';
import { PortfolioForm } from './forms/PortfolioForm';
import { PortfolioTemplate } from './templates/PortfolioTemplate';
import { toast } from 'sonner';

interface PortfolioEditorWithPreviewProps {
  initialData?: {
    hero?: {
      full_name?: string;
      title?: string;
      tagline?: string;
      profile_image?: string;
      location?: string;
    };
    about?: {
      about_title?: string;
      about_content?: string;
      skills?: string;
    };
    projects?: {
      section_title?: string;
      project_1_title?: string;
      project_1_desc?: string;
      project_2_title?: string;
      project_2_desc?: string;
    };
    contact?: {
      contact_title?: string;
      email?: string;
      location?: string;
      website?: string;
      phone?: string;
    };
    customization?: {
      colors?: {
        primary: string;
        secondary: string;
        background: string;
        text: string;
      };
      fonts?: {
        heading: string;
        body: string;
      };
    };
  };
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
  isSaving?: boolean;
  pageTitle?: string;
  pageSlug?: string;
}

export const PortfolioEditorWithPreview: React.FC<PortfolioEditorWithPreviewProps> = ({
  initialData = {},
  onSave,
  onCancel,
  isSaving = false,
  pageTitle = 'Portfolio',
  pageSlug = 'portfolio'
}) => {
  const [formData, setFormData] = useState<any>({
    hero: initialData.hero || {},
    about: initialData.about || {},
    projects: initialData.projects || {},
    contact: initialData.contact || {},
  });
  
  const [customizationData, setCustomizationData] = useState({
    colors: {
      primary: initialData.customization?.colors?.primary || '#7C3AED',
      secondary: initialData.customization?.colors?.secondary || '#06B6D4',
      background: initialData.customization?.colors?.background || '#FFFFFF',
      text: initialData.customization?.colors?.text || '#1E293B',
    },
    fonts: {
      heading: initialData.customization?.fonts?.heading || 'Inter',
      body: initialData.customization?.fonts?.body || 'Inter',
    }
  });

  const [previewDevice, setPreviewDevice] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [showCustomization, setShowCustomization] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [autoSave, setAutoSave] = useState(true);
  const [lastSaved, setLastSaved] = useState<string>('');

  // Auto-save effect
  useEffect(() => {
    if (!autoSave) return;
    
    const saveTimeout = setTimeout(() => {
      if (formData.hero?.full_name || formData.about?.about_content) {
        handleAutoSave();
      }
    }, 5000);

    return () => clearTimeout(saveTimeout);
  }, [formData, autoSave]);

  const handleFormSave = (data: any) => {
    setFormData(data);
    if (autoSave) {
      handleAutoSave();
    }
  };

  const handleAutoSave = async () => {
    try {
      const dataToSave = {
        ...formData,
        customization: customizationData
      };
      
      await onSave(dataToSave);
      setLastSaved(new Date().toLocaleTimeString());
      toast.success('Auto-saved changes');
    } catch (error) {
      console.error('Auto-save failed:', error);
    }
  };

  const handleManualSave = async () => {
    try {
      const dataToSave = {
        ...formData,
        customization: customizationData
      };
      
      await onSave(dataToSave);
      setLastSaved(new Date().toLocaleTimeString());
      toast.success('Portfolio saved successfully!');
    } catch (error) {
      toast.error('Failed to save portfolio');
      console.error('Save error:', error);
    }
  };

  const handleCustomizationSave = (data: any) => {
    setCustomizationData(data);
    toast.success('Customization saved');
  };

  const handleCopyLink = () => {
    const dummyUrl = `${window.location.origin}/portfolio/${pageSlug}`;
    navigator.clipboard.writeText(dummyUrl);
    toast.success('Link copied to clipboard!');
  };

  const previewPageData = {
    title: pageTitle,
    content: formData,
    customization: customizationData,
    isPreview: true
  };

  const getDeviceWidth = () => {
    switch (previewDevice) {
      case 'mobile': return '375px';
      case 'tablet': return '768px';
      default: return '100%';
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar - Editor */}
      <div 
        className={`${
          sidebarCollapsed ? 'w-0 overflow-hidden' : 'w-96'
        } flex flex-col bg-white shadow-xl transition-all duration-300`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={onCancel}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                title="Back"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h2 className="font-bold text-gray-900">Portfolio Editor</h2>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  {lastSaved && (
                    <>
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span>Saved {lastSaved}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              title={sidebarCollapsed ? 'Expand editor' : 'Collapse editor'}
            >
              {sidebarCollapsed ? <Maximize2 size={20} /> : <Minimize2 size={20} />}
            </button>
          </div>
        </div>

        {/* Sidebar Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Tabs Navigation */}
          <div className="border-b">
            <div className="flex">
              <button
                onClick={() => setShowCustomization(false)}
                className={`flex-1 py-3 text-center font-medium transition-colors ${
                  !showCustomization
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <FileText size={18} />
                  Content
                </div>
              </button>
              <button
                onClick={() => setShowCustomization(true)}
                className={`flex-1 py-3 text-center font-medium transition-colors ${
                  showCustomization
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Palette size={18} />
                  Design
                </div>
              </button>
            </div>
          </div>

          {/* Editor Content */}
          <div className="p-4">
            {showCustomization ? (
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-4">Customize Design</h3>
                  
                  {/* Color Customization */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-gray-700">Colors</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(customizationData.colors).map(([key, value]) => (
                        <div key={key} className="space-y-2">
                          <label className="text-sm font-medium text-gray-600 capitalize">
                            {key} Color
                          </label>
                          <div className="flex gap-2">
                            <input
                              type="color"
                              value={value}
                              onChange={(e) => handleCustomizationSave({
                                ...customizationData,
                                colors: {
                                  ...customizationData.colors,
                                  [key]: e.target.value
                                }
                              })}
                              className="w-10 h-10 cursor-pointer rounded border"
                            />
                            <input
                              type="text"
                              value={value}
                              onChange={(e) => handleCustomizationSave({
                                ...customizationData,
                                colors: {
                                  ...customizationData.colors,
                                  [key]: e.target.value
                                }
                              })}
                              className="flex-1 px-3 py-2 border rounded-lg"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <PortfolioForm
                initialData={formData}
                onSave={handleFormSave}
                onCancel={onCancel}
                onPreview={() => {}}
                isSaving={isSaving}
              />
            )}
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t bg-white">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoSave}
                  onChange={(e) => setAutoSave(e.target.checked)}
                  className="rounded border-gray-300"
                />
                <span>Auto-save</span>
              </label>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={onCancel}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleManualSave}
                disabled={isSaving}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSaving ? (
                  <>
                    <RefreshCw size={18} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    Save & Publish
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Area - Preview */}
      <div className="flex-1 flex flex-col">
        {/* Preview Header */}
        <div className="p-4 border-b bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="font-bold text-gray-900">{pageTitle}</h1>
                <p className="text-sm text-gray-500">Live preview updates in real-time</p>
              </div>
              
              {/* Device Selector */}
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setPreviewDevice('mobile')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                    previewDevice === 'mobile'
                      ? 'bg-white shadow-sm text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Smartphone size={16} />
                  <span className="hidden sm:inline">Mobile</span>
                </button>
                <button
                  onClick={() => setPreviewDevice('tablet')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                    previewDevice === 'tablet'
                      ? 'bg-white shadow-sm text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Tablet size={16} />
                  <span className="hidden sm:inline">Tablet</span>
                </button>
                <button
                  onClick={() => setPreviewDevice('desktop')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                    previewDevice === 'desktop'
                      ? 'bg-white shadow-sm text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Monitor size={16} />
                  <span className="hidden sm:inline">Desktop</span>
                </button>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Copy size={18} />
                Copy Link
              </button>
              <button
                onClick={() => setShowShareModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                <Globe size={18} />
                Share
              </button>
            </div>
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 overflow-auto p-6 bg-gray-50">
          <div 
            className="mx-auto bg-white rounded-lg shadow-xl overflow-hidden transition-all duration-300"
            style={{
              width: getDeviceWidth(),
              maxWidth: '100%'
            }}
          >
            <PortfolioTemplate page={previewPageData} isPreview={true} />
          </div>
          
          {/* Preview Info */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm">
              <Eye size={16} className="text-gray-500" />
              <span className="text-sm text-gray-600">
                Preview updates as you type • {previewDevice} view
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="font-bold text-lg mb-4">Share Portfolio</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Portfolio URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={`${window.location.origin}/portfolio/${pageSlug}`}
                    className="flex-1 px-3 py-2 border rounded-lg bg-gray-50"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setShowShareModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};