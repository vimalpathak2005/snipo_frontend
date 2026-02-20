// src/components/templates/business/BusinessCardTemplate.jsx - FIXED TEXT VISIBILITY + MULTIPLE COLOR SCHEMES
import React, { useState } from 'react';
import {
  Mail, Phone, MapPin, Globe, Building,
  MessageCircle, Calendar,
  Briefcase, Award, Star, Download, QrCode,
  CheckCircle, Clock, ExternalLink, Send,
  ChevronRight, Sparkles, Shield, Users,
  Linkedin, Twitter, Github, Facebook, Instagram,
  Youtube, Dribbble, Palette, Sun, Moon, Zap, Heart, Globe2, Compass
} from 'lucide-react';

import BusinessCardPreview from './BusinessCardPreview';
import QRCodeGenerator from '../../ui/QRCodeGenerator';
import {
  FaBehance,
  FaTelegram,
  FaTiktok,
  FaSlack,
  FaDiscord,
  FaSignal
} from 'react-icons/fa';
import { SiCalendly } from 'react-icons/si';

const COLOR_SCHEMES = {
  ocean: {
    name: 'Ocean Breeze',
    primary: '#0284C7',
    secondary: '#0E7490',
    accent: '#F59E0B',
    gradient: ['#0284C7', '#0E7490'],
    background: '#FFFFFF',
    surface: '#F9FAFB',
    text: '#0F172A',
    muted: '#475569',
    cardBg: '#FFFFFF',
    cta: ['#0284C7', '#0E7490'],
    testimonial: ['#0F172A', '#1E293B']
  },
  emerald: {
    name: 'Emerald Forest',
    primary: '#059669',
    secondary: '#047857',
    accent: '#D97706',
    gradient: ['#059669', '#047857'],
    background: '#FFFFFF',
    surface: '#F3F4F6',
    text: '#1F2937',
    muted: '#4B5563',
    cardBg: '#FFFFFF',
    cta: ['#059669', '#047857'],
    testimonial: ['#064E3B', '#065F46']
  },
  royal: {
    name: 'Royal Purple',
    primary: '#7C3AED',
    secondary: '#6D28D9',
    accent: '#F59E0B',
    gradient: ['#7C3AED', '#6D28D9'],
    background: '#FFFFFF',
    surface: '#F5F3FF',
    text: '#1F1B36',
    muted: '#4C4B63',
    cardBg: '#FFFFFF',
    cta: ['#7C3AED', '#6D28D9'],
    testimonial: ['#2E1065', '#4C1D95']
  },
  sunset: {
    name: 'Sunset Vibes',
    primary: '#DC2626',
    secondary: '#C2410C',
    accent: '#FBBF24',
    gradient: ['#DC2626', '#C2410C'],
    background: '#FFFFFF',
    surface: '#FEF2F2',
    text: '#1E1B4B',
    muted: '#4C4F69',
    cardBg: '#FFFFFF',
    cta: ['#DC2626', '#C2410C'],
    testimonial: ['#7F1D1D', '#991B1B']
  },
  midnight: {
    name: 'Midnight Blue',
    primary: '#2563EB',
    secondary: '#4338CA',
    accent: '#F59E0B',
    gradient: ['#2563EB', '#4338CA'],
    background: '#FFFFFF',
    surface: '#EEF2FF',
    text: '#172554',
    muted: '#374151',
    cardBg: '#FFFFFF',
    cta: ['#2563EB', '#4338CA'],
    testimonial: ['#172554', '#1E3A8A']
  },
  rose: {
    name: 'Rose Garden',
    primary: '#E11D48',
    secondary: '#9D174D',
    accent: '#F59E0B',
    gradient: ['#E11D48', '#9D174D'],
    background: '#FFFFFF',
    surface: '#FFF1F2',
    text: '#2D1B2E',
    muted: '#6B4E4E',
    cardBg: '#FFFFFF',
    cta: ['#E11D48', '#9D174D'],
    testimonial: ['#831843', '#881337']
  },
  amber: {
    name: 'Amber Glow',
    primary: '#D97706',
    secondary: '#B45309',
    accent: '#2563EB',
    gradient: ['#D97706', '#B45309'],
    background: '#FFFFFF',
    surface: '#FFFBEB',
    text: '#2D2A1E',
    muted: '#6B5E4E',
    cardBg: '#FFFFFF',
    cta: ['#D97706', '#B45309'],
    testimonial: ['#78350F', '#854D0E']
  },
  teal: {
    name: 'Teal Dreams',
    primary: '#0D9488',
    secondary: '#115E59',
    accent: '#F59E0B',
    gradient: ['#0D9488', '#115E59'],
    background: '#FFFFFF',
    surface: '#F0FDF9',
    text: '#1E2E2E',
    muted: '#4B6767',
    cardBg: '#FFFFFF',
    cta: ['#0D9488', '#115E59'],
    testimonial: ['#134E4A', '#115E59']
  },
  graphite: {
    name: 'Graphite Pro',
    primary: '#334155',
    secondary: '#1E293B',
    accent: '#F59E0B',
    gradient: ['#334155', '#1E293B'],
    background: '#FFFFFF',
    surface: '#F8FAFC',
    text: '#0F172A',
    muted: '#475569',
    cardBg: '#FFFFFF',
    cta: ['#334155', '#1E293B'],
    testimonial: ['#0F172A', '#1E293B']
  }
};

const BusinessCardTemplate = ({ content = {}, customization = {}, isPreview }) => {
  const [formStatus, setFormStatus] = useState(null);
  const [activeTheme, setActiveTheme] = useState(customization?.colorScheme || 'midnight');

  const data = {
    card_design: {
      card_layout: content?.card_design?.card_layout || 'modern',
      card_orientation: content?.card_design?.card_orientation || 'horizontal',
      card_size: content?.card_design?.card_size || 'standard',
      border_style: content?.card_design?.border_style || 'rounded',
      accent_position: content?.card_design?.accent_position || 'left'
    },
    personal_info: {
      first_name: content?.personal_info?.first_name || 'John',
      last_name: content?.personal_info?.last_name || 'Doe',
      display_name: content?.personal_info?.display_name || 'John Doe',
      suffix: content?.personal_info?.suffix || '',
      professional_title: content?.personal_info?.professional_title || 'CEO & Founder',
      department: content?.personal_info?.department || 'Executive Leadership',
      company_name: content?.personal_info?.company_name || 'Acme Corporation',
      company_tagline: content?.personal_info?.company_tagline || 'Innovating the future',
      profile_photo: content?.personal_info?.profile_photo || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop',
      company_logo: content?.personal_info?.company_logo || '',
      initials_badge: content?.personal_info?.initials_badge || false
    },
    contact_details: {
      work_email: content?.contact_details?.work_email || 'john.doe@acme.com',
      personal_email: content?.contact_details?.personal_email || '',
      work_phone: content?.contact_details?.work_phone || '+1 (555) 123-4567',
      mobile_phone: content?.contact_details?.mobile_phone || '+1 (555) 987-6543',
      fax: content?.contact_details?.fax || '',
      website: content?.contact_details?.website || 'https://www.johndoe.com',
      company_website: content?.contact_details?.company_website || 'https://www.acme.com',
      vcard_download: content?.contact_details?.vcard_download !== false,
      qr_code: content?.contact_details?.qr_code !== false,
      qr_content: content?.contact_details?.qr_content || 'vcard'
    },
    location_info: {
      street_address: content?.location_info?.street_address || '123 Business Ave',
      suite_unit: content?.location_info?.suite_unit || 'Suite 100',
      city: content?.location_info?.city || 'San Francisco',
      state: content?.location_info?.state || 'CA',
      zip_code: content?.location_info?.zip_code || '94105',
      country: content?.location_info?.country || 'United States',
      full_address: content?.location_info?.full_address || '123 Business Ave, Suite 100, San Francisco, CA 94105, United States',
      map_link: content?.location_info?.map_link || '',
      office_hours: content?.location_info?.office_hours || 'Monday - Friday: 9:00 AM - 5:00 PM\nSaturday - Sunday: Closed',
      timezone: content?.location_info?.timezone || 'PST',
      remote_only: content?.location_info?.remote_only || false
    },
    social_networks: {
      linkedin_url: content?.social_networks?.linkedin_url || 'https://linkedin.com/in/johndoe',
      twitter_url: content?.social_networks?.twitter_url || 'https://twitter.com/johndoe',
      github_url: content?.social_networks?.github_url || 'https://github.com/johndoe',
      dribbble_url: content?.social_networks?.dribbble_url || '',
      behance_url: content?.social_networks?.behance_url || '',
      instagram_url: content?.social_networks?.instagram_url || '',
      facebook_url: content?.social_networks?.facebook_url || '',
      youtube_url: content?.social_networks?.youtube_url || '',
      tiktok_url: content?.social_networks?.tiktok_url || '',
      whatsapp: content?.social_networks?.whatsapp || '+1 (555) 987-6543',
      telegram: content?.social_networks?.telegram || '@johndoe',
      signal: content?.social_networks?.signal || '',
      skype_id: content?.social_networks?.skype_id || 'live:johndoe',
      discord: content?.social_networks?.discord || '',
      slack: content?.social_networks?.slack || '',
      calendly: content?.social_networks?.calendly || 'https://calendly.com/johndoe',
      meeting_link: content?.social_networks?.meeting_link || '',
      show_icons_only: content?.social_networks?.show_icons_only !== false
    },
    additional_info: {
      bio: content?.additional_info?.bio || 'Experienced executive with 15+ years in technology and innovation. Passionate about building high-performing teams and delivering exceptional results.',
      years_experience: content?.additional_info?.years_experience || 15,
      industries: content?.additional_info?.industries || ['Technology', 'Finance', 'Consulting'],
      specialties: content?.additional_info?.specialties || ['Strategic Planning', 'Team Leadership', 'Product Development', 'Digital Transformation'],
      certifications: content?.additional_info?.certifications || ['PMP', 'Six Sigma Black Belt', 'AWS Certified'],
      education: content?.additional_info?.education || 'MBA, Stanford University\nBS Computer Science, MIT',
      languages: content?.additional_info?.languages || ['English (Native)', 'Spanish (Professional)', 'Mandarin (Conversational)'],
      awards: content?.additional_info?.awards || ['Forbes 30 Under 30', 'Industry Excellence Award 2023'],
      publications: content?.additional_info?.publications || ['The Future of Digital Business (2023)', 'Tech Weekly Columnist'],
      volunteer: content?.additional_info?.volunteer || ['Mentor at Tech Startups', 'Board Member - Local Nonprofit']
    },
    branding: {
      primary_color: content?.branding?.primary_color || '#2563EB',
      secondary_color: content?.branding?.secondary_color || '#7C3AED',
      background_color: content?.branding?.background_color || '#FFFFFF',
      text_color: content?.branding?.text_color || '#1F2937',
      accent_color: content?.branding?.accent_color || '#F59E0B',
      font_family: content?.branding?.font_family || 'inter',
      gradient_background: content?.branding?.gradient_background || false,
      gradient_start: content?.branding?.gradient_start || '#2563EB',
      gradient_end: content?.branding?.gradient_end || '#7C3AED',
      gradient_direction: content?.branding?.gradient_direction || 'to-right',
      border_radius: content?.branding?.border_radius || 'md',
      box_shadow: content?.branding?.box_shadow || 'md'
    },
    services_products: {
      show_services: content?.services_products?.show_services !== false,
      services_title: content?.services_products?.services_title || 'Services',
      service_1_enabled: content?.services_products?.service_1_enabled !== false,
      service_1_title: content?.services_products?.service_1_title || 'Strategic Consulting',
      service_1_description: content?.services_products?.service_1_description || 'Business strategy, market analysis, and growth planning',
      service_1_price: content?.services_products?.service_1_price || '$199/hour',
      service_2_enabled: content?.services_products?.service_2_enabled !== false,
      service_2_title: content?.services_products?.service_2_title || 'Digital Transformation',
      service_2_description: content?.services_products?.service_2_description || 'Modernize operations with cutting-edge technology solutions',
      service_2_price: content?.services_products?.service_2_price || 'Contact for pricing',
      service_3_enabled: content?.services_products?.service_3_enabled !== false,
      service_3_title: content?.services_products?.service_3_title || 'Executive Coaching',
      service_3_description: content?.services_products?.service_3_description || 'One-on-one leadership development and career guidance',
      service_3_price: content?.services_products?.service_3_price || '$500/session'
    },
    testimonials_business: {
      show_testimonials: content?.testimonials_business?.show_testimonials !== false,
      testimonials_title: content?.testimonials_business?.testimonials_title || 'Client Testimonials',
      testimonial_1_author: content?.testimonials_business?.testimonial_1_author || 'Jane Smith',
      testimonial_1_role: content?.testimonials_business?.testimonial_1_role || 'CTO, TechCorp',
      testimonial_1_content: content?.testimonials_business?.testimonial_1_content || 'John is an exceptional leader who transformed our digital strategy. His insights and execution were invaluable.',
      testimonial_1_rating: content?.testimonials_business?.testimonial_1_rating || 5,
      testimonial_2_author: content?.testimonials_business?.testimonial_2_author || 'Robert Johnson',
      testimonial_2_role: content?.testimonials_business?.testimonial_2_role || 'CEO, Innovate Inc',
      testimonial_2_content: content?.testimonials_business?.testimonial_2_content || 'Working with John has been one of the best business decisions we\'ve made. Highly recommend!',
      testimonial_2_rating: content?.testimonials_business?.testimonial_2_rating || 5
    },
    cta_appointment: {
      primary_cta_text: content?.cta_appointment?.primary_cta_text || 'Schedule a Meeting',
      primary_cta_link: content?.cta_appointment?.primary_cta_link || 'https://calendly.com/johndoe',
      secondary_cta_text: content?.cta_appointment?.secondary_cta_text || 'Download vCard',
      secondary_cta_link: content?.cta_appointment?.secondary_cta_link || '',
      show_contact_form: content?.cta_appointment?.show_contact_form !== false,
      contact_form_title: content?.cta_appointment?.contact_form_title || 'Send a Message',
      form_recipient_email: content?.cta_appointment?.form_recipient_email || 'john.doe@acme.com',
      thank_you_message: content?.cta_appointment?.thank_you_message || 'Thanks for reaching out! I\'ll get back to you within 24 hours.'
    },
    footer_business: {
      show_copyright: content?.footer_business?.show_copyright !== false,
      copyright_year: content?.footer_business?.copyright_year || 'current',
      copyright_name: content?.footer_business?.copyright_name || 'John Doe',
      show_attribution: content?.footer_business?.show_attribution !== false
    }
  };

  // Get current theme colors
  const theme = COLOR_SCHEMES[activeTheme] || COLOR_SCHEMES.midnight;

  const getFullName = () => {
    return data.personal_info.display_name || 
           `${data.personal_info.first_name} ${data.personal_info.last_name}`.trim();
  };

  const getInitials = () => {
    return `${data.personal_info.first_name.charAt(0)}${data.personal_info.last_name.charAt(0)}`.toUpperCase();
  };

  const getCurrentYear = () => {
    if (data.footer_business.copyright_year === 'current') {
      return new Date().getFullYear();
    }
    return data.footer_business.copyright_year;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('sending');
    
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus(null), 3000);
    }, 1500);
  };

  const downloadVCard = () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${getFullName()}
N:${data.personal_info.last_name};${data.personal_info.first_name};;${data.personal_info.suffix || ''}
TITLE:${data.personal_info.professional_title}
ORG:${data.personal_info.company_name}
EMAIL;TYPE=WORK:${data.contact_details.work_email}
TEL;TYPE=WORK:${data.contact_details.work_phone}
TEL;TYPE=CELL:${data.contact_details.mobile_phone}
ADR;TYPE=WORK:;;${data.location_info.full_address || ''}
URL:${data.contact_details.website}
NOTE:${data.additional_info.bio || ''}
END:VCARD`;

    const blob = new Blob([vcard], { type: 'text/vcard' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${getFullName().replace(/\s+/g, '_')}_vCard.vcf`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getQRValue = () => {
    switch(data.contact_details.qr_content) {
      case 'vcard':
        return `BEGIN:VCARD
VERSION:3.0
FN:${getFullName()}
TITLE:${data.personal_info.professional_title}
ORG:${data.personal_info.company_name}
EMAIL:${data.contact_details.work_email}
TEL:${data.contact_details.work_phone}
ADR:;;${data.location_info.full_address || ''}
END:VCARD`;
      case 'email':
        return data.contact_details.work_email;
      case 'phone':
        return data.contact_details.work_phone;
      case 'whatsapp':
        return `https://wa.me/${data.contact_details.work_phone?.replace(/\D/g, '')}`;
      default:
        return window.location.href;
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: theme.surface }}>
      {/* Theme Switcher - Only visible in preview mode */}
      {isPreview && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3">
          <div className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm rounded-full shadow-lg flex items-center gap-2 animate-pulse">
            <Sparkles className="w-4 h-4" />
            Preview Mode
          </div>
          
          <div className="relative group">
            <button className="p-2.5 bg-white rounded-full shadow-lg hover:shadow-xl transition-all border border-gray-200">
              <Palette className="w-5 h-5 text-gray-700" />
            </button>
            
            <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 hidden group-hover:block">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Choose Theme
              </h4>
              <div className="grid grid-cols-4 gap-2">
                {Object.entries(COLOR_SCHEMES).map(([key, scheme]) => (
                  <button
                    key={key}
                    onClick={() => setActiveTheme(key)}
                    className={`p-2 rounded-lg border-2 transition-all ${
                      activeTheme === key 
                        ? 'border-blue-600 shadow-md' 
                        : 'border-transparent hover:border-gray-200'
                    }`}
                  >
                    <div className="w-full h-8 rounded-md mb-1" 
                      style={{ 
                        background: `linear-gradient(135deg, ${scheme.gradient[0]}, ${scheme.gradient[1]})` 
                      }}
                    />
                    <span className="text-xs font-medium text-gray-700">{scheme.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Business Card Display */}
        <div className="flex justify-center mb-12">
          <BusinessCardPreview 
            content={{
              ...content,
              branding: {
                ...content?.branding,
                primary_color: theme.primary,
                secondary_color: theme.secondary,
                accent_color: theme.accent
              }
            }}
            size={data.card_design.card_size}
            orientation={data.card_design.card_orientation}
            layout={data.card_design.card_layout}
          />
        </div>

        {/* QR Code & vCard Section */}
        {(data.contact_details.qr_code || data.contact_details.vcard_download) && (
          <div className="rounded-2xl shadow-xl p-6 mb-8" style={{ backgroundColor: theme.cardBg }}>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              {data.contact_details.qr_code && (
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl flex items-center justify-center" 
                    style={{ backgroundColor: theme.surface }}>
                    <QRCodeGenerator value={getQRValue()} size={70} />
                  </div>
                  <div>
                    <h3 className="font-semibold" style={{ color: theme.text }}>Scan to Save Contact</h3>
                    <p className="text-sm" style={{ color: theme.muted }}>Add to your phone contacts instantly</p>
                  </div>
                </div>
              )}
              
              {data.contact_details.vcard_download && (
                <button
                  onClick={downloadVCard}
                  className="px-6 py-3 text-white rounded-xl hover:shadow-lg transition-all flex items-center gap-2 font-medium"
                  style={{ 
                    background: `linear-gradient(135deg, ${theme.cta[0]}, ${theme.cta[1]})` 
                  }}
                >
                  <Download className="w-4 h-4" />
                  Download vCard
                </button>
              )}
            </div>
          </div>
        )}

        {/* Professional Info Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {[
            { icon: Briefcase, label: 'Years of Experience', value: data.additional_info.years_experience, bg: `${theme.primary}15` },
            { icon: Award, label: 'Professional Certifications', value: data.additional_info.certifications?.length || 0, bg: `${theme.secondary}15` },
            { icon: Users, label: 'Sectors Served', value: data.additional_info.industries?.length || 0, bg: `${theme.accent}15` }
          ].map((item, index) => (
            <div key={index} className="rounded-xl shadow-lg p-6 border" 
              style={{ backgroundColor: theme.cardBg, borderColor: `${theme.primary}20` }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: item.bg }}>
                  <item.icon className="w-5 h-5" style={{ color: theme.primary }} />
                </div>
                <h3 className="font-semibold" style={{ color: theme.text }}>{item.label.split(' ')[0]}</h3>
              </div>
              <p className="text-3xl font-bold mb-1" style={{ color: theme.text }}>
                {item.value}+
              </p>
              <p className="text-sm font-medium" style={{ color: theme.muted }}>{item.label}</p>
            </div>
          ))}
        </div>

        {/* Bio & Contact Details */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Bio */}
          <div className="lg:col-span-2 rounded-2xl shadow-xl p-8 border" 
            style={{ backgroundColor: theme.cardBg, borderColor: `${theme.primary}20` }}>
            <h2 className="text-2xl font-bold mb-4" style={{ color: theme.text }}>
              About {getFullName().split(' ')[0]}
            </h2>
            <p className="leading-relaxed mb-6" style={{ color: theme.muted }}>
              {data.additional_info.bio}
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {data.additional_info.specialties?.slice(0, 4).map((specialty, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: theme.primary }} />
                  <span className="text-sm font-medium" style={{ color: theme.text }}>{specialty}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="rounded-2xl shadow-xl p-8 text-white"
            style={{ background: `linear-gradient(135deg, ${theme.gradient[0]}, ${theme.gradient[1]})` }}>
            <h3 className="text-xl font-semibold mb-6 text-white">Contact Information</h3>
            
            <div className="space-y-4">
              {data.contact_details.work_email && (
                <a href={`mailto:${data.contact_details.work_email}`}
                  className="flex items-center gap-3 text-white/90 hover:text-white transition-colors group">
                  <Mail className="w-5 h-5 text-white/80 group-hover:text-white" />
                  <span className="text-sm font-medium">{data.contact_details.work_email}</span>
                </a>
              )}
              
              {data.contact_details.work_phone && (
                <a href={`tel:${data.contact_details.work_phone}`}
                  className="flex items-center gap-3 text-white/90 hover:text-white transition-colors group">
                  <Phone className="w-5 h-5 text-white/80 group-hover:text-white" />
                  <span className="text-sm font-medium">{data.contact_details.work_phone}</span>
                </a>
              )}
              
              {!data.location_info.remote_only && data.location_info.full_address && (
                <div className="flex items-start gap-3 text-white/90">
                  <MapPin className="w-5 h-5 text-white/80 flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-medium">{data.location_info.full_address}</span>
                </div>
              )}
              
              {data.location_info.office_hours && (
                <div className="flex items-start gap-3 text-white/90">
                  <Clock className="w-5 h-5 text-white/80 flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-medium whitespace-pre-line">{data.location_info.office_hours}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Services */}
        {data.services_products.show_services && (
          <div className="rounded-2xl shadow-xl p-8 mb-8 border" 
            style={{ backgroundColor: theme.cardBg, borderColor: `${theme.primary}20` }}>
            <h2 className="text-2xl font-bold mb-6" style={{ color: theme.text }}>
              {data.services_products.services_title}
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => {
                const enabled = data.services_products[`service_${i}_enabled`];
                if (!enabled) return null;
                
                const title = data.services_products[`service_${i}_title`];
                const description = data.services_products[`service_${i}_description`];
                const price = data.services_products[`service_${i}_price`];
                
                return (
                  <div key={i} className="p-6 rounded-xl hover:shadow-lg transition-all border"
                    style={{ backgroundColor: theme.surface, borderColor: `${theme.primary}20` }}>
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-md"
                      style={{ background: `linear-gradient(135deg, ${theme.gradient[0]}, ${theme.gradient[1]})` }}>
                      <Briefcase className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2" style={{ color: theme.text }}>{title}</h3>
                    <p className="text-sm mb-3 leading-relaxed" style={{ color: theme.muted }}>{description}</p>
                    {price && (
                      <p className="text-sm font-bold" style={{ color: theme.primary }}>{price}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Testimonials */}
        {data.testimonials_business.show_testimonials && (
          <div className="rounded-2xl shadow-xl p-8 mb-8 text-white"
            style={{ background: `linear-gradient(135deg, ${theme.testimonial[0]}, ${theme.testimonial[1]})` }}>
            <h2 className="text-2xl font-bold text-white mb-6">
              {data.testimonials_business.testimonials_title}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2].map((i) => {
                const author = data.testimonials_business[`testimonial_${i}_author`];
                const role = data.testimonials_business[`testimonial_${i}_role`];
                const content = data.testimonials_business[`testimonial_${i}_content`];
                const rating = data.testimonials_business[`testimonial_${i}_rating`] || 5;
                
                return (
                  <div key={i} className="bg-white/10 backdrop-blur rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} 
                          className={`w-4 h-4 ${idx < rating ? 'fill-yellow-400 text-yellow-400' : 'text-white/30'}`} 
                        />
                      ))}
                    </div>
                    <p className="text-white/95 text-sm mb-4 italic leading-relaxed">"{content}"</p>
                    <div>
                      <p className="text-white font-semibold">{author}</p>
                      <p className="text-white/80 text-xs font-medium">{role}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Social Links */}
        <div className="rounded-2xl shadow-xl p-8 mb-8 border" 
          style={{ backgroundColor: theme.cardBg, borderColor: `${theme.primary}20` }}>
          <h3 className="text-lg font-semibold mb-4" style={{ color: theme.text }}>Connect With Me</h3>
          
          <div className="flex flex-wrap gap-3">
            {Object.entries({
              linkedin: { url: data.social_networks.linkedin_url, icon: Linkedin, color: '#0077B5', bg: `${theme.primary}15` },
              twitter: { url: data.social_networks.twitter_url, icon: Twitter, color: '#1DA1F2', bg: `${theme.primary}15` },
              github: { url: data.social_networks.github_url, icon: Github, color: '#333333', bg: `${theme.primary}15` },
              calendly: { url: data.social_networks.calendly, icon: Calendar, color: '#006AFF', bg: `${theme.primary}15` }
            }).map(([key, social]) => {
              if (!social.url) return null;
              return (
                <a key={key} href={social.url} target="_blank" rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-lg hover:text-white transition-all flex items-center gap-2 font-medium border"
                  style={{ 
                    backgroundColor: `${social.color}10`,
                    color: social.color,
                    borderColor: `${social.color}30`,
                    ...(social.url && { ':hover': { backgroundColor: social.color, color: 'white' } })
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = social.color;
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = `${social.color}10`;
                    e.currentTarget.style.color = social.color;
                  }}>
                  <social.icon className="w-4 h-4" />
                  {!data.social_networks.show_icons_only && key.charAt(0).toUpperCase() + key.slice(1)}
                </a>
              );
            })}
          </div>
        </div>

        {/* Contact Form & CTA */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Contact Form */}
          {data.cta_appointment.show_contact_form && (
            <div className="rounded-2xl shadow-xl p-8 border" 
              style={{ backgroundColor: theme.cardBg, borderColor: `${theme.primary}20` }}>
              <h3 className="text-xl font-semibold mb-6" style={{ color: theme.text }}>
                {data.cta_appointment.contact_form_title}
              </h3>
              
              {formStatus === 'success' ? (
                <div className="rounded-lg p-6 text-center"
                  style={{ backgroundColor: `${theme.primary}10`, borderColor: `${theme.primary}30` }}>
                  <CheckCircle className="w-12 h-12 mx-auto mb-3" style={{ color: theme.primary }} />
                  <p className="font-medium" style={{ color: theme.text }}>{data.cta_appointment.thank_you_message}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="First Name" required
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all text-sm"
                      style={{ 
                        borderColor: `${theme.primary}30`,
                        color: theme.text,
                        backgroundColor: theme.surface,
                        '::placeholder': { color: theme.muted }
                      }} />
                    <input type="text" placeholder="Last Name" required
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all text-sm"
                      style={{ 
                        borderColor: `${theme.primary}30`,
                        color: theme.text,
                        backgroundColor: theme.surface
                      }} />
                  </div>
                  <input type="email" placeholder="Email Address" required
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all text-sm"
                    style={{ 
                      borderColor: `${theme.primary}30`,
                      color: theme.text,
                      backgroundColor: theme.surface
                    }} />
                  <textarea placeholder="Your Message" rows={4} required
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all text-sm resize-none"
                    style={{ 
                      borderColor: `${theme.primary}30`,
                      color: theme.text,
                      backgroundColor: theme.surface
                    }} />
                  <button type="submit" disabled={formStatus === 'sending'}
                    className="w-full px-6 py-3 text-white rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 font-medium"
                    style={{ background: `linear-gradient(135deg, ${theme.cta[0]}, ${theme.cta[1]})` }}>
                    {formStatus === 'sending' ? (
                      <>Sending...</>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Primary CTA */}
          <div className="rounded-2xl shadow-xl p-8 flex flex-col justify-center text-white"
            style={{ background: `linear-gradient(135deg, ${theme.cta[0]}, ${theme.cta[1]})` }}>
            <h3 className="text-2xl font-bold text-white mb-4">
              {data.cta_appointment.primary_cta_text}
            </h3>
            <p className="text-white/90 mb-6 font-medium">
              Ready to discuss your project? Let's schedule a time to talk.
            </p>
            <a href={data.cta_appointment.primary_cta_link} target="_blank" rel="noopener noreferrer"
              className="px-6 py-3 bg-white rounded-lg hover:shadow-xl hover:bg-gray-50 transition-all inline-flex items-center gap-2 self-start font-semibold"
              style={{ color: theme.cta[0] }}>
              <Calendar className="w-4 h-4" />
              {data.cta_appointment.primary_cta_text}
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Footer */}
        {data.footer_business.show_copyright && (
          <footer className="text-center py-8 border-t"
            style={{ borderColor: `${theme.primary}20` }}>
            <p className="text-sm font-medium" style={{ color: theme.muted }}>
              © {getCurrentYear()} {data.footer_business.copyright_name || getFullName()}. 
              {data.footer_business.show_attribution && (
                <> Powered by <a href="#" className="hover:underline font-semibold"
                  style={{ color: theme.primary }}>Business Card Pro</a></>
              )}
            </p>
          </footer>
        )}
      </div>
    </div>
  );
};

export default BusinessCardTemplate;