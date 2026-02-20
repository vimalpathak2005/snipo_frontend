// src/components/pages/PagePreview.jsx
import React, { useEffect, useState } from 'react';
import PortfolioTemplate from '../templates/portfolio/PortfolioTemplate';
import BusinessCardTemplate from '../templates/business/BusinessCardTemplate';
import BlogTemplate from '../templates/blog/BlogTemplate';

// Wrapper component to strip any potential navigation/layout elements
const TemplateWrapper = ({ children }) => {
  return (
    <div className="min-h-full w-full bg-white">
      {/* This wrapper ensures no external UI bleeds in */}
      {children}
    </div>
  );
};

const PagePreview = ({ page, content, customization, isEditing, template }) => {
  const [previewContent, setPreviewContent] = useState(content || {});
  const [previewCustomization, setPreviewCustomization] = useState(customization || {});

  useEffect(() => {
    setPreviewContent(content || {});
    setPreviewCustomization(customization || {});
  }, [content, customization]);

  // Get template category
  const templateCategory = template?.category?.toLowerCase() || page?.template?.category?.toLowerCase() || 'portfolio';

  // If in edit mode and we have explicit content, use it
  const contentToRender = isEditing ? previewContent : (page?.content || previewContent);
  const customizationToRender = isEditing ? previewCustomization : (page?.customization || previewCustomization);

  // Render the appropriate template without any layout wrappers
  const renderTemplate = () => {
    // Common props to pass to all templates
    const templateProps = {
      content: contentToRender,
      customization: customizationToRender,
      isPreview: isEditing,
      // Add a flag to tell templates to hide navigation
      hideNavigation: true,
      // Don't include any layout elements
      standalone: true
    };

    switch (templateCategory) {
      case 'portfolio':
        return (
          <TemplateWrapper>
            <PortfolioTemplate {...templateProps} />
          </TemplateWrapper>
        );
      
      case 'business':
        return (
          <TemplateWrapper>
            <BusinessCardTemplate {...templateProps} />
          </TemplateWrapper>
        );
      
      case 'blog':
        return (
          <TemplateWrapper>
            <BlogTemplate {...templateProps} />
          </TemplateWrapper>
        );
      
      default:
        return (
          <TemplateWrapper>
            <div className="p-8">
              <h1 className="text-2xl font-bold mb-4">{page?.title || 'Preview'}</h1>
              <div className="prose max-w-none">
                {contentToRender?.description || 'No content available'}
              </div>
            </div>
          </TemplateWrapper>
        );
    }
  };

  return renderTemplate();
};

export default PagePreview;