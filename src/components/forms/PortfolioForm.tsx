// src/components/forms/PortfolioForm.tsx
import React, { useState, useEffect } from 'react';
import { 
  Save, X, Eye, Upload, Image as ImageIcon,
  Users, Briefcase, Sparkles, FileText,
  Zap, Globe, MapPin, Mail, Phone,
  ChevronUp, ChevronDown, LayoutGrid,
  Target, Folder, Link, Plus, Trash2,
  CheckCircle
} from 'lucide-react';
import { toast } from 'sonner';

interface PortfolioFormProps {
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
  };
  onSave: (data: any) => void;
  onCancel: () => void;
  onPreview?: (data: any) => void;
  isSaving?: boolean;
}

interface FormData {
  hero: {
    full_name: string;
    title: string;
    tagline: string;
    profile_image: string;
    location: string;
  };
  about: {
    about_title: string;
    about_content: string;
    skills: string;
  };
  projects: {
    section_title: string;
    project_1_title: string;
    project_1_desc: string;
    project_2_title: string;
    project_2_desc: string;
  };
  contact: {
    contact_title: string;
    email: string;
    location: string;
    website: string;
    phone: string;
  };
}

interface ExpandedSections {
  hero: boolean;
  about: boolean;
  projects: boolean;
  contact: boolean;
}

export const PortfolioForm: React.FC<PortfolioFormProps> = ({
  initialData = {},
  onSave,
  onCancel,
  onPreview,
  isSaving = false
}) => {
  const [formData, setFormData] = useState<FormData>({
    hero: {
      full_name: '',
      title: '',
      tagline: '',
      profile_image: '',
      location: ''
    },
    about: {
      about_title: '',
      about_content: '',
      skills: ''
    },
    projects: {
      section_title: '',
      project_1_title: '',
      project_1_desc: '',
      project_2_title: '',
      project_2_desc: ''
    },
    contact: {
      contact_title: '',
      email: '',
      location: '',
      website: '',
      phone: ''
    }
  });

  const [expandedSections, setExpandedSections] = useState<ExpandedSections>({
    hero: true,
    about: true,
    projects: true,
    contact: true
  });

  const [newSkill, setNewSkill] = useState('');
  const [skillsArray, setSkillsArray] = useState<string[]>([]);

  // Initialize form data
  useEffect(() => {
    const initialFormData: FormData = {
      hero: {
        full_name: initialData.hero?.full_name || '',
        title: initialData.hero?.title || '',
        tagline: initialData.hero?.tagline || '',
        profile_image: initialData.hero?.profile_image || '',
        location: initialData.hero?.location || ''
      },
      about: {
        about_title: initialData.about?.about_title || 'About Me',
        about_content: initialData.about?.about_content || '',
        skills: initialData.about?.skills || ''
      },
      projects: {
        section_title: initialData.projects?.section_title || 'Featured Projects',
        project_1_title: initialData.projects?.project_1_title || '',
        project_1_desc: initialData.projects?.project_1_desc || '',
        project_2_title: initialData.projects?.project_2_title || '',
        project_2_desc: initialData.projects?.project_2_desc || ''
      },
      contact: {
        contact_title: initialData.contact?.contact_title || 'Get In Touch',
        email: initialData.contact?.email || '',
        location: initialData.contact?.location || '',
        website: initialData.contact?.website || '',
        phone: initialData.contact?.phone || ''
      }
    };
    
    setFormData(initialFormData);
    
    // Parse skills into array
    const skills = initialData.about?.skills?.split(',').map(s => s.trim()).filter(s => s) || [];
    setSkillsArray(skills);
  }, [initialData]);

  useEffect(() => {
    // Update skills string when array changes
    setFormData(prev => ({
      ...prev,
      about: {
        ...prev.about,
        skills: skillsArray.join(', ')
      }
    }));
  }, [skillsArray]);

  const handleInputChange = (section: keyof FormData, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !skillsArray.includes(newSkill.trim())) {
      setSkillsArray(prev => [...prev, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSkillsArray(prev => prev.filter(s => s !== skill));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newSkill.trim()) {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const toggleSection = (section: keyof ExpandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('Image size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        handleInputChange('hero', 'profile_image', reader.result as string);
        toast.success('Image uploaded successfully');
      };
      reader.onerror = () => {
        toast.error('Failed to upload image');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    const errors: string[] = [];
    if (!formData.hero.full_name.trim()) errors.push('Full name is required');
    if (!formData.hero.title.trim()) errors.push('Professional title is required');
    if (!formData.about.about_content.trim()) errors.push('About content is required');
    if (!formData.contact.email.trim()) errors.push('Email is required');
    
    if (errors.length > 0) {
      errors.forEach(error => toast.error(error));
      return;
    }
    
    onSave(formData);
  };

  const renderSkillTag = (skill: string, index: number) => (
    <div
      key={index}
      className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full"
    >
      <span className="text-sm font-medium">{skill}</span>
      <button
        type="button"
        onClick={() => handleRemoveSkill(skill)}
        className="text-blue-500 hover:text-blue-700"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <form onSubmit={handleSubmit} className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 p-6 bg-white rounded-xl shadow-sm border">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Edit Portfolio</h1>
              <p className="text-gray-600 mt-1">
                Customize your portfolio with your information
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {onPreview && (
                <button
                  type="button"
                  onClick={() => onPreview(formData)}
                  className="flex items-center gap-2 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Eye size={18} />
                  Preview
                </button>
              )}
              <button
                type="button"
                onClick={onCancel}
                className="flex items-center gap-2 px-4 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <X size={18} />
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="flex items-center gap-2 px-4 py-2.5 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="mb-6 bg-white rounded-xl shadow-sm border overflow-hidden">
          <div 
            className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={() => toggleSection('hero')}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <LayoutGrid size={20} className="text-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Hero Section</h2>
                <p className="text-sm text-gray-600">Your introduction and profile</p>
              </div>
            </div>
            <button
              type="button"
              className="p-1 text-gray-500 hover:text-gray-700"
            >
              {expandedSections.hero ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
          </div>
          
          {expandedSections.hero && (
            <div className="p-6 pt-0 border-t">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Left Column - Form Fields */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="hero-full_name" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <Users size={16} />
                      Full Name *
                    </label>
                    <input
                      id="hero-full_name"
                      type="text"
                      value={formData.hero.full_name}
                      onChange={(e) => handleInputChange('hero', 'full_name', e.target.value)}
                      placeholder="Alex Johnson"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="hero-title" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <Briefcase size={16} />
                      Professional Title *
                    </label>
                    <input
                      id="hero-title"
                      type="text"
                      value={formData.hero.title}
                      onChange={(e) => handleInputChange('hero', 'title', e.target.value)}
                      placeholder="Senior Designer & Developer"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="hero-tagline" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <Sparkles size={16} />
                      Tagline
                    </label>
                    <textarea
                      id="hero-tagline"
                      value={formData.hero.tagline}
                      onChange={(e) => handleInputChange('hero', 'tagline', e.target.value)}
                      placeholder="I create beautiful digital experiences that solve real problems..."
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="hero-location" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <MapPin size={16} />
                      Location
                    </label>
                    <input
                      id="hero-location"
                      type="text"
                      value={formData.hero.location}
                      onChange={(e) => handleInputChange('hero', 'location', e.target.value)}
                      placeholder="San Francisco, CA"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                </div>
                
                {/* Right Column - Image Upload */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <ImageIcon size={16} />
                      Profile Image
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={formData.hero.profile_image}
                        onChange={(e) => handleInputChange('hero', 'profile_image', e.target.value)}
                        placeholder="https://example.com/profile.jpg"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleImageUpload}
                        />
                        <div className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
                          <Upload size={18} />
                          Upload
                        </div>
                      </label>
                    </div>
                    <p className="text-xs text-gray-500">
                      Supports JPG, PNG, WebP. Max 5MB. Recommended: 400×400px
                    </p>
                    
                    {formData.hero.profile_image && (
                      <div className="mt-4">
                        <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
                        <div className="flex items-center gap-4">
                          <img
                            src={formData.hero.profile_image}
                            alt="Profile Preview"
                            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                          />
                          <button
                            type="button"
                            onClick={() => handleInputChange('hero', 'profile_image', '')}
                            className="text-sm text-red-600 hover:text-red-700"
                          >
                            Remove Image
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Hero Preview Card */}
                  <div className="p-4 rounded-lg border border-gray-200 bg-gray-50">
                    <h4 className="font-medium text-gray-900 mb-3">Preview</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        {formData.hero.profile_image ? (
                          <img
                            src={formData.hero.profile_image}
                            alt="Preview"
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                            <span className="text-lg font-bold text-blue-600">
                              {formData.hero.full_name?.charAt(0) || 'A'}
                            </span>
                          </div>
                        )}
                        <div>
                          <p className="font-bold text-lg text-gray-900">
                            {formData.hero.full_name || 'Your Name'}
                          </p>
                          <p className="text-blue-600">
                            {formData.hero.title || 'Your Title'}
                          </p>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {formData.hero.tagline || 'Your tagline will appear here...'}
                      </p>
                      {formData.hero.location && (
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <MapPin size={14} />
                          {formData.hero.location}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* About Section */}
        <div className="mb-6 bg-white rounded-xl shadow-sm border overflow-hidden">
          <div 
            className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={() => toggleSection('about')}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100">
                <Users size={20} className="text-green-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">About Section</h2>
                <p className="text-sm text-gray-600">Tell your story and showcase skills</p>
              </div>
            </div>
            <button
              type="button"
              className="p-1 text-gray-500 hover:text-gray-700"
            >
              {expandedSections.about ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
          </div>
          
          {expandedSections.about && (
            <div className="p-6 pt-0 border-t">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="about-about_title" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <FileText size={16} />
                    Section Title
                  </label>
                  <input
                    id="about-about_title"
                    type="text"
                    value={formData.about.about_title}
                    onChange={(e) => handleInputChange('about', 'about_title', e.target.value)}
                    placeholder="About Me"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="about-about_content" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <FileText size={16} />
                    About Content *
                  </label>
                  <textarea
                    id="about-about_content"
                    value={formData.about.about_content}
                    onChange={(e) => handleInputChange('about', 'about_content', e.target.value)}
                    placeholder="Tell your story... Share your journey, passion, and what makes you unique."
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                    required
                  />
                  <p className="text-xs text-gray-500">
                    Write 2-3 paragraphs about yourself, your background, and your approach to work.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                      <Zap size={16} />
                      Skills
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Add a skill"
                        className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                      <button
                        type="button"
                        onClick={handleAddSkill}
                        disabled={!newSkill.trim()}
                        className="px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        <Plus size={18} />
                        Add
                      </button>
                    </div>
                  </div>
                  
                  {skillsArray.length > 0 ? (
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Your Skills:</p>
                      <div className="flex flex-wrap gap-2">
                        {skillsArray.map((skill, index) => renderSkillTag(skill, index))}
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        Skills will be displayed as: {skillsArray.join(', ')}
                      </p>
                    </div>
                  ) : (
                    <div className="p-4 rounded-lg border border-dashed border-gray-300 text-center">
                      <p className="text-gray-500">No skills added yet. Add skills to showcase your expertise.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Projects Section */}
        <div className="mb-6 bg-white rounded-xl shadow-sm border overflow-hidden">
          <div 
            className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={() => toggleSection('projects')}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100">
                <Briefcase size={20} className="text-purple-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Projects Section</h2>
                <p className="text-sm text-gray-600">Showcase your best work</p>
              </div>
            </div>
            <button
              type="button"
              className="p-1 text-gray-500 hover:text-gray-700"
            >
              {expandedSections.projects ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
          </div>
          
          {expandedSections.projects && (
            <div className="p-6 pt-0 border-t">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="projects-section_title" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <FileText size={16} />
                    Section Title
                  </label>
                  <input
                    id="projects-section_title"
                    type="text"
                    value={formData.projects.section_title}
                    onChange={(e) => handleInputChange('projects', 'section_title', e.target.value)}
                    placeholder="Featured Projects"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>
                
                <div className="space-y-8">
                  {/* Project 1 */}
                  <div className="p-4 rounded-lg border border-gray-200">
                    <h3 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
                      <Folder size={18} className="text-blue-600" />
                      Project 1
                    </h3>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label htmlFor="project-1-title" className="text-sm font-medium text-gray-700">
                          Project Title
                        </label>
                        <input
                          id="project-1-title"
                          type="text"
                          value={formData.projects.project_1_title}
                          onChange={(e) => handleInputChange('projects', 'project_1_title', e.target.value)}
                          placeholder="E-commerce Website Redesign"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="project-1-desc" className="text-sm font-medium text-gray-700">
                          Description
                        </label>
                        <textarea
                          id="project-1-desc"
                          value={formData.projects.project_1_desc}
                          onChange={(e) => handleInputChange('projects', 'project_1_desc', e.target.value)}
                          placeholder="Describe the project, your role, technologies used, and the outcome..."
                          rows={4}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Project 2 */}
                  <div className="p-4 rounded-lg border border-gray-200">
                    <h3 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
                      <Folder size={18} className="text-blue-600" />
                      Project 2
                    </h3>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label htmlFor="project-2-title" className="text-sm font-medium text-gray-700">
                          Project Title
                        </label>
                        <input
                          id="project-2-title"
                          type="text"
                          value={formData.projects.project_2_title}
                          onChange={(e) => handleInputChange('projects', 'project_2_title', e.target.value)}
                          placeholder="Mobile Banking App"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="project-2-desc" className="text-sm font-medium text-gray-700">
                          Description
                        </label>
                        <textarea
                          id="project-2-desc"
                          value={formData.projects.project_2_desc}
                          onChange={(e) => handleInputChange('projects', 'project_2_desc', e.target.value)}
                          placeholder="Describe the project, your role, technologies used, and the outcome..."
                          rows={4}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Projects Preview */}
                <div className="p-4 rounded-lg border border-gray-200 bg-gray-50">
                  <h4 className="font-medium text-gray-900 mb-3">Projects Preview</h4>
                  <div className="space-y-4">
                    {formData.projects.project_1_title && (
                      <div className="p-3 bg-white rounded border">
                        <p className="font-medium text-gray-900">{formData.projects.project_1_title}</p>
                        {formData.projects.project_1_desc && (
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                            {formData.projects.project_1_desc}
                          </p>
                        )}
                      </div>
                    )}
                    {formData.projects.project_2_title && (
                      <div className="p-3 bg-white rounded border">
                        <p className="font-medium text-gray-900">{formData.projects.project_2_title}</p>
                        {formData.projects.project_2_desc && (
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                            {formData.projects.project_2_desc}
                          </p>
                        )}
                      </div>
                    )}
                    {!formData.projects.project_1_title && !formData.projects.project_2_title && (
                      <p className="text-gray-500 text-center py-4">
                        No projects added yet. Add projects to showcase your work.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Contact Section */}
        <div className="mb-6 bg-white rounded-xl shadow-sm border overflow-hidden">
          <div 
            className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={() => toggleSection('contact')}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-100">
                <Mail size={20} className="text-orange-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Contact Section</h2>
                <p className="text-sm text-gray-600">How people can reach you</p>
              </div>
            </div>
            <button
              type="button"
              className="p-1 text-gray-500 hover:text-gray-700"
            >
              {expandedSections.contact ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
          </div>
          
          {expandedSections.contact && (
            <div className="p-6 pt-0 border-t">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="contact-contact_title" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <FileText size={16} />
                    Section Title
                  </label>
                  <input
                    id="contact-contact_title"
                    type="text"
                    value={formData.contact.contact_title}
                    onChange={(e) => handleInputChange('contact', 'contact_title', e.target.value)}
                    placeholder="Get In Touch"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        <Mail size={16} />
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.contact.email}
                        onChange={(e) => handleInputChange('contact', 'email', e.target.value)}
                        placeholder="hello@example.com"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="contact-phone" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        <Phone size={16} />
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.contact.phone}
                        onChange={(e) => handleInputChange('contact', 'phone', e.target.value)}
                        placeholder="+1 (123) 456-7890"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="contact-location" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        <MapPin size={16} />
                        Location
                      </label>
                      <input
                        id="contact-location"
                        type="text"
                        value={formData.contact.location}
                        onChange={(e) => handleInputChange('contact', 'location', e.target.value)}
                        placeholder="San Francisco, CA"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="contact-website" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        <Globe size={16} />
                        Website/Portfolio URL
                      </label>
                      <input
                        id="contact-website"
                        type="url"
                        value={formData.contact.website}
                        onChange={(e) => handleInputChange('contact', 'website', e.target.value)}
                        placeholder="https://yourportfolio.com"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
                
                {/* Contact Preview */}
                <div className="p-4 rounded-lg border border-gray-200 bg-gray-50">
                  <h4 className="font-medium text-gray-900 mb-3">Contact Preview</h4>
                  <div className="space-y-3">
                    {formData.contact.email && (
                      <div className="flex items-center gap-3 p-3 bg-white rounded border">
                        <div className="p-2 rounded-lg bg-blue-100">
                          <Mail size={18} className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Email</p>
                          <p className="font-medium text-gray-900">{formData.contact.email}</p>
                        </div>
                      </div>
                    )}
                    {formData.contact.phone && (
                      <div className="flex items-center gap-3 p-3 bg-white rounded border">
                        <div className="p-2 rounded-lg bg-blue-100">
                          <Phone size={18} className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Phone</p>
                          <p className="font-medium text-gray-900">{formData.contact.phone}</p>
                        </div>
                      </div>
                    )}
                    {formData.contact.location && (
                      <div className="flex items-center gap-3 p-3 bg-white rounded border">
                        <div className="p-2 rounded-lg bg-blue-100">
                          <MapPin size={18} className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Location</p>
                          <p className="font-medium text-gray-900">{formData.contact.location}</p>
                        </div>
                      </div>
                    )}
                    {formData.contact.website && (
                      <div className="flex items-center gap-3 p-3 bg-white rounded border">
                        <div className="p-2 rounded-lg bg-blue-100">
                          <Globe size={18} className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Website</p>
                          <p className="font-medium text-gray-900 truncate">{formData.contact.website}</p>
                        </div>
                      </div>
                    )}
                    {!formData.contact.email && !formData.contact.phone && !formData.contact.location && !formData.contact.website && (
                      <p className="text-gray-500 text-center py-4">
                        No contact information added yet. Add at least your email address.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Action Bar */}
        <div className="sticky bottom-0 bg-white border-t p-4 rounded-t-xl shadow-lg">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-gray-600">
                <p>Make sure all required fields (*) are filled before saving.</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-6 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSaving ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Saving Changes...
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      Save Portfolio
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};