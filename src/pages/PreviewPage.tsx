import React from 'react';
import { useParams } from 'react-router-dom';
import { TemplateRouter } from '@/components/TemplateRouter';

export function PreviewPage() {
  const { shortId } = useParams<{ shortId: string }>();
  
  // This would fetch preview data from the API
  // For now, using a mock for demonstration
  
  const mockPage = {
    title: "Preview Page",
    content: {
      hero: {
        full_name: "Preview User",
        title: "This is a preview",
        tagline: "Changes are not saved yet",
        profile_image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop"
      },
      about: {
        title: "About Preview",
        content: "This is a preview of how your page will look. Make changes in the editor.",
        skills: "Preview, Demonstration, Example"
      }
    },
    template: {
      name: "Portfolio Template",
      slug: "portfolio"
    },
    customization: {
      colors: {
        primary: "#7C3AED",
        secondary: "#06B6D4",
        background: "#FFFFFF",
        text: "#1E293B"
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b p-4 bg-yellow-50 text-yellow-800 text-center">
        <p className="text-sm font-medium">
          🚧 This is a preview. Changes are not saved until you publish.
        </p>
      </div>
      <TemplateRouter page={mockPage} isPreview={true} />
    </div>
  );
}