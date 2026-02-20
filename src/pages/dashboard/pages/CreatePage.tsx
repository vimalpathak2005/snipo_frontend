// src/pages/dashboard/pages/CreatePage.tsx - UPDATED
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom'; // Added Link import
import { 
  ArrowLeft, Save, Eye, Palette, Settings, 
  CheckCircle, AlertCircle, Zap, Sparkles,
  Upload, Image as ImageIcon, Link2, Globe,
  FileText // Added FileText import
} from 'lucide-react';
// ... rest of the code remains the same
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { pagesAPI } from '@/lib/api';

interface Field {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  required: boolean;
  defaultValue: string;
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
  };
}

interface Section {
  id: string;
  type: string;
  title: string;
  description: string;
  layout: string;
  fields: Field[];
}

interface Template {
  _id: string;
  name: string;
  description: string;
  structure: {
    sections: Section[];
    settings: {
      colors: {
        primary: string;
        secondary: string;
        background: string;
        text: string;
      };
      fonts: {
        primary: string;
        secondary: string;
      };
    };
  };
}

export function CreatePage() {
  const { templateId } = useParams<{ templateId: string }>();
  const navigate = useNavigate();
  const [template, setTemplate] = useState<Template | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [pageData, setPageData] = useState({
    title: '',
    slug: '',
    content: {} as Record<string, any>,
    customization: {
      colors: {
        primary: '#7C3AED',
        secondary: '#06B6D4',
        background: '#FFFFFF',
        text: '#1E293B'
      },
      fonts: {
        heading: 'Inter',
        body: 'Inter'
      }
    },
    settings: {
      seo: {
        title: '',
        description: '',
        keywords: ''
      },
      social: {
        enabled: true,
        platforms: []
      }
    }
  });

  const [slugAvailable, setSlugAvailable] = useState<boolean | null>(null);
  const [checkingSlug, setCheckingSlug] = useState(false);

  useEffect(() => {
    fetchTemplate();
  }, [templateId]);

  const fetchTemplate = async () => {
    try {
      setLoading(true);
      const response = await pagesAPI.getTemplate(templateId!);
      
      if (response.success && response.template) {
        setTemplate(response.template);
        
        // Initialize page data with template defaults
        const defaultContent: Record<string, any> = {};
        
        response.template.structure?.sections?.forEach((section: Section) => {
          section.fields.forEach((field: Field) => {
            if (!defaultContent[section.id]) {
              defaultContent[section.id] = {};
            }
            defaultContent[section.id][field.id] = field.defaultValue || '';
          });
        });
        
        setPageData(prev => ({
          ...prev,
          title: response.template.name,
          slug: generateSlug(response.template.name),
          content: defaultContent,
          customization: response.template.structure?.settings || prev.customization
        }));
        
        // Auto-check slug availability
        checkSlugAvailability(generateSlug(response.template.name));
      } else {
        toast.error('Failed to load template');
        navigate('/dashboard/pages/templates');
      }
    } catch (error) {
      toast.error('Error loading template');
      console.error(error);
      navigate('/dashboard/pages/templates');
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const checkSlugAvailability = async (slug: string) => {
    if (!slug.trim()) return;
    
    setCheckingSlug(true);
    try {
      const response = await pagesAPI.checkSlugAvailability(slug);
      setSlugAvailable(response.available);
      
      if (!response.available && response.suggestions?.length > 0) {
        // Auto-suggest first available slug
        setPageData(prev => ({ ...prev, slug: response.suggestions[0] }));
        checkSlugAvailability(response.suggestions[0]);
      }
    } catch (error) {
      console.error('Failed to check slug:', error);
    } finally {
      setCheckingSlug(false);
    }
  };

  const handleSlugChange = (value: string) => {
    const slug = generateSlug(value);
    setPageData(prev => ({ ...prev, slug }));
    
    // Debounce slug check
    const timer = setTimeout(() => {
      checkSlugAvailability(slug);
    }, 500);
    
    return () => clearTimeout(timer);
  };

  const handleFieldChange = (sectionId: string, fieldId: string, value: string) => {
    setPageData(prev => ({
      ...prev,
      content: {
        ...prev.content,
        [sectionId]: {
          ...prev.content[sectionId],
          [fieldId]: value
        }
      }
    }));
  };

  const validateForm = () => {
    if (!pageData.title.trim()) {
      toast.error('Page title is required');
      return false;
    }
    
    if (!pageData.slug.trim()) {
      toast.error('Page slug is required');
      return false;
    }
    
    if (slugAvailable === false) {
      toast.error('Please choose a different slug');
      return false;
    }
    
    // Validate required fields
    if (template?.structure?.sections) {
      for (const section of template.structure.sections) {
        for (const field of section.fields) {
          if (field.required && (!pageData.content[section.id]?.[field.id]?.trim())) {
            toast.error(`${field.label} is required`);
            return false;
          }
        }
      }
    }
    
    return true;
  };

  const handleSave = async (publish = false) => {
    if (!validateForm()) return;
    
    setSaving(true);
    try {
      const response = await pagesAPI.createPage({
        templateId: templateId!,
        title: pageData.title,
        slug: pageData.slug,
        content: pageData.content,
        customization: pageData.customization,
        settings: pageData.settings,
        isPublished: publish
      });
      
      if (response.success && response.page) {
        toast.success(`Page ${publish ? 'published' : 'saved'} successfully!`);
        if (publish) {
          navigate(`/dashboard/pages/${response.page._id}/analytics`);
        } else {
          navigate(`/dashboard/pages/${response.page._id}/edit`);
        }
      } else {
        toast.error(response.error || 'Failed to save page');
      }
    } catch (error) {
      toast.error('Error saving page');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  if (loading || !template) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading template...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Button variant="ghost" size="sm" asChild className="mb-2">
            <Link to="/dashboard/pages/templates">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Templates
            </Link>
          </Button>
          <h1 className="text-3xl font-bold tracking-tight">Create Page</h1>
          <p className="text-muted-foreground">
            Using template: <span className="font-semibold">{template.name}</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => handleSave(false)}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Draft'}
          </Button>
          <Button
            onClick={() => handleSave(true)}
            disabled={saving}
            className="bg-gradient-to-r from-primary to-accent"
          >
            <Globe className="mr-2 h-4 w-4" />
            {saving ? 'Publishing...' : 'Publish Page'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Page Settings Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Page Settings
              </CardTitle>
              <CardDescription>
                Configure your page's basic information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Page Title *</Label>
                <Input
                  id="title"
                  value={pageData.title}
                  onChange={(e) => setPageData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="My Awesome Page"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="slug">
                  Page URL Slug *
                  {slugAvailable !== null && (
                    <span className={`ml-2 text-xs font-medium ${slugAvailable ? 'text-green-600' : 'text-red-600'}`}>
                      {slugAvailable ? '✓ Available' : '✗ Not available'}
                    </span>
                  )}
                </Label>
                <div className="flex items-center gap-2">
                  <div className="text-sm text-muted-foreground flex-shrink-0">
                    {window.location.origin}/m/
                  </div>
                  <Input
                    id="slug"
                    value={pageData.slug}
                    onChange={(e) => handleSlugChange(e.target.value)}
                    placeholder="my-awesome-page"
                    className={slugAvailable === false ? 'border-red-500' : ''}
                  />
                </div>
                {checkingSlug && (
                  <p className="text-xs text-muted-foreground">Checking availability...</p>
                )}
                {slugAvailable === false && (
                  <p className="text-xs text-red-600">This slug is already taken. Try a different one.</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Page Description</Label>
                <Textarea
                  id="description"
                  value={pageData.settings.seo.description}
                  onChange={(e) => setPageData(prev => ({
                    ...prev,
                    settings: {
                      ...prev.settings,
                      seo: { ...prev.settings.seo, description: e.target.value }
                    }
                  }))}
                  placeholder="Brief description of your page"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Template Sections */}
          <Tabs defaultValue={template.structure.sections[0]?.id || 'general'}>
            <TabsList className="grid grid-cols-2 md:grid-cols-4">
              {template.structure.sections.map((section) => (
                <TabsTrigger key={section.id} value={section.id}>
                  {section.title}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {template.structure.sections.map((section) => (
              <TabsContent key={section.id} value={section.id} className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>{section.title}</CardTitle>
                    <CardDescription>{section.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {section.fields.map((field) => {
                      const value = pageData.content[section.id]?.[field.id] || '';
                      
                      return (
                        <div key={field.id} className="space-y-2">
                          <Label htmlFor={field.id}>
                            {field.label}
                            {field.required && <span className="text-red-500 ml-1">*</span>}
                          </Label>
                          
                          {field.type === 'textarea' ? (
                            <Textarea
                              id={field.id}
                              value={value}
                              onChange={(e) => handleFieldChange(section.id, field.id, e.target.value)}
                              placeholder={field.placeholder}
                              rows={4}
                            />
                          ) : field.type === 'image' ? (
                            <div className="space-y-2">
                              <Input
                                id={field.id}
                                value={value}
                                onChange={(e) => handleFieldChange(section.id, field.id, e.target.value)}
                                placeholder={field.placeholder}
                              />
                              {value && (
                                <div className="mt-2">
                                  <img
                                    src={value}
                                    alt="Preview"
                                    className="max-w-xs rounded-lg border"
                                    onError={(e) => {
                                      e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Image+Not+Found';
                                    }}
                                  />
                                </div>
                              )}
                            </div>
                          ) : (
                            <Input
                              id={field.id}
                              type={field.type === 'email' ? 'email' : field.type === 'url' ? 'url' : 'text'}
                              value={value}
                              onChange={(e) => handleFieldChange(section.id, field.id, e.target.value)}
                              placeholder={field.placeholder}
                            />
                          )}
                          
                          {field.validation && (
                            <div className="text-xs text-muted-foreground">
                              {field.validation.minLength && (
                                <div>Minimum {field.validation.minLength} characters</div>
                              )}
                              {field.validation.maxLength && (
                                <div>Maximum {field.validation.maxLength} characters</div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Right Column - Preview & Actions */}
        <div className="space-y-6">
          {/* Quick Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Quick Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden border">
                <div className="h-full flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <FileText className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-1">{pageData.title || 'Untitled Page'}</h3>
                    <p className="text-sm text-muted-foreground">
                      {template.name} Template
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" disabled>
                <Eye className="mr-2 h-4 w-4" />
                Preview Page
              </Button>
            </CardFooter>
          </Card>

          {/* Template Info */}
          <Card>
            <CardHeader>
              <CardTitle>Template Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Name</span>
                <span className="font-medium">{template.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Sections</span>
                <span className="font-medium">{template.structure.sections.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Fields</span>
                <span className="font-medium">
                  {template.structure.sections.reduce((acc, section) => acc + section.fields.length, 0)}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Color Customization */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Colors
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(pageData.customization.colors).map(([key, value]) => (
                <div key={key} className="space-y-2">
                  <Label className="capitalize">{key} Color</Label>
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-8 h-8 rounded border"
                      style={{ backgroundColor: value }}
                    />
                    <Input
                      value={value}
                      onChange={(e) => setPageData(prev => ({
                        ...prev,
                        customization: {
                          ...prev.customization,
                          colors: {
                            ...prev.customization.colors,
                            [key]: e.target.value
                          }
                        }
                      }))}
                      className="flex-1 font-mono text-sm"
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" disabled={saving}>
                <Save className="mr-2 h-4 w-4" />
                Save as Draft
              </Button>
              <Button variant="outline" className="w-full justify-start" disabled={saving}>
                <Link2 className="mr-2 h-4 w-4" />
                Customize SEO
              </Button>
              <Button variant="outline" className="w-full justify-start" disabled={saving}>
                <ImageIcon className="mr-2 h-4 w-4" />
                Upload Images
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}