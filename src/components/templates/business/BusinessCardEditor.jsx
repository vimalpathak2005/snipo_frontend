// src/components/templates/business/BusinessCardEditor.jsx
import React, { useState, useEffect } from 'react';
import { 
  CreditCard, User, Mail, Phone, MapPin, Globe, 
  Briefcase, Building, QrCode, Download, Calendar,
  Linkedin, Twitter, Github, Dribbble, Instagram,
  Youtube, Facebook, MessageCircle, Headphones,
  Zap, TrendingUp, Award, Star, Settings,
  Plus, Trash2, ChevronDown, ChevronUp, GripVertical,
  Palette, Type, Sparkles, Image as ImageIcon,
  Clock, Users, Target, CheckCircle, Shield,
  Smartphone, Laptop, ExternalLink, Copy,
  Hash, AtSign, Link, Map, Clock3, Flag,
  Trophy, GraduationCap, Languages, Heart,
  Briefcase as BriefcaseIcon, Eye, EyeOff,
  Printer, Video
} from 'lucide-react';

// Custom icons for platforms not in lucide-react
import { 
  FaBehance, 
  FaTelegram, 
  FaTiktok,
  FaSlack,
  FaDiscord,
  FaSignal 
} from 'react-icons/fa';
import { SiCalendly } from 'react-icons/si';

import DynamicImageUpload from '../../ui/DynamicImageUpload';
import ListEditor from '../../ui/ListEditor';
import ColorPicker from '../../ui/ColorPicker';
import IconSelector from '../../ui/IconSelector';
import QRCodeGenerator from '../../ui/QRCodeGenerator';
import BusinessCardPreview from './BusinessCardPreview';

const BusinessCardEditor = ({ content = {}, onContentChange, template }) => {
  const [expandedSections, setExpandedSections] = useState({
    card_design: true,
    personal_info: true,
    contact_details: true,
    location_info: false,
    social_networks: false,
    additional_info: false,
    branding: false,
    services_products: false,
    testimonials_business: false,
    cta_appointment: false,
    footer_business: false,
    analytics: false
  });

  const [validationErrors, setValidationErrors] = useState({});
  const [activeTab, setActiveTab] = useState('design');
  const [previewMode, setPreviewMode] = useState('desktop');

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

  const getFullName = () => {
    const first = content?.personal_info?.first_name || '';
    const last = content?.personal_info?.last_name || '';
    const display = content?.personal_info?.display_name;
    return display || `${first} ${last}`.trim();
  };

  const getInitials = () => {
    const first = content?.personal_info?.first_name || '';
    const last = content?.personal_info?.last_name || '';
    return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
  };

  const getFullAddress = () => {
    const addr = content?.location_info || {};
    const parts = [
      addr.street_address,
      addr.suite_unit,
      addr.city,
      addr.state,
      addr.zip_code,
      addr.country
    ].filter(Boolean);
    return parts.join(', ');
  };

  // Update full_address when location fields change
  useEffect(() => {
    const fullAddress = getFullAddress();
    if (fullAddress !== content?.location_info?.full_address) {
      handleChange('location_info', 'full_address', fullAddress);
    }
  }, [
    content?.location_info?.street_address,
    content?.location_info?.suite_unit,
    content?.location_info?.city,
    content?.location_info?.state,
    content?.location_info?.zip_code,
    content?.location_info?.country
  ]);

  // ========== TABS ==========
  const tabs = [
    { id: 'design', label: 'Card Design', icon: CreditCard },
    { id: 'info', label: 'Personal Info', icon: User },
    { id: 'contact', label: 'Contact', icon: Mail },
    { id: 'social', label: 'Social', icon: Linkedin },
    { id: 'branding', label: 'Branding', icon: Palette },
    { id: 'advanced', label: 'Advanced', icon: Settings }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Left Column - Editor */}
      <div className="flex-1 space-y-6">
        {/* Tab Navigation */}
        <div className="bg-white rounded-xl border border-gray-200 p-1 flex flex-wrap">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-4 py-2.5 text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ========== TAB: CARD DESIGN ========== */}
        {activeTab === 'design' && (
          <div className="space-y-6">
            {/* Card Design Section */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 flex items-center justify-between">
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center">
                    <CreditCard className="w-3.5 h-3.5 text-blue-600" />
                  </div>
                  Card Layout & Style
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-1 bg-blue-200 text-blue-700 rounded-full">
                    Required
                  </span>
                  <button 
                    onClick={() => toggleSection('card_design')}
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    {expandedSections.card_design ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              {expandedSections.card_design && (
                <div className="p-5 space-y-5">
                  {/* Card Preview Mini */}
                  <div 
                    className="rounded-lg p-4 mb-2 transition-all"
                    style={{
                      background: content?.branding?.gradient_background 
                        ? `linear-gradient(135deg, ${content.branding.gradient_start || '#2563EB'}, ${content.branding.gradient_end || '#7C3AED'})`
                        : content?.branding?.background_color || '#FFFFFF',
                      color: content?.branding?.text_color || '#1F2937',
                      border: '1px solid rgba(0,0,0,0.1)',
                      boxShadow: content?.branding?.box_shadow === 'none' ? 'none' : 
                               content?.branding?.box_shadow === 'sm' ? '0 1px 2px 0 rgba(0,0,0,0.05)' :
                               content?.branding?.box_shadow === 'md' ? '0 4px 6px -1px rgba(0,0,0,0.1)' :
                               content?.branding?.box_shadow === 'lg' ? '0 10px 15px -3px rgba(0,0,0,0.1)' :
                               '0 20px 25px -5px rgba(0,0,0,0.1)'
                    }}
                  >
                    <div className="flex items-center gap-3">
                      {content?.personal_info?.profile_photo ? (
                        <img 
                          src={content.personal_info.profile_photo} 
                          alt="Profile"
                          className="w-12 h-12 rounded-full object-cover border-2 border-white"
                        />
                      ) : (
                        <div 
                          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                          style={{ background: content?.branding?.primary_color || '#2563EB' }}
                        >
                          {getInitials() || 'JD'}
                        </div>
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold" style={{ color: content?.branding?.text_color || '#1F2937' }}>
                            {getFullName() || 'John Doe'}
                          </span>
                          <span className="text-xs px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                            {content?.card_design?.card_layout || 'modern'}
                          </span>
                        </div>
                        <p className="text-sm" style={{ color: content?.branding?.text_color || '#4B5563' }}>
                          {content?.personal_info?.professional_title || 'CEO & Founder'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Card Layout Style
                      </label>
                      <select
                        value={content?.card_design?.card_layout || 'modern'}
                        onChange={(e) => handleChange('card_design', 'card_layout', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                      >
                        <option value="modern">🏢 Modern - Clean & Professional</option>
                        <option value="creative">🎨 Creative - Bold & Artistic</option>
                        <option value="classic">🏛️ Classic - Traditional & Elegant</option>
                        <option value="minimalist">💎 Minimalist - Simple & Clean</option>
                        <option value="executive">🌟 Executive - Premium & Sophisticated</option>
                        <option value="corporate">🎯 Corporate - Business Ready</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Card Orientation
                      </label>
                      <select
                        value={content?.card_design?.card_orientation || 'horizontal'}
                        onChange={(e) => handleChange('card_design', 'card_orientation', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                      >
                        <option value="horizontal">↔️ Horizontal (Landscape)</option>
                        <option value="vertical">↕️ Vertical (Portrait)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Card Size
                      </label>
                      <select
                        value={content?.card_design?.card_size || 'standard'}
                        onChange={(e) => handleChange('card_design', 'card_size', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                      >
                        <option value="standard">📇 Standard (3.5" × 2")</option>
                        <option value="square">🃏 Square (2.5" × 2.5")</option>
                        <option value="compact">📱 Compact (3" × 1.5")</option>
                        <option value="large">🖼️ Large (4" × 2.5")</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Border Style
                      </label>
                      <select
                        value={content?.card_design?.border_style || 'rounded'}
                        onChange={(e) => handleChange('card_design', 'border_style', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                      >
                        <option value="rounded">🟣 Rounded Corners</option>
                        <option value="square">🔲 Square Corners</option>
                        <option value="double">💫 Double Border</option>
                        <option value="shadow">✨ Shadow Box</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Accent Element Position
                    </label>
                    <select
                      value={content?.card_design?.accent_position || 'left'}
                      onChange={(e) => handleChange('card_design', 'accent_position', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                    >
                      <option value="left">⬅️ Left Side</option>
                      <option value="right">➡️ Right Side</option>
                      <option value="top">⬆️ Top</option>
                      <option value="bottom">⬇️ Bottom</option>
                      <option value="diagonal">🔄 Diagonal</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* QR Code & vCard Section */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="px-4 py-3 bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200 flex items-center justify-between">
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-purple-100 flex items-center justify-center">
                    <QrCode className="w-3.5 h-3.5 text-purple-600" />
                  </div>
                  QR Code & vCard
                </h3>
              </div>
              <div className="p-5">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="flex items-center gap-2 mb-3">
                      <input
                        type="checkbox"
                        checked={content?.contact_details?.qr_code !== false}
                        onChange={(e) => handleChange('contact_details', 'qr_code', e.target.checked)}
                        className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="text-sm font-medium text-gray-700">Enable QR Code</span>
                    </label>
                    
                    {content?.contact_details?.qr_code !== false && (
                      <>
                        <label className="block text-xs font-medium text-gray-700 mb-1 mt-2">
                          QR Code Content
                        </label>
                        <select
                          value={content?.contact_details?.qr_content || 'vcard'}
                          onChange={(e) => handleChange('contact_details', 'qr_content', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm"
                        >
                          <option value="vcard">📇 vCard (Full Contact)</option>
                          <option value="url">🔗 This Page URL</option>
                          <option value="email">📧 Email Address</option>
                          <option value="phone">📞 Phone Number</option>
                          <option value="whatsapp">📱 WhatsApp</option>
                        </select>

                        {/* QR Code Preview */}
                        <div className="mt-4 p-3 bg-gray-50 rounded-lg flex items-center justify-center">
                          <QRCodeGenerator 
                            value={
                              content?.contact_details?.qr_content === 'vcard' ? `BEGIN:VCARD
VERSION:3.0
FN:${getFullName()}
TITLE:${content?.personal_info?.professional_title || ''}
ORG:${content?.personal_info?.company_name || ''}
EMAIL:${content?.contact_details?.work_email || ''}
TEL:${content?.contact_details?.work_phone || ''}
ADR:;;${getFullAddress() || ''}
END:VCARD` :
                              content?.contact_details?.qr_content === 'email' ? content?.contact_details?.work_email :
                              content?.contact_details?.qr_content === 'phone' ? content?.contact_details?.work_phone :
                              content?.contact_details?.qr_content === 'whatsapp' ? `https://wa.me/${content?.contact_details?.work_phone?.replace(/\D/g, '')}` :
                              window.location.href
                            }
                            size={120}
                          />
                        </div>
                      </>
                    )}
                  </div>

                  <div>
                    <label className="flex items-center gap-2 mb-3">
                      <input
                        type="checkbox"
                        checked={content?.contact_details?.vcard_download !== false}
                        onChange={(e) => handleChange('contact_details', 'vcard_download', e.target.checked)}
                        className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="text-sm font-medium text-gray-700">Enable vCard Download</span>
                    </label>
                    
                    {content?.contact_details?.vcard_download !== false && (
                      <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-2">
                          Visitors can download your contact information as a vCard file.
                        </p>
                        <button className="px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2">
                          <Download className="w-4 h-4" />
                          Download vCard (Preview)
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========== TAB: PERSONAL INFO ========== */}
        {activeTab === 'info' && (
          <div className="space-y-6">
            {/* Personal Information Section */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="px-4 py-3 bg-gradient-to-r from-green-50 to-emerald-50 border-b border-gray-200 flex items-center justify-between">
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-green-100 flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-green-600" />
                  </div>
                  Personal Information
                </h3>
              </div>
              <div className="p-5 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={content?.personal_info?.first_name || ''}
                      onChange={(e) => handleChange('personal_info', 'first_name', e.target.value)}
                      placeholder="John"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={content?.personal_info?.last_name || ''}
                      onChange={(e) => handleChange('personal_info', 'last_name', e.target.value)}
                      placeholder="Doe"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={content?.personal_info?.display_name || ''}
                    onChange={(e) => handleChange('personal_info', 'display_name', e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Leave blank to combine first and last name
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Name Suffix
                    </label>
                    <select
                      value={content?.personal_info?.suffix || ''}
                      onChange={(e) => handleChange('personal_info', 'suffix', e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                    >
                      <option value="">None</option>
                      <option value="Jr.">Jr.</option>
                      <option value="Sr.">Sr.</option>
                      <option value="II">II</option>
                      <option value="III">III</option>
                      <option value="IV">IV</option>
                      <option value="PhD">PhD</option>
                      <option value="MD">MD</option>
                      <option value="Esq.">Esq.</option>
                      <option value="CPA">CPA</option>
                      <option value="PE">PE</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Years of Experience
                    </label>
                    <input
                      type="number"
                      value={content?.additional_info?.years_experience || ''}
                      onChange={(e) => handleChange('additional_info', 'years_experience', parseInt(e.target.value))}
                      placeholder="15"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Professional Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={content?.personal_info?.professional_title || ''}
                    onChange={(e) => handleChange('personal_info', 'professional_title', e.target.value)}
                    placeholder="CEO & Founder"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Department/Team
                  </label>
                  <input
                    type="text"
                    value={content?.personal_info?.department || ''}
                    onChange={(e) => handleChange('personal_info', 'department', e.target.value)}
                    placeholder="Executive Leadership"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Company/Organization <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={content?.personal_info?.company_name || ''}
                    onChange={(e) => handleChange('personal_info', 'company_name', e.target.value)}
                    placeholder="Acme Corporation"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Company Tagline
                  </label>
                  <input
                    type="text"
                    value={content?.personal_info?.company_tagline || ''}
                    onChange={(e) => handleChange('personal_info', 'company_tagline', e.target.value)}
                    placeholder="Innovating the future"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2 flex items-center gap-1">
                      <ImageIcon className="w-3.5 h-3.5" />
                      Profile Photo
                    </label>
                    <DynamicImageUpload
                      value={content?.personal_info?.profile_photo}
                      onChange={(url) => handleChange('personal_info', 'profile_photo', url)}
                      onRemove={() => handleImageRemove('personal_info', 'profile_photo')}
                      field={{
                        type: 'image',
                        label: 'Profile Photo',
                        validation: {
                          maxSize: 5,
                          accept: 'image/jpeg,image/png,image/webp'
                        },
                        galleryOptions: {
                          aspectRatio: '1:1'
                        }
                      }}
                      circle
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2 flex items-center gap-1">
                      <Building className="w-3.5 h-3.5" />
                      Company Logo
                    </label>
                    <DynamicImageUpload
                      value={content?.personal_info?.company_logo}
                      onChange={(url) => handleChange('personal_info', 'company_logo', url)}
                      onRemove={() => handleImageRemove('personal_info', 'company_logo')}
                      field={{
                        type: 'image',
                        label: 'Company Logo',
                        validation: {
                          maxSize: 5,
                          accept: 'image/jpeg,image/png,image/webp,image/svg+xml'
                        },
                        galleryOptions: {
                          aspectRatio: '1:1'
                        }
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="initials_badge"
                    checked={content?.personal_info?.initials_badge || false}
                    onChange={(e) => handleChange('personal_info', 'initials_badge', e.target.checked)}
                    className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                  />
                  <label htmlFor="initials_badge" className="text-sm text-gray-700">
                    Show initials badge when no photo is available
                  </label>
                </div>
              </div>
            </div>

            {/* Professional Bio */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-gray-200">
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center">
                    <BriefcaseIcon className="w-3.5 h-3.5 text-blue-600" />
                  </div>
                  Professional Bio
                </h3>
              </div>
              <div className="p-5">
                <textarea
                  value={content?.additional_info?.bio || ''}
                  onChange={(e) => handleChange('additional_info', 'bio', e.target.value)}
                  placeholder="Brief professional summary..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm resize-none"
                />
                <p className="text-xs text-gray-500 mt-1 flex justify-between">
                  <span>Maximum 300 characters</span>
                  <span>{(content?.additional_info?.bio || '').length}/300</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ========== TAB: CONTACT ========== */}
        {activeTab === 'contact' && (
          <div className="space-y-6">
            {/* Contact Details */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="px-4 py-3 bg-gradient-to-r from-orange-50 to-amber-50 border-b border-gray-200">
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-orange-100 flex items-center justify-center">
                    <Mail className="w-3.5 h-3.5 text-orange-600" />
                  </div>
                  Contact Information
                </h3>
              </div>
              <div className="p-5 space-y-5">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Work Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="email"
                      value={content?.contact_details?.work_email || ''}
                      onChange={(e) => handleChange('contact_details', 'work_email', e.target.value)}
                      placeholder="john.doe@company.com"
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Personal Email (Optional)
                  </label>
                  <div className="relative">
                    <AtSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="email"
                      value={content?.contact_details?.personal_email || ''}
                      onChange={(e) => handleChange('contact_details', 'personal_email', e.target.value)}
                      placeholder="john@gmail.com"
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Work Phone
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="tel"
                        value={content?.contact_details?.work_phone || ''}
                        onChange={(e) => handleChange('contact_details', 'work_phone', e.target.value)}
                        placeholder="+1 (555) 123-4567"
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Mobile Phone
                    </label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="tel"
                        value={content?.contact_details?.mobile_phone || ''}
                        onChange={(e) => handleChange('contact_details', 'mobile_phone', e.target.value)}
                        placeholder="+1 (555) 987-6543"
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Fax Number (Optional)
                  </label>
                  <div className="relative">
                    <Printer className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="tel"
                      value={content?.contact_details?.fax || ''}
                      onChange={(e) => handleChange('contact_details', 'fax', e.target.value)}
                      placeholder="+1 (555) 555-5555"
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Personal Website
                    </label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="url"
                        value={content?.contact_details?.website || ''}
                        onChange={(e) => handleChange('contact_details', 'website', e.target.value)}
                        placeholder="https://www.johndoe.com"
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Company Website
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="url"
                        value={content?.contact_details?.company_website || ''}
                        onChange={(e) => handleChange('contact_details', 'company_website', e.target.value)}
                        placeholder="https://www.acme.com"
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Location Section */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div 
                className="px-4 py-3 bg-gradient-to-r from-indigo-50 to-blue-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
                onClick={() => toggleSection('location_info')}
              >
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-indigo-100 flex items-center justify-center">
                    <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                  </div>
                  Office Location
                </h3>
                <button className="p-1 hover:bg-gray-200 rounded">
                  {expandedSections.location_info ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
              
              {expandedSections.location_info && (
                <div className="p-5 space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Street Address
                      </label>
                      <input
                        type="text"
                        value={content?.location_info?.street_address || ''}
                        onChange={(e) => handleChange('location_info', 'street_address', e.target.value)}
                        placeholder="123 Business Ave"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Suite/Unit
                      </label>
                      <input
                        type="text"
                        value={content?.location_info?.suite_unit || ''}
                        onChange={(e) => handleChange('location_info', 'suite_unit', e.target.value)}
                        placeholder="Suite 100"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        value={content?.location_info?.city || ''}
                        onChange={(e) => handleChange('location_info', 'city', e.target.value)}
                        placeholder="San Francisco"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        State/Province
                      </label>
                      <input
                        type="text"
                        value={content?.location_info?.state || ''}
                        onChange={(e) => handleChange('location_info', 'state', e.target.value)}
                        placeholder="CA"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        ZIP/Postal Code
                      </label>
                      <input
                        type="text"
                        value={content?.location_info?.zip_code || ''}
                        onChange={(e) => handleChange('location_info', 'zip_code', e.target.value)}
                        placeholder="94105"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Country
                      </label>
                      <input
                        type="text"
                        value={content?.location_info?.country || ''}
                        onChange={(e) => handleChange('location_info', 'country', e.target.value)}
                        placeholder="United States"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Google Maps Link
                    </label>
                    <div className="relative">
                      <Map className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="url"
                        value={content?.location_info?.map_link || ''}
                        onChange={(e) => handleChange('location_info', 'map_link', e.target.value)}
                        placeholder="https://maps.google.com/?q=..."
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Office Hours
                    </label>
                    <textarea
                      value={content?.location_info?.office_hours || ''}
                      onChange={(e) => handleChange('location_info', 'office_hours', e.target.value)}
                      placeholder="Monday - Friday: 9:00 AM - 5:00 PM"
                      rows={3}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Time Zone
                      </label>
                      <select
                        value={content?.location_info?.timezone || 'PST'}
                        onChange={(e) => handleChange('location_info', 'timezone', e.target.value)}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
                      >
                        <option value="PST">🌎 Pacific Time (PT)</option>
                        <option value="MST">🌎 Mountain Time (MT)</option>
                        <option value="CST">🌎 Central Time (CT)</option>
                        <option value="EST">🌎 Eastern Time (ET)</option>
                        <option value="GMT">🌍 GMT/UTC</option>
                        <option value="CET">🌍 Central European Time (CET)</option>
                        <option value="IST">🌏 India Standard Time (IST)</option>
                        <option value="JST">🌏 Japan Standard Time (JST)</option>
                        <option value="AET">🌏 Australian Eastern Time (AET)</option>
                      </select>
                    </div>
                    <div className="flex items-center">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={content?.location_info?.remote_only || false}
                          onChange={(e) => handleChange('location_info', 'remote_only', e.target.checked)}
                          className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-sm text-gray-700">Remote Only (No physical office)</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Full Address (Auto-generated)
                    </label>
                    <textarea
                      value={content?.location_info?.full_address || ''}
                      readOnly
                      rows={2}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-600 resize-none"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

       {/* ========== TAB: SOCIAL ========== */}
{activeTab === 'social' && (
  <div className="space-y-6">
    {/* Social Networks */}
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <div 
        className="px-4 py-3 bg-gradient-to-r from-pink-50 to-rose-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
        onClick={() => toggleSection('social_networks')}
      >
        <h3 className="font-medium text-gray-900 flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-pink-100 flex items-center justify-center">
            <Linkedin className="w-3.5 h-3.5 text-pink-600" />
          </div>
          Social & Professional Networks
        </h3>
        <button className="p-1 hover:bg-gray-200 rounded">
          {expandedSections.social_networks ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>
      
      {expandedSections.social_networks && (
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {/* LinkedIn */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Linkedin className="w-3.5 h-3.5 text-[#0077B5]" />
                LinkedIn Profile
              </label>
              <div className="relative">
                <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="url"
                  value={content?.social_networks?.linkedin_url || ''}
                  onChange={(e) => handleChange('social_networks', 'linkedin_url', e.target.value)}
                  placeholder="https://linkedin.com/in/johndoe"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* Twitter/X */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Twitter className="w-3.5 h-3.5 text-[#1DA1F2]" />
                Twitter/X Profile
              </label>
              <div className="relative">
                <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="url"
                  value={content?.social_networks?.twitter_url || ''}
                  onChange={(e) => handleChange('social_networks', 'twitter_url', e.target.value)}
                  placeholder="https://twitter.com/johndoe"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* GitHub */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Github className="w-3.5 h-3.5" />
                GitHub Profile
              </label>
              <div className="relative">
                <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="url"
                  value={content?.social_networks?.github_url || ''}
                  onChange={(e) => handleChange('social_networks', 'github_url', e.target.value)}
                  placeholder="https://github.com/johndoe"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* Dribbble */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Dribbble className="w-3.5 h-3.5 text-[#EA4C89]" />
                Dribbble Profile
              </label>
              <div className="relative">
                <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="url"
                  value={content?.social_networks?.dribbble_url || ''}
                  onChange={(e) => handleChange('social_networks', 'dribbble_url', e.target.value)}
                  placeholder="https://dribbble.com/johndoe"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* Behance - Using React Icons */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                <FaBehance className="w-3.5 h-3.5 text-[#1769FF]" />
                Behance Profile
              </label>
              <div className="relative">
                <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="url"
                  value={content?.social_networks?.behance_url || ''}
                  onChange={(e) => handleChange('social_networks', 'behance_url', e.target.value)}
                  placeholder="https://behance.net/johndoe"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* Instagram */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Instagram className="w-3.5 h-3.5 text-[#E4405F]" />
                Instagram Profile
              </label>
              <div className="relative">
                <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="url"
                  value={content?.social_networks?.instagram_url || ''}
                  onChange={(e) => handleChange('social_networks', 'instagram_url', e.target.value)}
                  placeholder="https://instagram.com/johndoe"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* Facebook */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Facebook className="w-3.5 h-3.5 text-[#1877F2]" />
                Facebook Page
              </label>
              <div className="relative">
                <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="url"
                  value={content?.social_networks?.facebook_url || ''}
                  onChange={(e) => handleChange('social_networks', 'facebook_url', e.target.value)}
                  placeholder="https://facebook.com/johndoe"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* YouTube */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                <Youtube className="w-3.5 h-3.5 text-[#FF0000]" />
                YouTube Channel
              </label>
              <div className="relative">
                <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="url"
                  value={content?.social_networks?.youtube_url || ''}
                  onChange={(e) => handleChange('social_networks', 'youtube_url', e.target.value)}
                  placeholder="https://youtube.com/@johndoe"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* TikTok - Using React Icons */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                <FaTiktok className="w-3.5 h-3.5" />
                TikTok Profile
              </label>
              <div className="relative">
                <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="url"
                  value={content?.social_networks?.tiktok_url || ''}
                  onChange={(e) => handleChange('social_networks', 'tiktok_url', e.target.value)}
                  placeholder="https://tiktok.com/@johndoe"
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 my-4 pt-4">
            <h4 className="text-sm font-medium text-gray-900 mb-3">Messaging & Communication</h4>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  WhatsApp Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="tel"
                    value={content?.social_networks?.whatsapp || ''}
                    onChange={(e) => handleChange('social_networks', 'whatsapp', e.target.value)}
                    placeholder="+1 (555) 123-4567"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <FaTelegram className="w-3.5 h-3.5 text-[#26A5E4]" />
                  Telegram Username
                </label>
                <div className="relative">
                  <AtSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    value={content?.social_networks?.telegram || ''}
                    onChange={(e) => handleChange('social_networks', 'telegram', e.target.value)}
                    placeholder="@johndoe"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <FaSignal className="w-3.5 h-3.5 text-[#3A76F0]" />
                  Signal Number
                </label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="tel"
                    value={content?.social_networks?.signal || ''}
                    onChange={(e) => handleChange('social_networks', 'signal', e.target.value)}
                    placeholder="+1 (555) 123-4567"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Skype ID
                </label>
                <div className="relative">
                  <Headphones className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    value={content?.social_networks?.skype_id || ''}
                    onChange={(e) => handleChange('social_networks', 'skype_id', e.target.value)}
                    placeholder="live:johndoe"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <FaDiscord className="w-3.5 h-3.5 text-[#5865F2]" />
                  Discord Username
                </label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    value={content?.social_networks?.discord || ''}
                    onChange={(e) => handleChange('social_networks', 'discord', e.target.value)}
                    placeholder="johndoe#1234"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <FaSlack className="w-3.5 h-3.5 text-[#4A154B]" />
                  Slack Workspace
                </label>
                <div className="relative">
                  <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="url"
                    value={content?.social_networks?.slack || ''}
                    onChange={(e) => handleChange('social_networks', 'slack', e.target.value)}
                    placeholder="https://yourworkspace.slack.com"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 my-4 pt-4">
            <h4 className="text-sm font-medium text-gray-900 mb-3">Scheduling & Meetings</h4>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <SiCalendly className="w-3.5 h-3.5 text-[#006AFF]" />
                  Calendly Link
                </label>
                <div className="relative">
                  <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="url"
                    value={content?.social_networks?.calendly || ''}
                    onChange={(e) => handleChange('social_networks', 'calendly', e.target.value)}
                    placeholder="https://calendly.com/johndoe"
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Video Meeting Link
                </label>
                <div className="relative">
                  <Video className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="url"
                    value={content?.social_networks?.meeting_link || ''}
                    onChange={(e) => handleChange('social_networks', 'meeting_link', e.target.value)}
                    placeholder="https://zoom.us/j/..."
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4">
            <input
              type="checkbox"
              id="show_icons_only"
              checked={content?.social_networks?.show_icons_only !== false}
              onChange={(e) => handleChange('social_networks', 'show_icons_only', e.target.checked)}
              className="rounded border-gray-300 text-pink-600 focus:ring-pink-500"
            />
            <label htmlFor="show_icons_only" className="text-sm text-gray-700">
              Show icons only (hide text labels)
            </label>
          </div>
        </div>
      )}
    </div>
  </div>
)}

        {/* ========== TAB: BRANDING ========== */}
        {activeTab === 'branding' && (
          <div className="space-y-6">
            {/* Colors & Styling */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div 
                className="px-4 py-3 bg-gradient-to-r from-purple-50 to-violet-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
                onClick={() => toggleSection('branding')}
              >
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-purple-100 flex items-center justify-center">
                    <Palette className="w-3.5 h-3.5 text-purple-600" />
                  </div>
                  Brand Colors
                </h3>
                <button className="p-1 hover:bg-gray-200 rounded">
                  {expandedSections.branding ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
              
              {expandedSections.branding && (
                <div className="p-5 space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Primary Color
                      </label>
                      <div className="flex gap-2">
                        <ColorPicker
                          value={content?.branding?.primary_color || '#2563EB'}
                          onChange={(color) => handleChange('branding', 'primary_color', color)}
                        />
                        <input
                          type="text"
                          value={content?.branding?.primary_color || '#2563EB'}
                          onChange={(e) => handleChange('branding', 'primary_color', e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm font-mono"
                          placeholder="#2563EB"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Secondary Color
                      </label>
                      <div className="flex gap-2">
                        <ColorPicker
                          value={content?.branding?.secondary_color || '#7C3AED'}
                          onChange={(color) => handleChange('branding', 'secondary_color', color)}
                        />
                        <input
                          type="text"
                          value={content?.branding?.secondary_color || '#7C3AED'}
                          onChange={(e) => handleChange('branding', 'secondary_color', e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm font-mono"
                          placeholder="#7C3AED"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Background Color
                      </label>
                      <div className="flex gap-2">
                        <ColorPicker
                          value={content?.branding?.background_color || '#FFFFFF'}
                          onChange={(color) => handleChange('branding', 'background_color', color)}
                        />
                        <input
                          type="text"
                          value={content?.branding?.background_color || '#FFFFFF'}
                          onChange={(e) => handleChange('branding', 'background_color', e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm font-mono"
                          placeholder="#FFFFFF"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Text Color
                      </label>
                      <div className="flex gap-2">
                        <ColorPicker
                          value={content?.branding?.text_color || '#1F2937'}
                          onChange={(color) => handleChange('branding', 'text_color', color)}
                        />
                        <input
                          type="text"
                          value={content?.branding?.text_color || '#1F2937'}
                          onChange={(e) => handleChange('branding', 'text_color', e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm font-mono"
                          placeholder="#1F2937"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Accent Color
                    </label>
                    <div className="flex gap-2">
                      <ColorPicker
                        value={content?.branding?.accent_color || '#F59E0B'}
                        onChange={(color) => handleChange('branding', 'accent_color', color)}
                      />
                      <input
                        type="text"
                        value={content?.branding?.accent_color || '#F59E0B'}
                        onChange={(e) => handleChange('branding', 'accent_color', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm font-mono"
                        placeholder="#F59E0B"
                      />
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <label className="flex items-center gap-2 mb-3">
                      <input
                        type="checkbox"
                        checked={content?.branding?.gradient_background || false}
                        onChange={(e) => handleChange('branding', 'gradient_background', e.target.checked)}
                        className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                      />
                      <span className="text-sm font-medium text-gray-700">Use Gradient Background</span>
                    </label>

                    {content?.branding?.gradient_background && (
                      <div className="space-y-4 pl-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">
                              Gradient Start
                            </label>
                            <div className="flex gap-2">
                              <ColorPicker
                                value={content?.branding?.gradient_start || '#2563EB'}
                                onChange={(color) => handleChange('branding', 'gradient_start', color)}
                              />
                              <input
                                type="text"
                                value={content?.branding?.gradient_start || '#2563EB'}
                                onChange={(e) => handleChange('branding', 'gradient_start', e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm font-mono"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">
                              Gradient End
                            </label>
                            <div className="flex gap-2">
                              <ColorPicker
                                value={content?.branding?.gradient_end || '#7C3AED'}
                                onChange={(color) => handleChange('branding', 'gradient_end', color)}
                              />
                              <input
                                type="text"
                                value={content?.branding?.gradient_end || '#7C3AED'}
                                onChange={(e) => handleChange('branding', 'gradient_end', e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm font-mono"
                              />
                            </div>
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            Gradient Direction
                          </label>
                          <select
                            value={content?.branding?.gradient_direction || 'to-right'}
                            onChange={(e) => handleChange('branding', 'gradient_direction', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm"
                          >
                            <option value="to-right">⬅️ To Right</option>
                            <option value="to-bottom">⬆️ To Bottom</option>
                            <option value="to-bottom-right">↘️ To Bottom Right</option>
                            <option value="to-top-right">↗️ To Top Right</option>
                            <option value="diagonal">🔄 Diagonal</option>
                          </select>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Typography */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="px-4 py-3 bg-gradient-to-r from-amber-50 to-yellow-50 border-b border-gray-200">
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-amber-100 flex items-center justify-center">
                    <Type className="w-3.5 h-3.5 text-amber-600" />
                  </div>
                  Typography
                </h3>
              </div>
              <div className="p-5">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Font Family
                  </label>
                  <select
                    value={content?.branding?.font_family || 'inter'}
                    onChange={(e) => handleChange('branding', 'font_family', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm"
                  >
                    <option value="inter">Inter (Modern)</option>
                    <option value="poppins">Poppins (Clean)</option>
                    <option value="roboto">Roboto (Professional)</option>
                    <option value="montserrat">Montserrat (Bold)</option>
                    <option value="open-sans">Open Sans (Readable)</option>
                    <option value="lato">Lato (Friendly)</option>
                    <option value="playfair">Playfair Display (Elegant)</option>
                    <option value="merriweather">Merriweather (Classic)</option>
                  </select>
                </div>

                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Preview:</p>
                  <p style={{ fontFamily: content?.branding?.font_family || 'Inter' }} className="text-lg">
                    The quick brown fox jumps over the lazy dog
                  </p>
                  <p style={{ fontFamily: content?.branding?.font_family || 'Inter' }} className="text-sm text-gray-500">
                    0123456789 !@#$%^&*()
                  </p>
                </div>
              </div>
            </div>

            {/* Border & Shadow */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="px-4 py-3 bg-gradient-to-r from-slate-50 to-gray-50 border-b border-gray-200">
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-slate-100 flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-slate-600" />
                  </div>
                  Border & Shadow
                </h3>
              </div>
              <div className="p-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Border Radius
                    </label>
                    <select
                      value={content?.branding?.border_radius || 'md'}
                      onChange={(e) => handleChange('branding', 'border_radius', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all text-sm"
                    >
                      <option value="none">⬛ None (0px)</option>
                      <option value="sm">🔹 Small (4px)</option>
                      <option value="md">🔸 Medium (8px)</option>
                      <option value="lg">⚪ Large (12px)</option>
                      <option value="xl">🟣 Extra Large (16px)</option>
                      <option value="full">🟢 Full (20px)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Box Shadow
                    </label>
                    <select
                      value={content?.branding?.box_shadow || 'md'}
                      onChange={(e) => handleChange('branding', 'box_shadow', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all text-sm"
                    >
                      <option value="none">📄 None</option>
                      <option value="sm">📋 Small</option>
                      <option value="md">📚 Medium</option>
                      <option value="lg">📖 Large</option>
                      <option value="xl">📘 Extra Large</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========== TAB: ADVANCED ========== */}
        {activeTab === 'advanced' && (
          <div className="space-y-6">
            {/* Additional Information */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div 
                className="px-4 py-3 bg-gradient-to-r from-teal-50 to-cyan-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
                onClick={() => toggleSection('additional_info')}
              >
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-teal-100 flex items-center justify-center">
                    <Award className="w-3.5 h-3.5 text-teal-600" />
                  </div>
                  Professional Achievements
                </h3>
                <button className="p-1 hover:bg-gray-200 rounded">
                  {expandedSections.additional_info ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
              
              {expandedSections.additional_info && (
                <div className="p-5 space-y-5">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Industries
                    </label>
                    <ListEditor
                      value={content?.additional_info?.industries || []}
                      onChange={(values) => handleArrayChange('additional_info', 'industries', values)}
                      placeholder="Add industry (e.g., Technology)"
                      maxItems={8}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Specialties
                    </label>
                    <ListEditor
                      value={content?.additional_info?.specialties || []}
                      onChange={(values) => handleArrayChange('additional_info', 'specialties', values)}
                      placeholder="Add specialty (e.g., Strategic Planning)"
                      maxItems={10}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Certifications
                    </label>
                    <ListEditor
                      value={content?.additional_info?.certifications || []}
                      onChange={(values) => handleArrayChange('additional_info', 'certifications', values)}
                      placeholder="Add certification (e.g., PMP)"
                      maxItems={10}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Education
                    </label>
                    <textarea
                      value={content?.additional_info?.education || ''}
                      onChange={(e) => handleChange('additional_info', 'education', e.target.value)}
                      placeholder="MBA, Stanford University&#10;BS Computer Science, MIT"
                      rows={3}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all text-sm resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Languages
                    </label>
                    <ListEditor
                      value={content?.additional_info?.languages || []}
                      onChange={(values) => handleArrayChange('additional_info', 'languages', values)}
                      placeholder="Add language (e.g., English - Native)"
                      maxItems={8}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Awards & Recognition
                    </label>
                    <ListEditor
                      value={content?.additional_info?.awards || []}
                      onChange={(values) => handleArrayChange('additional_info', 'awards', values)}
                      placeholder="Add award (e.g., Forbes 30 Under 30)"
                      maxItems={10}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Publications
                    </label>
                    <ListEditor
                      value={content?.additional_info?.publications || []}
                      onChange={(values) => handleArrayChange('additional_info', 'publications', values)}
                      placeholder="Add publication"
                      maxItems={10}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Services Section */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div 
                className="px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
                onClick={() => toggleSection('services_products')}
              >
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center">
                    <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                  </div>
                  Services & Products
                </h3>
                <button className="p-1 hover:bg-gray-200 rounded">
                  {expandedSections.services_products ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
              
              {expandedSections.services_products && (
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <input
                      type="checkbox"
                      id="show_services"
                      checked={content?.services_products?.show_services !== false}
                      onChange={(e) => handleChange('services_products', 'show_services', e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor="show_services" className="text-sm font-medium text-gray-700">
                      Show Services Section
                    </label>
                  </div>

                  {content?.services_products?.show_services !== false && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Section Title
                        </label>
                        <input
                          type="text"
                          value={content?.services_products?.services_title || 'Services'}
                          onChange={(e) => handleChange('services_products', 'services_title', e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                        />
                      </div>

                      {/* Service 1 */}
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-medium text-gray-900">Service 1</h4>
                          <input
                            type="checkbox"
                            checked={content?.services_products?.service_1_enabled !== false}
                            onChange={(e) => handleChange('services_products', 'service_1_enabled', e.target.checked)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                        </div>
                        {content?.services_products?.service_1_enabled !== false && (
                          <div className="space-y-3">
                            <input
                              type="text"
                              value={content?.services_products?.service_1_title || ''}
                              onChange={(e) => handleChange('services_products', 'service_1_title', e.target.value)}
                              placeholder="Service Title"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                            />
                            <textarea
                              value={content?.services_products?.service_1_description || ''}
                              onChange={(e) => handleChange('services_products', 'service_1_description', e.target.value)}
                              placeholder="Service Description"
                              rows={2}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm resize-none"
                            />
                            <input
                              type="text"
                              value={content?.services_products?.service_1_price || ''}
                              onChange={(e) => handleChange('services_products', 'service_1_price', e.target.value)}
                              placeholder="Price (e.g., $199/hour)"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                            />
                          </div>
                        )}
                      </div>

                      {/* Service 2 */}
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-medium text-gray-900">Service 2</h4>
                          <input
                            type="checkbox"
                            checked={content?.services_products?.service_2_enabled !== false}
                            onChange={(e) => handleChange('services_products', 'service_2_enabled', e.target.checked)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                        </div>
                        {content?.services_products?.service_2_enabled !== false && (
                          <div className="space-y-3">
                            <input
                              type="text"
                              value={content?.services_products?.service_2_title || ''}
                              onChange={(e) => handleChange('services_products', 'service_2_title', e.target.value)}
                              placeholder="Service Title"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                            />
                            <textarea
                              value={content?.services_products?.service_2_description || ''}
                              onChange={(e) => handleChange('services_products', 'service_2_description', e.target.value)}
                              placeholder="Service Description"
                              rows={2}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm resize-none"
                            />
                            <input
                              type="text"
                              value={content?.services_products?.service_2_price || ''}
                              onChange={(e) => handleChange('services_products', 'service_2_price', e.target.value)}
                              placeholder="Price (e.g., Contact for pricing)"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                            />
                          </div>
                        )}
                      </div>

                      {/* Service 3 */}
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-medium text-gray-900">Service 3</h4>
                          <input
                            type="checkbox"
                            checked={content?.services_products?.service_3_enabled !== false}
                            onChange={(e) => handleChange('services_products', 'service_3_enabled', e.target.checked)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                        </div>
                        {content?.services_products?.service_3_enabled !== false && (
                          <div className="space-y-3">
                            <input
                              type="text"
                              value={content?.services_products?.service_3_title || ''}
                              onChange={(e) => handleChange('services_products', 'service_3_title', e.target.value)}
                              placeholder="Service Title"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                            />
                            <textarea
                              value={content?.services_products?.service_3_description || ''}
                              onChange={(e) => handleChange('services_products', 'service_3_description', e.target.value)}
                              placeholder="Service Description"
                              rows={2}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm resize-none"
                            />
                            <input
                              type="text"
                              value={content?.services_products?.service_3_price || ''}
                              onChange={(e) => handleChange('services_products', 'service_3_price', e.target.value)}
                              placeholder="Price (e.g., $500/session)"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Testimonials */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div 
                className="px-4 py-3 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
                onClick={() => toggleSection('testimonials_business')}
              >
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-amber-100 flex items-center justify-center">
                    <Star className="w-3.5 h-3.5 text-amber-600" />
                  </div>
                  Client Testimonials
                </h3>
                <button className="p-1 hover:bg-gray-200 rounded">
                  {expandedSections.testimonials_business ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
              
              {expandedSections.testimonials_business && (
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <input
                      type="checkbox"
                      id="show_testimonials"
                      checked={content?.testimonials_business?.show_testimonials !== false}
                      onChange={(e) => handleChange('testimonials_business', 'show_testimonials', e.target.checked)}
                      className="rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                    />
                    <label htmlFor="show_testimonials" className="text-sm font-medium text-gray-700">
                      Show Testimonials Section
                    </label>
                  </div>

                  {content?.testimonials_business?.show_testimonials !== false && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Section Title
                        </label>
                        <input
                          type="text"
                          value={content?.testimonials_business?.testimonials_title || 'Client Testimonials'}
                          onChange={(e) => handleChange('testimonials_business', 'testimonials_title', e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm"
                        />
                      </div>

                      {/* Testimonial 1 */}
                      <div className="border border-gray-200 rounded-lg p-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-3">Testimonial 1</h4>
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <input
                              type="text"
                              value={content?.testimonials_business?.testimonial_1_author || ''}
                              onChange={(e) => handleChange('testimonials_business', 'testimonial_1_author', e.target.value)}
                              placeholder="Author Name"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm"
                            />
                            <input
                              type="text"
                              value={content?.testimonials_business?.testimonial_1_role || ''}
                              onChange={(e) => handleChange('testimonials_business', 'testimonial_1_role', e.target.value)}
                              placeholder="Role, Company"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm"
                            />
                          </div>
                          <textarea
                            value={content?.testimonials_business?.testimonial_1_content || ''}
                            onChange={(e) => handleChange('testimonials_business', 'testimonial_1_content', e.target.value)}
                            placeholder="Testimonial content..."
                            rows={2}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm resize-none"
                          />
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-600">Rating:</span>
                            {[1,2,3,4,5].map(star => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => handleChange('testimonials_business', 'testimonial_1_rating', star)}
                                className="focus:outline-none"
                              >
                                <Star 
                                  className={`w-4 h-4 ${
                                    star <= (content?.testimonials_business?.testimonial_1_rating || 5)
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }`} 
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Testimonial 2 */}
                      <div className="border border-gray-200 rounded-lg p-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-3">Testimonial 2</h4>
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <input
                              type="text"
                              value={content?.testimonials_business?.testimonial_2_author || ''}
                              onChange={(e) => handleChange('testimonials_business', 'testimonial_2_author', e.target.value)}
                              placeholder="Author Name"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm"
                            />
                            <input
                              type="text"
                              value={content?.testimonials_business?.testimonial_2_role || ''}
                              onChange={(e) => handleChange('testimonials_business', 'testimonial_2_role', e.target.value)}
                              placeholder="Role, Company"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm"
                            />
                          </div>
                          <textarea
                            value={content?.testimonials_business?.testimonial_2_content || ''}
                            onChange={(e) => handleChange('testimonials_business', 'testimonial_2_content', e.target.value)}
                            placeholder="Testimonial content..."
                            rows={2}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-sm resize-none"
                          />
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-600">Rating:</span>
                            {[1,2,3,4,5].map(star => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => handleChange('testimonials_business', 'testimonial_2_rating', star)}
                                className="focus:outline-none"
                              >
                                <Star 
                                  className={`w-4 h-4 ${
                                    star <= (content?.testimonials_business?.testimonial_2_rating || 5)
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }`} 
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Call to Action */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div 
                className="px-4 py-3 bg-gradient-to-r from-green-50 to-emerald-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
                onClick={() => toggleSection('cta_appointment')}
              >
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-green-100 flex items-center justify-center">
                    <Target className="w-3.5 h-3.5 text-green-600" />
                  </div>
                  Call to Action
                </h3>
                <button className="p-1 hover:bg-gray-200 rounded">
                  {expandedSections.cta_appointment ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
              
              {expandedSections.cta_appointment && (
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Primary Button Text
                      </label>
                      <input
                        type="text"
                        value={content?.cta_appointment?.primary_cta_text || 'Schedule a Meeting'}
                        onChange={(e) => handleChange('cta_appointment', 'primary_cta_text', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Primary Button Link
                      </label>
                      <input
                        type="url"
                        value={content?.cta_appointment?.primary_cta_link || ''}
                        onChange={(e) => handleChange('cta_appointment', 'primary_cta_link', e.target.value)}
                        placeholder="https://calendly.com/..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Secondary Button Text
                      </label>
                      <input
                        type="text"
                        value={content?.cta_appointment?.secondary_cta_text || 'Download vCard'}
                        onChange={(e) => handleChange('cta_appointment', 'secondary_cta_text', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Secondary Button Link
                      </label>
                      <input
                        type="url"
                        value={content?.cta_appointment?.secondary_cta_link || ''}
                        onChange={(e) => handleChange('cta_appointment', 'secondary_cta_link', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex items-center gap-2 mb-3">
                      <input
                        type="checkbox"
                        id="show_contact_form"
                        checked={content?.cta_appointment?.show_contact_form !== false}
                        onChange={(e) => handleChange('cta_appointment', 'show_contact_form', e.target.checked)}
                        className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                      />
                      <label htmlFor="show_contact_form" className="text-sm font-medium text-gray-700">
                        Show Contact Form
                      </label>
                    </div>

                    {content?.cta_appointment?.show_contact_form !== false && (
                      <div className="space-y-3 pl-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            Contact Form Title
                          </label>
                          <input
                            type="text"
                            value={content?.cta_appointment?.contact_form_title || 'Send a Message'}
                            onChange={(e) => handleChange('cta_appointment', 'contact_form_title', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            Form Submission Email
                          </label>
                          <input
                            type="email"
                            value={content?.cta_appointment?.form_recipient_email || ''}
                            onChange={(e) => handleChange('cta_appointment', 'form_recipient_email', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            Thank You Message
                          </label>
                          <input
                            type="text"
                            value={content?.cta_appointment?.thank_you_message || ''}
                            onChange={(e) => handleChange('cta_appointment', 'thank_you_message', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Analytics & Footer */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <div 
                className="px-4 py-3 bg-gradient-to-r from-gray-50 to-slate-50 border-b border-gray-200 flex items-center justify-between cursor-pointer"
                onClick={() => toggleSection('footer_business')}
              >
                <h3 className="font-medium text-gray-900 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-gray-200 flex items-center justify-center">
                    <Settings className="w-3.5 h-3.5 text-gray-600" />
                  </div>
                  Footer Settings
                </h3>
                <button className="p-1 hover:bg-gray-200 rounded">
                  {expandedSections.footer_business ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
              
              {expandedSections.footer_business && (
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
                        checked={content?.footer_business?.show_copyright !== false}
                        onChange={(e) => handleChange('footer_business', 'show_copyright', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  {content?.footer_business?.show_copyright !== false && (
                    <>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Copyright Year
                        </label>
                        <select
                          value={content?.footer_business?.copyright_year || 'current'}
                          onChange={(e) => handleChange('footer_business', 'copyright_year', e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                        >
                          <option value="current">Current Year</option>
                          <option value="2024">2024</option>
                          <option value="2023-2024">2023-2024</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          Copyright Name
                        </label>
                        <input
                          type="text"
                          value={content?.footer_business?.copyright_name || ''}
                          onChange={(e) => handleChange('footer_business', 'copyright_name', e.target.value)}
                          placeholder="John Doe"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                        />
                      </div>
                    </>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Show Attribution
                      </label>
                      <p className="text-xs text-gray-500">Display "Powered by" link</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={content?.footer_business?.show_attribution !== false}
                        onChange={(e) => handleChange('footer_business', 'show_attribution', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        
      </div>

      
    </div>
  );
};

export default BusinessCardEditor;