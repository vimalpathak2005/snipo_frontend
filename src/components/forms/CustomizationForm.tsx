// components/forms/CustomizationForm.tsx
import React, { useState } from 'react';
import { Palette, Type, Eye, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

interface CustomizationFormProps {
  initialData?: {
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
  onSave: (data: any) => void;
  onPreview?: (data: any) => void;
}

export const CustomizationForm: React.FC<CustomizationFormProps> = ({
  initialData = {},
  onSave,
  onPreview
}) => {
  const [formData, setFormData] = useState({
    colors: {
      primary: initialData.colors?.primary || '#7C3AED',
      secondary: initialData.colors?.secondary || '#06B6D4',
      background: initialData.colors?.background || '#FFFFFF',
      text: initialData.colors?.text || '#1E293B',
    },
    fonts: {
      heading: initialData.fonts?.heading || 'Inter',
      body: initialData.fonts?.body || 'Inter',
    }
  });

  const handleColorChange = (colorField: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      colors: {
        ...prev.colors,
        [colorField]: value
      }
    }));
  };

  const handleFontChange = (fontField: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      fonts: {
        ...prev.fonts,
        [fontField]: value
      }
    }));
  };

  const presetThemes = [
    {
      name: 'Modern Purple',
      colors: {
        primary: '#7C3AED',
        secondary: '#06B6D4',
        background: '#FFFFFF',
        text: '#1E293B'
      }
    },
    {
      name: 'Professional Blue',
      colors: {
        primary: '#2563EB',
        secondary: '#0EA5E9',
        background: '#F8FAFC',
        text: '#0F172A'
      }
    },
    {
      name: 'Creative Orange',
      colors: {
        primary: '#EA580C',
        secondary: '#F59E0B',
        background: '#FFF7ED',
        text: '#431407'
      }
    },
    {
      name: 'Minimal Dark',
      colors: {
        primary: '#FFFFFF',
        secondary: '#F1F5F9',
        background: '#0F172A',
        text: '#F1F5F9'
      }
    }
  ];

  const fontOptions = ['Inter', 'Montserrat', 'Roboto', 'Open Sans', 'Poppins', 'Playfair Display', 'Lato'];

  const applyPreset = (preset: any) => {
    setFormData(prev => ({
      ...prev,
      colors: preset.colors
    }));
    toast.success(`Applied ${preset.name} theme`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    toast.success('Customization saved successfully');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Customize Portfolio</h2>
          <p className="text-muted-foreground">
            Customize colors, fonts, and styling
          </p>
        </div>
        <div className="flex items-center gap-2">
          {onPreview && (
            <Button
              type="button"
              variant="outline"
              onClick={() => onPreview(formData)}
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
          )}
          <Button type="submit">
            <Palette className="h-4 w-4 mr-2" />
            Save Customization
          </Button>
        </div>
      </div>

      <Separator />

      {/* Color Customization */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Palette className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Colors</CardTitle>
              <CardDescription>Choose your color scheme</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Preset Themes */}
          <div>
            <h4 className="font-medium mb-3">Quick Themes</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {presetThemes.map((preset, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="p-3 rounded-lg border hover:border-primary transition-colors text-left"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: preset.colors.primary }}
                    />
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: preset.colors.secondary }}
                    />
                    <span className="text-sm font-medium">{preset.name}</span>
                  </div>
                  <div className="flex gap-1">
                    <div
                      className="h-2 flex-1 rounded"
                      style={{ backgroundColor: preset.colors.primary }}
                    />
                    <div
                      className="h-2 flex-1 rounded"
                      style={{ backgroundColor: preset.colors.secondary }}
                    />
                    <div
                      className="h-2 flex-1 rounded"
                      style={{ backgroundColor: preset.colors.background }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Color Picker */}
          <div>
            <h4 className="font-medium mb-3">Custom Colors</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="color-primary">Primary Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="color-primary"
                    value={formData.colors.primary}
                    onChange={(e) => handleColorChange('primary', e.target.value)}
                    placeholder="#7C3AED"
                  />
                  <input
                    type="color"
                    value={formData.colors.primary}
                    onChange={(e) => handleColorChange('primary', e.target.value)}
                    className="w-12 h-10 cursor-pointer rounded border"
                  />
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div
                    className="w-8 h-8 rounded border"
                    style={{ backgroundColor: formData.colors.primary }}
                  />
                  <span className="text-sm text-muted-foreground">
                    {formData.colors.primary}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="color-secondary">Secondary Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="color-secondary"
                    value={formData.colors.secondary}
                    onChange={(e) => handleColorChange('secondary', e.target.value)}
                    placeholder="#06B6D4"
                  />
                  <input
                    type="color"
                    value={formData.colors.secondary}
                    onChange={(e) => handleColorChange('secondary', e.target.value)}
                    className="w-12 h-10 cursor-pointer rounded border"
                  />
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div
                    className="w-8 h-8 rounded border"
                    style={{ backgroundColor: formData.colors.secondary }}
                  />
                  <span className="text-sm text-muted-foreground">
                    {formData.colors.secondary}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="color-background">Background Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="color-background"
                    value={formData.colors.background}
                    onChange={(e) => handleColorChange('background', e.target.value)}
                    placeholder="#FFFFFF"
                  />
                  <input
                    type="color"
                    value={formData.colors.background}
                    onChange={(e) => handleColorChange('background', e.target.value)}
                    className="w-12 h-10 cursor-pointer rounded border"
                  />
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div
                    className="w-8 h-8 rounded border"
                    style={{ backgroundColor: formData.colors.background }}
                  />
                  <span className="text-sm text-muted-foreground">
                    {formData.colors.background}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="color-text">Text Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="color-text"
                    value={formData.colors.text}
                    onChange={(e) => handleColorChange('text', e.target.value)}
                    placeholder="#1E293B"
                  />
                  <input
                    type="color"
                    value={formData.colors.text}
                    onChange={(e) => handleColorChange('text', e.target.value)}
                    className="w-12 h-10 cursor-pointer rounded border"
                  />
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div
                    className="w-8 h-8 rounded border"
                    style={{ backgroundColor: formData.colors.text }}
                  />
                  <span className="text-sm text-muted-foreground">
                    {formData.colors.text}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Font Customization */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Type className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Typography</CardTitle>
              <CardDescription>Choose fonts for your portfolio</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="font-heading">Heading Font</Label>
                <select
                  id="font-heading"
                  value={formData.fonts.heading}
                  onChange={(e) => handleFontChange('heading', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border"
                >
                  {fontOptions.map((font) => (
                    <option key={font} value={font}>{font}</option>
                  ))}
                </select>
                <div className="p-4 rounded-lg border mt-2">
                  <h3 
                    className="text-2xl font-bold"
                    style={{ fontFamily: formData.fonts.heading }}
                  >
                    Sample Heading
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    This is how your headings will look
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="font-body">Body Font</Label>
                <select
                  id="font-body"
                  value={formData.fonts.body}
                  onChange={(e) => handleFontChange('body', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border"
                >
                  {fontOptions.map((font) => (
                    <option key={font} value={font}>{font}</option>
                  ))}
                </select>
                <div className="p-4 rounded-lg border mt-2">
                  <p 
                    className="leading-relaxed"
                    style={{ fontFamily: formData.fonts.body }}
                  >
                    This is how your body text will look. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Preview Section */}
      <Card>
        <CardHeader>
          <CardTitle>Live Preview</CardTitle>
          <CardDescription>
            See how your customization looks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-xl border p-6">
            <div 
              className="p-4 rounded-lg"
              style={{ backgroundColor: formData.colors.primary }}
            >
              <h3 
                className="text-xl font-bold text-white"
                style={{ fontFamily: formData.fonts.heading }}
              >
                Primary Color Preview
              </h3>
              <p className="text-white/80 mt-2" style={{ fontFamily: formData.fonts.body }}>
                This section uses your primary color
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div 
                className="p-4 rounded-lg border"
                style={{ backgroundColor: formData.colors.background }}
              >
                <div 
                  className="text-lg font-bold mb-2"
                  style={{ color: formData.colors.text, fontFamily: formData.fonts.heading }}
                >
                  Background & Text
                </div>
                <p 
                  className="text-sm"
                  style={{ color: formData.colors.text, fontFamily: formData.fonts.body }}
                >
                  This shows your background with text color
                </p>
              </div>
              
              <div className="p-4 rounded-lg border">
                <div 
                  className="text-lg font-bold mb-2"
                  style={{ color: formData.colors.secondary, fontFamily: formData.fonts.heading }}
                >
                  Secondary Color
                </div>
                <p 
                  className="text-sm text-muted-foreground"
                  style={{ fontFamily: formData.fonts.body }}
                >
                  This uses your secondary color
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </form>
  );
};