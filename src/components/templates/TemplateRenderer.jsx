// src/components/templates/TemplateRenderer.jsx
import React from 'react';
import PortfolioTemplate from './portfolio/PortfolioTemplate';
import BusinessTemplate from './business/BusinessCardTemplate';
// import EcommerceTemplate from './ecommerce/EcommerceTemplate';
import BlogTemplate from './blog/BlogTemplate';
// import LandingTemplate from './landing/LandingTemplate';
// import ResumeTemplate from './resume/ResumeTemplate';

const TemplateRenderer = ({ 
  template, 
  content, 
  customization = {}, 
  isPreview = false,
  page = null 
}) => {
  const templateCategory = template?.category || page?.template?.category || 'default';

  const templateProps = {
    content,
    customization,
    isPreview,
    page,
    template
  };

  switch (templateCategory?.toLowerCase()) {
    case 'portfolio':
      return <PortfolioTemplate {...templateProps} />;
    case 'business':
      return <BusinessTemplate {...templateProps} />;
    // case 'ecommerce':
    //   return <EcommerceTemplate {...templateProps} />;
    case 'blog':
      return <BlogTemplate {...templateProps} />;
    // case 'landing':
    //   return <LandingTemplate {...templateProps} />;
    // case 'resume':
    //   return <ResumeTemplate {...templateProps} />;
    default:
      return (
        <div className="min-h-screen bg-white p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {content?.hero?.full_name || page?.title || 'Your Page'}
            </h1>
            <p className="text-xl text-gray-600">
              {content?.hero?.tagline || 'Content goes here...'}
            </p>
          </div>
        </div>
      );
  }
};

export default TemplateRenderer;