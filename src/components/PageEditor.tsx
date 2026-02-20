// components/PageEditor.tsx
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PortfolioForm } from '@/components/forms/PortfolioForm';
import { CustomizationForm } from '@/components/forms/CustomizationForm';
import { PortfolioTemplate } from '@/components/templates/PortfolioTemplate';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { toast } from 'sonner';

interface PageEditorProps {
  pageData: {
    content: any;
    customization?: any;
  };
  onSave: (data: any) => Promise<void>;
  onCancel: () => void;
}

export const PageEditor: React.FC<PageEditorProps> = ({
  pageData,
  onSave,
  onCancel
}) => {
  const [activeTab, setActiveTab] = useState('content');
  const [contentData, setContentData] = useState(pageData.content || {});
  const [customizationData, setCustomizationData] = useState(pageData.customization || {});
  const [previewData, setPreviewData] = useState<null | any>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleContentSave = (data: any) => {
    setContentData(data);
    toast.success('Content saved successfully');
  };

  const handleCustomizationSave = (data: any) => {
    setCustomizationData(data);
    toast.success('Customization saved successfully');
  };

  const handleFinalSave = async () => {
    setIsSaving(true);
    try {
      await onSave({
        content: contentData,
        customization: customizationData
      });
      toast.success('Portfolio saved successfully');
    } catch (error) {
      toast.error('Failed to save portfolio');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePreview = () => {
    setPreviewData({
      content: contentData,
      customization: customizationData
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-xl font-bold">Edit Portfolio</h1>
              <p className="text-sm text-muted-foreground">
                Customize your portfolio content and design
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handlePreview}
                className="px-4 py-2 rounded-lg border hover:bg-muted transition-colors"
              >
                Preview
              </button>
              <button
                onClick={onCancel}
                className="px-4 py-2 rounded-lg border hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleFinalSave}
                disabled={isSaving}
                className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : 'Save & Publish'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="design">Design & Customization</TabsTrigger>
          </TabsList>
          
          <TabsContent value="content" className="space-y-6">
            <PortfolioForm
              initialData={contentData}
              onSave={handleContentSave}
              onCancel={onCancel}
              onPreview={handlePreview}
            />
          </TabsContent>
          
          <TabsContent value="design" className="space-y-6">
            <CustomizationForm
              initialData={customizationData}
              onSave={handleCustomizationSave}
              onPreview={handlePreview}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Preview Dialog */}
      <Dialog open={!!previewData} onOpenChange={() => setPreviewData(null)}>
        <DialogContent className="max-w-7xl h-[90vh] p-0">
          <div className="h-full overflow-auto">
            {previewData && (
              <PortfolioTemplate page={previewData} isPreview={true} />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};