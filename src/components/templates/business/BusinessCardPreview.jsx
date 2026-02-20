// src/components/templates/business/BusinessCardPreview.jsx
import React from 'react';
import { 
  Mail, Phone, MapPin, Globe, Building, 
  Linkedin, Twitter, Github, Dribbble, Instagram,
  Youtube, Facebook, MessageCircle, Calendar,
  Briefcase, Award, Star, Download, QrCode
} from 'lucide-react';

const BusinessCardPreview = ({ content, size = 'standard', orientation = 'horizontal', layout = 'modern' }) => {
  const getCardDimensions = () => {
    switch(size) {
      case 'standard': return { width: '350px', height: '200px' };
      case 'square': return { width: '250px', height: '250px' };
      case 'compact': return { width: '300px', height: '150px' };
      case 'large': return { width: '400px', height: '250px' };
      default: return { width: '350px', height: '200px' };
    }
  };

  const dimensions = getCardDimensions();
  const isVertical = orientation === 'vertical';
  const primaryColor = content?.branding?.primary_color || '#2563EB';
  const secondaryColor = content?.branding?.secondary_color || '#7C3AED';
  const textColor = content?.branding?.text_color || '#1F2937';
  const bgColor = content?.branding?.gradient_background 
    ? `linear-gradient(135deg, ${content.branding.gradient_start || '#2563EB'}, ${content.branding.gradient_end || '#7C3AED'})`
    : (content?.branding?.background_color || '#FFFFFF');
  
  const borderRadius = 
    content?.branding?.border_radius === 'none' ? '0px' :
    content?.branding?.border_radius === 'sm' ? '4px' :
    content?.branding?.border_radius === 'md' ? '8px' :
    content?.branding?.border_radius === 'lg' ? '12px' :
    content?.branding?.border_radius === 'xl' ? '16px' :
    content?.branding?.border_radius === 'full' ? '20px' : '8px';

  const getFullName = () => {
    const first = content?.personal_info?.first_name || 'John';
    const last = content?.personal_info?.last_name || 'Doe';
    const display = content?.personal_info?.display_name;
    return display || `${first} ${last}`.trim();
  };

  const getInitials = () => {
    const first = content?.personal_info?.first_name || 'J';
    const last = content?.personal_info?.last_name || 'D';
    return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
  };

  const renderModernLayout = () => (
    <div 
      className="relative overflow-hidden"
      style={{ 
        width: isVertical ? dimensions.height : dimensions.width,
        height: isVertical ? dimensions.width : dimensions.height,
        background: bgColor,
        color: textColor,
        borderRadius,
        border: content?.card_design?.border_style === 'double' ? '3px double rgba(0,0,0,0.1)' : 'none',
        boxShadow: content?.branding?.box_shadow === 'none' ? 'none' : 
                  content?.branding?.box_shadow === 'sm' ? '0 1px 2px 0 rgba(0,0,0,0.05)' :
                  content?.branding?.box_shadow === 'md' ? '0 4px 6px -1px rgba(0,0,0,0.1)' :
                  content?.branding?.box_shadow === 'lg' ? '0 10px 15px -3px rgba(0,0,0,0.1)' :
                  '0 20px 25px -5px rgba(0,0,0,0.1)'
      }}
    >
      {/* Accent Element */}
      <div 
        className={`absolute ${content?.card_design?.accent_position === 'left' ? 'left-0 top-0 bottom-0 w-1' :
                    content?.card_design?.accent_position === 'right' ? 'right-0 top-0 bottom-0 w-1' :
                    content?.card_design?.accent_position === 'top' ? 'top-0 left-0 right-0 h-1' :
                    content?.card_design?.accent_position === 'bottom' ? 'bottom-0 left-0 right-0 h-1' :
                    'absolute inset-0 opacity-10'}`}
        style={{ 
          background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
          ...(content?.card_design?.accent_position === 'diagonal' && {
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.1
          })
        }}
      />

      <div className={`relative h-full p-5 flex ${isVertical ? 'flex-col' : 'items-center gap-4'}`}>
        {/* Photo/Logo */}
        <div className={`${isVertical ? 'mb-3' : ''}`}>
          {content?.personal_info?.profile_photo ? (
            <img 
              src={content.personal_info.profile_photo} 
              alt={getFullName()}
              className={`${isVertical ? 'w-16 h-16' : 'w-14 h-14'} rounded-full object-cover border-2 border-white shadow-sm`}
            />
          ) : content?.personal_info?.initials_badge ? (
            <div 
              className={`${isVertical ? 'w-16 h-16' : 'w-14 h-14'} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm`}
              style={{ background: primaryColor }}
            >
              {getInitials()}
            </div>
          ) : null}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-lg truncate" style={{ color: textColor }}>
            {getFullName()}
          </h3>
          <p className="text-sm font-medium" style={{ color: primaryColor }}>
            {content?.personal_info?.professional_title || 'CEO & Founder'}
          </p>
          <p className="text-xs opacity-75 truncate" style={{ color: textColor }}>
            {content?.personal_info?.company_name || 'Acme Corporation'}
          </p>

          <div className="mt-3 space-y-1">
            {content?.contact_details?.work_email && (
              <div className="flex items-center gap-2 text-xs">
                <Mail className="w-3 h-3" style={{ color: primaryColor }} />
                <span className="truncate">{content.contact_details.work_email}</span>
              </div>
            )}
            {content?.contact_details?.work_phone && (
              <div className="flex items-center gap-2 text-xs">
                <Phone className="w-3 h-3" style={{ color: primaryColor }} />
                <span>{content.contact_details.work_phone}</span>
              </div>
            )}
            {content?.location_info?.city && !content.location_info.remote_only && (
              <div className="flex items-center gap-2 text-xs">
                <MapPin className="w-3 h-3" style={{ color: primaryColor }} />
                <span className="truncate">
                  {content.location_info.city}, {content.location_info.state}
                </span>
              </div>
            )}
          </div>

          {/* Social Icons */}
          <div className="flex gap-2 mt-3">
            {content?.social_networks?.linkedin_url && (
              <Linkedin className="w-4 h-4" style={{ color: '#0077B5' }} />
            )}
            {content?.social_networks?.twitter_url && (
              <Twitter className="w-4 h-4" style={{ color: '#1DA1F2' }} />
            )}
            {content?.social_networks?.github_url && (
              <Github className="w-4 h-4" style={{ color: '#333' }} />
            )}
          </div>
        </div>

        {/* QR Code */}
        {content?.contact_details?.qr_code && (
          <div className={`${isVertical ? 'mt-3' : 'ml-auto'}`}>
            <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center">
              <QrCode className="w-8 h-8" style={{ color: primaryColor }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderCreativeLayout = () => (
    <div 
      className="relative overflow-hidden"
      style={{ 
        width: isVertical ? dimensions.height : dimensions.width,
        height: isVertical ? dimensions.width : dimensions.height,
        background: bgColor,
        color: textColor,
        borderRadius,
        boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
        border: '2px solid ' + primaryColor
      }}
    >
      <div 
        className="absolute top-0 right-0 w-24 h-24"
        style={{ 
          background: `linear-gradient(135deg, ${primaryColor}20, ${secondaryColor}20)`,
          borderBottomLeftRadius: '100%'
        }}
      />
      
      <div className="relative h-full p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-bold text-xl" style={{ color: primaryColor }}>
                {getFullName()}
              </h3>
              <p className="text-sm font-medium mt-1">
                {content?.personal_info?.professional_title}
              </p>
              <p className="text-xs opacity-75 mt-1">
                {content?.personal_info?.company_name}
              </p>
            </div>
            {content?.personal_info?.company_logo && (
              <img 
                src={content.personal_info.company_logo} 
                alt="Logo"
                className="w-12 h-12 object-contain"
              />
            )}
          </div>
        </div>

        <div className="space-y-2">
          {content?.contact_details?.work_email && (
            <div className="flex items-center gap-2 text-xs">
              <Mail className="w-3 h-3" style={{ color: primaryColor }} />
              <span>{content.contact_details.work_email}</span>
            </div>
          )}
          {content?.contact_details?.website && (
            <div className="flex items-center gap-2 text-xs">
              <Globe className="w-3 h-3" style={{ color: primaryColor }} />
              <span className="truncate">{content.contact_details.website.replace('https://', '')}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderClassicLayout = () => (
    <div 
      className="relative overflow-hidden"
      style={{ 
        width: isVertical ? dimensions.height : dimensions.width,
        height: isVertical ? dimensions.width : dimensions.height,
        background: bgColor,
        color: textColor,
        borderRadius: '4px',
        border: '1px solid #D1D5DB',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
      }}
    >
      <div className="h-full p-5">
        <div className="text-center">
          <h3 className="font-serif font-bold text-xl tracking-tight" style={{ color: textColor }}>
            {getFullName()}
          </h3>
          {content?.personal_info?.suffix && (
            <span className="text-xs ml-1 opacity-75">{content.personal_info.suffix}</span>
          )}
          <p className="text-sm uppercase tracking-wider mt-1" style={{ color: primaryColor }}>
            {content?.personal_info?.professional_title}
          </p>
          <p className="text-xs mt-2" style={{ color: textColor }}>
            {content?.personal_info?.company_name}
          </p>
          
          <div className="mt-4 pt-4 border-t border-gray-200 space-y-1.5">
            <div className="flex items-center justify-center gap-2 text-xs">
              <Mail className="w-3 h-3" style={{ color: primaryColor }} />
              <span>{content?.contact_details?.work_email}</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs">
              <Phone className="w-3 h-3" style={{ color: primaryColor }} />
              <span>{content?.contact_details?.work_phone}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMinimalistLayout = () => (
    <div 
      className="relative overflow-hidden"
      style={{ 
        width: isVertical ? dimensions.height : dimensions.width,
        height: isVertical ? dimensions.width : dimensions.height,
        background: bgColor,
        color: textColor,
        borderRadius: 0,
        border: 'none'
      }}
    >
      <div className="h-full p-6 flex flex-col justify-center">
        <div className="space-y-1">
          <h3 className="font-light text-2xl tracking-tight" style={{ color: textColor }}>
            {getFullName()}
          </h3>
          <p className="text-xs uppercase tracking-[0.2em]" style={{ color: primaryColor }}>
            {content?.personal_info?.professional_title}
          </p>
        </div>
        
        <div className="mt-6 space-y-2">
          <p className="text-xs" style={{ color: textColor }}>
            {content?.contact_details?.work_email}
          </p>
          <p className="text-xs" style={{ color: textColor }}>
            {content?.contact_details?.work_phone}
          </p>
          {content?.contact_details?.website && (
            <p className="text-xs" style={{ color: textColor }}>
              {content.contact_details.website.replace('https://', '')}
            </p>
          )}
        </div>
      </div>
    </div>
  );

  const renderExecutiveLayout = () => (
    <div 
      className="relative overflow-hidden"
      style={{ 
        width: isVertical ? dimensions.height : dimensions.width,
        height: isVertical ? dimensions.width : dimensions.height,
        background: `linear-gradient(145deg, ${bgColor}, ${bgColor}DD)`,
        color: textColor,
        borderRadius,
        boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.02)',
        border: '1px solid rgba(255,255,255,0.2)'
      }}
    >
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
        backgroundSize: '20px 20px'
      }} />
      
      <div className="relative h-full p-5 flex items-center">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            {content?.personal_info?.company_logo ? (
              <img 
                src={content.personal_info.company_logo} 
                alt="Logo"
                className="w-12 h-12 object-contain"
              />
            ) : (
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg"
                style={{ background: primaryColor }}
              >
                {content?.personal_info?.company_name?.charAt(0) || 'A'}
              </div>
            )}
            <div>
              <h3 className="font-bold text-lg" style={{ color: textColor }}>
                {getFullName()}
              </h3>
              <p className="text-xs font-medium" style={{ color: primaryColor }}>
                {content?.personal_info?.professional_title}
              </p>
            </div>
          </div>
          
          <div className="space-y-1.5 mt-2">
            <div className="flex items-center gap-2 text-xs">
              <Mail className="w-3 h-3" style={{ color: primaryColor }} />
              <span>{content?.contact_details?.work_email}</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Phone className="w-3 h-3" style={{ color: primaryColor }} />
              <span>{content?.contact_details?.work_phone}</span>
            </div>
          </div>
        </div>
        
        <div className="ml-4 text-right">
          <p className="text-xs font-medium" style={{ color: textColor }}>
            {content?.personal_info?.company_name}
          </p>
          {content?.personal_info?.company_tagline && (
            <p className="text-xs opacity-60 mt-1" style={{ color: textColor }}>
              {content.personal_info.company_tagline}
            </p>
          )}
        </div>
      </div>
    </div>
  );

  switch(layout) {
    case 'creative':
      return renderCreativeLayout();
    case 'classic':
      return renderClassicLayout();
    case 'minimalist':
      return renderMinimalistLayout();
    case 'executive':
      return renderExecutiveLayout();
    case 'corporate':
      return renderExecutiveLayout(); // Similar to executive
    default:
      return renderModernLayout();
  }
};

export default BusinessCardPreview;