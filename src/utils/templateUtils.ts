// src/utils/templateUtils.ts
export const getTemplateType = (page: any): 'portfolio' | 'business-card' | 'default' => {
  const templateSlug = page.template?.slug || '';
  const templateName = page.template?.name || page.title || '';
  
  if (templateSlug.includes('portfolio') || 
      templateName.includes('Portfolio') || 
      (page.content?.hero && page.content?.about)) {
    return 'portfolio';
  }
  
  if (templateSlug.includes('business-card') || 
      templateName.includes('Business Card') ||
      (page.content?.profile && page.content?.contact)) {
    return 'business-card';
  }
  
  return 'default';
};

export const transformPageDataForTemplate = (page: any, templateType: string) => {
  const content = page.content || {};
  
  switch (templateType) {
    case 'portfolio':
      return {
        ...page,
        content: {
          hero: content.hero || {
            full_name: content['full name'] || content.name || '',
            title: content.title || '',
            tagline: content.tagline || '',
            profile_image: content['profile image'] || content.profileImage || ''
          },
          about: content.about || {
            about_title: content['about title'] || 'About',
            about_content: content['about content'] || '',
            skills: content.skills || ''
          },
          projects: content.projects || {
            section_title: content['section title'] || 'Projects',
            project_list: content['project list'] || []
          }
        }
      };
      
    case 'business-card':
      return {
        ...page,
        content: {
          profile: content.profile || {
            name: content.name || '',
            title: content.title || '',
            company: content.company || '',
            bio: content.bio || '',
            profile_image: content['profile image'] || content.profileImage || ''
          },
          contact: content.contact || {
            email: content.email || '',
            phone: content.phone || '',
            website: content.website || ''
          }
        }
      };
      
    default:
      return page;
  }
};