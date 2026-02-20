// src/components/templates/portfolio/PortfolioEditor.jsx
import React, { useState, useEffect } from 'react';
import { 
  Mail, MapPin, User, Code, Briefcase, Sparkles, 
  Plus, Trash2, GripVertical, ChevronDown, ChevronUp,
  Image as ImageIcon, Link, Award, Star, Layers,
  PenTool, Smartphone, Globe, Github, Twitter, Linkedin,
  Dribbble, Phone, Calendar, Download, Settings, Copy,
  CheckCircle, X, AlertCircle
} from 'lucide-react';
import DynamicImageUpload from '../../ui/DynamicImageUpload';
import ListEditor from '../../ui/ListEditor';
import ColorPicker from '../../ui/ColorPicker';
import IconSelector from '../../ui/IconSelector';

const PortfolioEditor = ({ content = {}, onContentChange, template }) => {
  const [expandedSections, setExpandedSections] = useState({
    hero: true,
    about: true,
    services: true,
    projects: true,
    testimonials: true,
    contact: true,
    footer: true
  });

  const [validationErrors, setValidationErrors] = useState({});

  // Initialize content with template default values if empty
  useEffect(() => {
    if (template?.defaultContent && Object.keys(content).length === 0) {
      onContentChange(template.defaultContent);
    }
  }, [template, content, onContentChange]);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleChange = (section, field, value) => {
    // Clear validation error for this field
    if (validationErrors[`${section}.${field}`]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[`${section}.${field}`];
        return newErrors;
      });
    }

    onContentChange({
      ...content,
      [section]: {
        ...(content[section] || {}),
        [field]: value
      }
    });
  };

  const handleArrayChange = (section, field, value) => {
    const processedValue = Array.isArray(value) 
      ? value 
      : typeof value === 'string' 
        ? value.split(',').map(item => item.trim()).filter(Boolean)
        : value;
    
    onContentChange({
      ...content,
      [section]: {
        ...(content[section] || {}),
        [field]: processedValue
      }
    });
  };

  const handleImageRemove = (section, field) => {
    handleChange(section, field, '');
  };

  const addProject = () => {
    const projects = content.projects || {};
    
    // Find the next available project number
    let nextNumber = 1;
    while (projects[`project_${nextNumber}_title`] !== undefined) {
      nextNumber++;
    }
    
    onContentChange({
      ...content,
      projects: {
        ...projects,
        [`project_${nextNumber}_enabled`]: true,
        [`project_${nextNumber}_title`]: `Project ${nextNumber}`,
        [`project_${nextNumber}_description`]: '',
        [`project_${nextNumber}_category`]: '',
        [`project_${nextNumber}_image`]: '',
        [`project_${nextNumber}_url`]: '',
        [`project_${nextNumber}_github`]: '',
        [`project_${nextNumber}_technologies`]: [],
        [`project_${nextNumber}_results`]: []
      }
    });

    // Expand projects section
    if (!expandedSections.projects) {
      setExpandedSections(prev => ({ ...prev, projects: true }));
    }
  };

  const removeProject = (projectNumber) => {
    const projects = { ...content.projects };
    
    // Remove all fields for this project
    Object.keys(projects).forEach(key => {
      if (key.includes(`project_${projectNumber}_`)) {
        delete projects[key];
      }
    });
    
    onContentChange({
      ...content,
      projects
    });
  };

  const addTestimonial = () => {
    const testimonials = content.testimonials || {};
    
    let nextNumber = 1;
    while (testimonials[`testimonial_${nextNumber}_author`] !== undefined) {
      nextNumber++;
    }
    
    onContentChange({
      ...content,
      testimonials: {
        ...testimonials,
        [`testimonial_${nextNumber}_author`]: 'New Client',
        [`testimonial_${nextNumber}_role`]: 'Position, Company',
        [`testimonial_${nextNumber}_content`]: '',
        [`testimonial_${nextNumber}_avatar`]: '',
        [`testimonial_${nextNumber}_rating`]: 5
      }
    });

    // Expand testimonials section
    if (!expandedSections.testimonials) {
      setExpandedSections(prev => ({ ...prev, testimonials: true }));
    }
  };

  const removeTestimonial = (testimonialNumber) => {
    const testimonials = { ...content.testimonials };
    
    Object.keys(testimonials).forEach(key => {
      if (key.includes(`testimonial_${testimonialNumber}_`)) {
        delete testimonials[key];
      }
    });
    
    onContentChange({
      ...content,
      testimonials
    });
  };

  // Get all active projects
  const getActiveProjects = () => {
    if (!content.projects) return [];
    
    const projects = [];
    const projectKeys = Object.keys(content.projects).filter(key => 
      key.startsWith('project_') && key.includes('_title')
    );
    
    projectKeys.forEach(key => {
      const match = key.match(/project_(\d+)_title/);
      if (match) {
        const number = parseInt(match[1]);
        if (content.projects[`project_${number}_enabled`] !== false) {
          projects.push(number);
        }
      }
    });
    
    return projects.sort((a, b) => a - b);
  };

  // Get all active testimonials
  const getActiveTestimonials = () => {
    if (!content.testimonials) return [];
    
    const testimonials = [];
    const testimonialKeys = Object.keys(content.testimonials).filter(key => 
      key.startsWith('testimonial_') && key.includes('_author')
    );
    
    testimonialKeys.forEach(key => {
      const match = key.match(/testimonial_(\d+)_author/);
      if (match) {
        testimonials.push(parseInt(match[1]));
      }
    });
    
    return testimonials.sort((a, b) => a - b);
  };

  const activeProjects = getActiveProjects();
  const activeTestimonials = getActiveTestimonials();

  return (
    <div className="space-y-6">
      {/* Hero Section Editor */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div 
          className="px-4 py-3 bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('hero')}
        >
          <h3 className="font-medium text-gray-900 flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-purple-100 flex items-center justify-center">
              <User className="w-3.5 h-3.5 text-purple-600" />
            </div>
            Hero Section
            <span className="text-xs px-2 py-0.5 bg-purple-200 text-purple-700 rounded-full">
              Required
            </span>
          </h3>
          <div className="flex items-center gap-2">
            <button className="p-1 hover:bg-gray-200 rounded">
              {expandedSections.hero ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>
        
        {expandedSections.hero && (
          <div className="p-5 space-y-5">
            {/* Profile Image - Using DynamicImageUpload */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 flex items-center gap-1">
                <ImageIcon className="w-3.5 h-3.5" />
                Profile Image <span className="text-red-500">*</span>
              </label>
              <DynamicImageUpload
                value={content?.hero?.profile_image}
                onChange={(url) => handleChange('hero', 'profile_image', url)}
                onRemove={() => handleImageRemove('hero', 'profile_image')}
                field={{
                  type: 'image',
                  label: 'Profile Image',
                  validation: {
                    maxSize: 5,
                    accept: 'image/jpeg,image/png,image/webp,image/gif,image/svg+xml'
                  },
                  galleryOptions: {
                    aspectRatio: '1:1'
                  }
                }}
              />
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={content?.hero?.full_name || ''}
                onChange={(e) => handleChange('hero', 'full_name', e.target.value)}
                placeholder="Alex Johnson"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* Professional Title */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Professional Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={content?.hero?.title || ''}
                onChange={(e) => handleChange('hero', 'title', e.target.value)}
                placeholder="Senior Product Designer & Developer"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* Tagline */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Tagline
              </label>
              <textarea
                value={content?.hero?.tagline || ''}
                onChange={(e) => handleChange('hero', 'tagline', e.target.value)}
                placeholder="Crafting digital experiences that bridge the gap between design and technology."
                rows={3}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm resize-none"
              />
              <p className="text-xs text-gray-500 mt-1 flex justify-between">
                <span>Recommended: 100-200 characters</span>
                <span>{(content?.hero?.tagline || '').length}/200</span>
              </p>
            </div>

            {/* Availability Status */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Availability Status
              </label>
              <select
                value={content?.hero?.availability || 'available'}
                onChange={(e) => handleChange('hero', 'availability', e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm"
              >
                <option value="available">✅ Available for work</option>
                <option value="freelance">💼 Open to freelance</option>
                <option value="fulltime">🔍 Seeking full-time</option>
                <option value="busy">⏰ Currently busy</option>
              </select>
            </div>

            {/* Resume URL */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Resume/CV URL
              </label>
              <div className="relative">
                <Download className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="url"
                  value={content?.hero?.resume_url || ''}
                  onChange={(e) => handleChange('hero', 'resume_url', e.target.value)}
                  placeholder="https://yourdomain.com/resume.pdf"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* About Section Editor */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div 
          className="px-4 py-3 bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('about')}
        >
          <h3 className="font-medium text-gray-900 flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center">
              <Code className="w-3.5 h-3.5 text-blue-600" />
            </div>
            About Section
          </h3>
          <button className="p-1 hover:bg-gray-200 rounded">
            {expandedSections.about ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
        
        {expandedSections.about && (
          <div className="p-5 space-y-5">
            {/* Section Title */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Section Title
              </label>
              <input
                type="text"
                value={content?.about?.about_title || ''}
                onChange={(e) => handleChange('about', 'about_title', e.target.value)}
                placeholder="Designing with Purpose"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* About Content */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                About Content <span className="text-red-500">*</span>
              </label>
              <textarea
                value={content?.about?.about_content || ''}
                onChange={(e) => handleChange('about', 'about_content', e.target.value)}
                placeholder="Tell your story, experience, and philosophy..."
                rows={5}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm resize-none"
              />
              <p className="text-xs text-gray-500 mt-1 flex justify-between">
                <span>Recommended: 150-300 characters</span>
                <span>{(content?.about?.about_content || '').length}/1000</span>
              </p>
            </div>

            {/* About Image - Using DynamicImageUpload */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 flex items-center gap-1">
                <ImageIcon className="w-3.5 h-3.5" />
                About Section Image (Optional)
              </label>
              <DynamicImageUpload
                value={content?.about?.about_image}
                onChange={(url) => handleChange('about', 'about_image', url)}
                onRemove={() => handleImageRemove('about', 'about_image')}
                field={{
                  type: 'image',
                  label: 'About Image',
                  validation: {
                    maxSize: 5,
                    accept: 'image/jpeg,image/png,image/webp,image/gif,image/svg+xml'
                  },
                  galleryOptions: {
                    aspectRatio: '16:9'
                  }
                }}
              />
            </div>

            {/* Skills */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Skills & Expertise <span className="text-red-500">*</span>
              </label>
              <ListEditor
                value={Array.isArray(content?.about?.skills) 
                  ? content.about.skills 
                  : typeof content?.about?.skills === 'string'
                    ? content.about.skills.split(',').map(s => s.trim()).filter(Boolean)
                    : []
                }
                onChange={(skills) => handleArrayChange('about', 'skills', skills)}
                placeholder="Add a skill"
                maxItems={12}
                minItems={4}
              />
              <p className="text-xs text-gray-500 mt-1">
                Add at least 4 skills (max 12)
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Services Section Editor */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div 
          className="px-4 py-3 bg-gradient-to-r from-green-50 to-emerald-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('services')}
        >
          <h3 className="font-medium text-gray-900 flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-green-100 flex items-center justify-center">
              <Briefcase className="w-3.5 h-3.5 text-green-600" />
            </div>
            Services Section
          </h3>
          <button className="p-1 hover:bg-gray-200 rounded">
            {expandedSections.services ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
        
        {expandedSections.services && (
          <div className="p-5 space-y-5">
            {/* Section Title */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Section Title
              </label>
              <input
                type="text"
                value={content?.services?.section_title || ''}
                onChange={(e) => handleChange('services', 'section_title', e.target.value)}
                placeholder="Services I Offer"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* Service 1 */}
            <div className="space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-xs font-bold text-green-700">1</span>
                  Service 1
                </h4>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Service Title
                </label>
                <input
                  type="text"
                  value={content?.services?.service_1_title || ''}
                  onChange={(e) => handleChange('services', 'service_1_title', e.target.value)}
                  placeholder="Product Design"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={content?.services?.service_1_description || ''}
                  onChange={(e) => handleChange('services', 'service_1_description', e.target.value)}
                  placeholder="End-to-end product design from concept to high-fidelity prototypes"
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Icon
                </label>
                <IconSelector
                  value={content?.services?.service_1_icon || 'PenTool'}
                  onChange={(icon) => handleChange('services', 'service_1_icon', icon)}
                />
              </div>
            </div>

            {/* Service 2 */}
            <div className="space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-xs font-bold text-green-700">2</span>
                  Service 2
                </h4>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Service Title
                </label>
                <input
                  type="text"
                  value={content?.services?.service_2_title || ''}
                  onChange={(e) => handleChange('services', 'service_2_title', e.target.value)}
                  placeholder="Frontend Development"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={content?.services?.service_2_description || ''}
                  onChange={(e) => handleChange('services', 'service_2_description', e.target.value)}
                  placeholder="Responsive, performant web applications with modern frameworks"
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Icon
                </label>
                <IconSelector
                  value={content?.services?.service_2_icon || 'Code'}
                  onChange={(icon) => handleChange('services', 'service_2_icon', icon)}
                />
              </div>
            </div>

            {/* Service 3 */}
            <div className="space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-xs font-bold text-green-700">3</span>
                  Service 3
                </h4>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Service Title
                </label>
                <input
                  type="text"
                  value={content?.services?.service_3_title || ''}
                  onChange={(e) => handleChange('services', 'service_3_title', e.target.value)}
                  placeholder="Design Systems"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={content?.services?.service_3_description || ''}
                  onChange={(e) => handleChange('services', 'service_3_description', e.target.value)}
                  placeholder="Scalable, maintainable design systems for consistent user experiences"
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Icon
                </label>
                <IconSelector
                  value={content?.services?.service_3_icon || 'Layers'}
                  onChange={(icon) => handleChange('services', 'service_3_icon', icon)}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Projects Section Editor */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div 
          className="px-4 py-3 bg-gradient-to-r from-orange-50 to-amber-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('projects')}
        >
          <h3 className="font-medium text-gray-900 flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-orange-100 flex items-center justify-center">
              <Briefcase className="w-3.5 h-3.5 text-orange-600" />
            </div>
            Projects Section
          </h3>
          <div className="flex items-center gap-2">
            <button 
              onClick={(e) => { e.stopPropagation(); addProject(); }}
              className="p-1 hover:bg-orange-200 rounded text-orange-700"
              title="Add Project"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button className="p-1 hover:bg-gray-200 rounded">
              {expandedSections.projects ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>
        
        {expandedSections.projects && (
          <div className="p-5 space-y-6">
            {/* Section Title */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Section Title
              </label>
              <input
                type="text"
                value={content?.projects?.section_title || ''}
                onChange={(e) => handleChange('projects', 'section_title', e.target.value)}
                placeholder="Selected Work"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* Section Subtitle */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Section Subtitle
              </label>
              <input
                type="text"
                value={content?.projects?.section_subtitle || ''}
                onChange={(e) => handleChange('projects', 'section_subtitle', e.target.value)}
                placeholder="Real projects with real impact"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* Dynamic Projects */}
            {activeProjects.map((projectNumber) => (
              <div 
                key={`project_${projectNumber}`}
                className="space-y-4 p-5 bg-gray-50 rounded-lg border border-gray-200 relative"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                    <GripVertical className="w-4 h-4 text-gray-400" />
                    Project {projectNumber}
                  </h4>
                  <div className="flex items-center gap-2">
                    <label className="flex items-center gap-1.5 text-xs">
                      <input
                        type="checkbox"
                        checked={content?.projects?.[`project_${projectNumber}_enabled`] !== false}
                        onChange={(e) => handleChange('projects', `project_${projectNumber}_enabled`, e.target.checked)}
                        className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                      />
                      Enabled
                    </label>
                    {projectNumber > 2 && (
                      <button
                        onClick={() => removeProject(projectNumber)}
                        className="p-1 hover:bg-red-100 rounded text-red-600"
                        title="Remove Project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
                
                {content?.projects?.[`project_${projectNumber}_enabled`] !== false && (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Project Title
                      </label>
                      <input
                        type="text"
                        value={content?.projects?.[`project_${projectNumber}_title`] || ''}
                        onChange={(e) => handleChange('projects', `project_${projectNumber}_title`, e.target.value)}
                        placeholder="Project Title"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Category
                      </label>
                      <input
                        type="text"
                        value={content?.projects?.[`project_${projectNumber}_category`] || ''}
                        onChange={(e) => handleChange('projects', `project_${projectNumber}_category`, e.target.value)}
                        placeholder="E-commerce, Fintech, etc."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Description
                      </label>
                      <textarea
                        value={content?.projects?.[`project_${projectNumber}_description`] || ''}
                        onChange={(e) => handleChange('projects', `project_${projectNumber}_description`, e.target.value)}
                        placeholder="Project description..."
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-2">
                        Project Image
                      </label>
                      <DynamicImageUpload
                        value={content?.projects?.[`project_${projectNumber}_image`]}
                        onChange={(url) => handleChange('projects', `project_${projectNumber}_image`, url)}
                        onRemove={() => handleImageRemove('projects', `project_${projectNumber}_image`)}
                        field={{
                          type: 'image',
                          label: 'Project Image',
                          validation: {
                            maxSize: 10,
                            accept: 'image/jpeg,image/png,image/webp,image/gif'
                          },
                          galleryOptions: {
                            aspectRatio: '16:9'
                          }
                        }}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Live URL
                        </label>
                        <div className="relative">
                          <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <input
                            type="url"
                            value={content?.projects?.[`project_${projectNumber}_url`] || ''}
                            onChange={(e) => handleChange('projects', `project_${projectNumber}_url`, e.target.value)}
                            placeholder="https://example.com"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          GitHub URL
                        </label>
                        <div className="relative">
                          <Github className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <input
                            type="url"
                            value={content?.projects?.[`project_${projectNumber}_github`] || ''}
                            onChange={(e) => handleChange('projects', `project_${projectNumber}_github`, e.target.value)}
                            placeholder="https://github.com/..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Technologies Used
                      </label>
                      <ListEditor
                        value={Array.isArray(content?.projects?.[`project_${projectNumber}_technologies`]) 
                          ? content.projects[`project_${projectNumber}_technologies`]
                          : []
                        }
                        onChange={(techs) => handleArrayChange('projects', `project_${projectNumber}_technologies`, techs)}
                        placeholder="Add technology"
                        maxItems={8}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Key Results
                      </label>
                      <ListEditor
                        value={Array.isArray(content?.projects?.[`project_${projectNumber}_results`]) 
                          ? content.projects[`project_${projectNumber}_results`]
                          : []
                        }
                        onChange={(results) => handleArrayChange('projects', `project_${projectNumber}_results`, results)}
                        placeholder="e.g., 45% ↑ Conversion"
                        maxItems={6}
                      />
                    </div>
                  </>
                )}
              </div>
            ))}

            {activeProjects.length === 0 && (
              <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <h4 className="text-sm font-medium text-gray-900 mb-1">No projects yet</h4>
                <p className="text-xs text-gray-500 mb-4">Add your first project to showcase your work</p>
                <button
                  onClick={addProject}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600 text-white text-sm rounded-lg hover:bg-orange-700"
                >
                  <Plus className="w-4 h-4" />
                  Add Project
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Testimonials Section Editor */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div 
          className="px-4 py-3 bg-gradient-to-r from-pink-50 to-rose-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('testimonials')}
        >
          <h3 className="font-medium text-gray-900 flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-pink-100 flex items-center justify-center">
              <Star className="w-3.5 h-3.5 text-pink-600" />
            </div>
            Testimonials Section
          </h3>
          <div className="flex items-center gap-2">
            <button 
              onClick={(e) => { e.stopPropagation(); addTestimonial(); }}
              className="p-1 hover:bg-pink-200 rounded text-pink-700"
              title="Add Testimonial"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button className="p-1 hover:bg-gray-200 rounded">
              {expandedSections.testimonials ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>
        
        {expandedSections.testimonials && (
          <div className="p-5 space-y-6">
            {/* Section Title */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Section Title
              </label>
              <input
                type="text"
                value={content?.testimonials?.section_title || ''}
                onChange={(e) => handleChange('testimonials', 'section_title', e.target.value)}
                placeholder="Kind Words"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* Dynamic Testimonials */}
            {activeTestimonials.map((testimonialNumber) => (
              <div 
                key={`testimonial_${testimonialNumber}`}
                className="space-y-4 p-5 bg-gray-50 rounded-lg border border-gray-200 relative"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-pink-100 flex items-center justify-center text-xs font-bold text-pink-700">
                      {testimonialNumber}
                    </span>
                    Testimonial {testimonialNumber}
                  </h4>
                  {testimonialNumber > 2 && (
                    <button
                      onClick={() => removeTestimonial(testimonialNumber)}
                      className="p-1 hover:bg-red-100 rounded text-red-600"
                      title="Remove Testimonial"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Author Name
                    </label>
                    <input
                      type="text"
                      value={content?.testimonials?.[`testimonial_${testimonialNumber}_author`] || ''}
                      onChange={(e) => handleChange('testimonials', `testimonial_${testimonialNumber}_author`, e.target.value)}
                      placeholder="Author Name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Role & Company
                    </label>
                    <input
                      type="text"
                      value={content?.testimonials?.[`testimonial_${testimonialNumber}_role`] || ''}
                      onChange={(e) => handleChange('testimonials', `testimonial_${testimonialNumber}_role`, e.target.value)}
                      placeholder="Position, Company"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Testimonial Content
                  </label>
                  <textarea
                    value={content?.testimonials?.[`testimonial_${testimonialNumber}_content`] || ''}
                    onChange={(e) => handleChange('testimonials', `testimonial_${testimonialNumber}_content`, e.target.value)}
                    placeholder="Testimonial text..."
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">
                      Avatar
                    </label>
                    <DynamicImageUpload
                      value={content?.testimonials?.[`testimonial_${testimonialNumber}_avatar`]}
                      onChange={(url) => handleChange('testimonials', `testimonial_${testimonialNumber}_avatar`, url)}
                      onRemove={() => handleImageRemove('testimonials', `testimonial_${testimonialNumber}_avatar`)}
                      field={{
                        type: 'image',
                        label: 'Avatar',
                        validation: {
                          maxSize: 2,
                          accept: 'image/jpeg,image/png,image/webp,image/gif'
                        },
                        galleryOptions: {
                          aspectRatio: '1:1'
                        }
                      }}
                      circle
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Rating (1-5)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="1"
                        max="5"
                        value={content?.testimonials?.[`testimonial_${testimonialNumber}_rating`] || 5}
                        onChange={(e) => handleChange('testimonials', `testimonial_${testimonialNumber}_rating`, parseInt(e.target.value))}
                        className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                      />
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${
                              i < (content?.testimonials?.[`testimonial_${testimonialNumber}_rating`] || 5) 
                                ? 'fill-yellow-400 text-yellow-400' 
                                : 'text-gray-300'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {activeTestimonials.length === 0 && (
              <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                <Star className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <h4 className="text-sm font-medium text-gray-900 mb-1">No testimonials yet</h4>
                <p className="text-xs text-gray-500 mb-4">Add testimonials from your clients</p>
                <button
                  onClick={addTestimonial}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-pink-600 text-white text-sm rounded-lg hover:bg-pink-700"
                >
                  <Plus className="w-4 h-4" />
                  Add Testimonial
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Contact Section Editor */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div 
          className="px-4 py-3 bg-gradient-to-r from-indigo-50 to-blue-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('contact')}
        >
          <h3 className="font-medium text-gray-900 flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-indigo-100 flex items-center justify-center">
              <Mail className="w-3.5 h-3.5 text-indigo-600" />
            </div>
            Contact Section
          </h3>
          <button className="p-1 hover:bg-gray-200 rounded">
            {expandedSections.contact ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
        
        {expandedSections.contact && (
          <div className="p-5 space-y-5">
            {/* Section Title */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Section Title
              </label>
              <input
                type="text"
                value={content?.contact?.contact_title || ''}
                onChange={(e) => handleChange('contact', 'contact_title', e.target.value)}
                placeholder="Let's Create Something Amazing"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* Section Subtitle */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Section Subtitle
              </label>
              <input
                type="text"
                value={content?.contact?.contact_subtitle || ''}
                onChange={(e) => handleChange('contact', 'contact_subtitle', e.target.value)}
                placeholder="Have a project in mind? I'd love to hear about it."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="email"
                  value={content?.contact?.email || ''}
                  onChange={(e) => handleChange('contact', 'email', e.target.value)}
                  placeholder="alex@creativestudio.com"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Phone Number (Optional)
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="tel"
                  value={content?.contact?.phone || ''}
                  onChange={(e) => handleChange('contact', 'phone', e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  value={content?.contact?.location || ''}
                  onChange={(e) => handleChange('contact', 'location', e.target.value)}
                  placeholder="San Francisco, CA / Remote"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* Calendly URL */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Scheduling URL (Optional)
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="url"
                  value={content?.contact?.calendly_url || ''}
                  onChange={(e) => handleChange('contact', 'calendly_url', e.target.value)}
                  placeholder="https://calendly.com/yourname"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* Social Links */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">
                Social Media Links
              </label>
              <div className="space-y-3">
                <div className="relative">
                  <Github className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="url"
                    value={content?.contact?.github_url || ''}
                    onChange={(e) => handleChange('contact', 'github_url', e.target.value)}
                    placeholder="https://github.com/username"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                  />
                </div>

                <div className="relative">
                  <Linkedin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="url"
                    value={content?.contact?.linkedin_url || ''}
                    onChange={(e) => handleChange('contact', 'linkedin_url', e.target.value)}
                    placeholder="https://linkedin.com/in/username"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                  />
                </div>

                <div className="relative">
                  <Twitter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="url"
                    value={content?.contact?.twitter_url || ''}
                    onChange={(e) => handleChange('contact', 'twitter_url', e.target.value)}
                    placeholder="https://twitter.com/username"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                  />
                </div>

                <div className="relative">
                  <Dribbble className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="url"
                    value={content?.contact?.dribbble_url || ''}
                    onChange={(e) => handleChange('contact', 'dribbble_url', e.target.value)}
                    placeholder="https://dribbble.com/username"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Section Editor */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div 
          className="px-4 py-3 bg-gradient-to-r from-gray-50 to-slate-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection('footer')}
        >
          <h3 className="font-medium text-gray-900 flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gray-200 flex items-center justify-center">
              <Settings className="w-3.5 h-3.5 text-gray-600" />
            </div>
            Footer Settings
          </h3>
          <button className="p-1 hover:bg-gray-200 rounded">
            {expandedSections.footer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
        
        {expandedSections.footer && (
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Show Copyright
                </label>
                <p className="text-xs text-gray-500">Display copyright notice in footer</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={content?.footer?.show_copyright !== false}
                  onChange={(e) => handleChange('footer', 'show_copyright', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>

            {content?.footer?.show_copyright !== false && (
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Copyright Text
                </label>
                <input
                  type="text"
                  value={content?.footer?.copyright_text || 'All rights reserved.'}
                  onChange={(e) => handleChange('footer', 'copyright_text', e.target.value)}
                  placeholder="All rights reserved."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Show Social Links
                </label>
                <p className="text-xs text-gray-500">Display social media icons in footer</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={content?.footer?.show_social !== false}
                  onChange={(e) => handleChange('footer', 'show_social', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Template Info */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-100">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-purple-900 mb-1">
              {template?.name || 'Modern Portfolio Pro Template'}
            </h4>
            <p className="text-xs text-purple-700">
              {template?.description || 'Complete portfolio solution with 7 sections, image galleries, testimonials, and full customization.'}
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="px-2 py-1 bg-white/60 rounded-md text-xs text-purple-700 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Document Service API
              </span>
              <span className="px-2 py-1 bg-white/60 rounded-md text-xs text-purple-700 flex items-center gap-1">
                <ImageIcon className="w-3 h-3" /> Image Upload
              </span>
              <span className="px-2 py-1 bg-white/60 rounded-md text-xs text-purple-700 flex items-center gap-1">
                <Star className="w-3 h-3" /> Testimonials
              </span>
              <span className="px-2 py-1 bg-white/60 rounded-md text-xs text-purple-700 flex items-center gap-1">
                <Briefcase className="w-3 h-3" /> Dynamic Projects
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioEditor;