// src/components/templates/portfolio/PortfolioTemplate.jsx - FIXED WITH PREVIEW MODE
import React from 'react';
import { 
  Github, Twitter, Linkedin, Mail, MapPin, 
  Briefcase, Code, Award, ChevronRight,
  Download, Sparkles, ExternalLink, Star,
  User, Layers, PenTool, Smartphone,
  Users, Dribbble, ArrowRight, Quote
} from 'lucide-react';

const PortfolioTemplate = ({ 
  content, 
  customization = {}, 
  isPreview,
  hideNavigation = false, // New prop to hide navigation
  standalone = false,     // New prop for standalone mode
  page 
}) => {
  // Ensure content has default values matching the template structure
  const data = {
    hero: {
      full_name: content?.hero?.full_name || 'Alex Johnson',
      title: content?.hero?.title || 'Senior Product Designer & Developer',
      tagline: content?.hero?.tagline || 'Crafting digital experiences that bridge the gap between design and technology.',
      profile_image: content?.hero?.profile_image || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      availability: content?.hero?.availability || 'available',
      resume_url: content?.hero?.resume_url || ''
    },
    about: {
      about_title: content?.about?.about_title || 'Designing with Purpose',
      about_content: content?.about?.about_content || 'With over 5 years of experience in product design and development, I help startups and enterprises transform complex problems into elegant, user-centered solutions.',
      about_image: content?.about?.about_image || '',
      skills: Array.isArray(content?.about?.skills) 
        ? content.about.skills 
        : (typeof content?.about?.skills === 'string' 
          ? content.about.skills.split(',').map(s => s.trim()).filter(Boolean)
          : ['Product Strategy', 'UI/UX Design', 'React/Next.js', 'Design Systems', 'User Research', 'Prototyping', 'Frontend Dev', 'Accessibility'])
    },
    services: {
      section_title: content?.services?.section_title || 'Services I Offer',
      service_1_title: content?.services?.service_1_title || 'Product Design',
      service_1_description: content?.services?.service_1_description || 'End-to-end product design from concept to high-fidelity prototypes',
      service_1_icon: content?.services?.service_1_icon || 'PenTool',
      service_2_title: content?.services?.service_2_title || 'Frontend Development',
      service_2_description: content?.services?.service_2_description || 'Responsive, performant web applications with modern frameworks',
      service_2_icon: content?.services?.service_2_icon || 'Code',
      service_3_title: content?.services?.service_3_title || 'Design Systems',
      service_3_description: content?.services?.service_3_description || 'Scalable, maintainable design systems for consistent user experiences',
      service_3_icon: content?.services?.service_3_icon || 'Layers'
    },
    projects: {
      section_title: content?.projects?.section_title || 'Selected Work',
      section_subtitle: content?.projects?.section_subtitle || 'Real projects with real impact',
      project_1_enabled: content?.projects?.project_1_enabled !== false,
      project_1_title: content?.projects?.project_1_title || 'E-commerce Platform Redesign',
      project_1_category: content?.projects?.project_1_category || 'E-commerce',
      project_1_description: content?.projects?.project_1_description || 'Complete overhaul resulting in 45% increase in conversion',
      project_1_image: content?.projects?.project_1_image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      project_1_url: content?.projects?.project_1_url || '',
      project_1_github: content?.projects?.project_1_github || '',
      project_1_technologies: Array.isArray(content?.projects?.project_1_technologies) 
        ? content.projects.project_1_technologies 
        : ['React', 'Node.js', 'MongoDB', 'Stripe'],
      project_1_results: Array.isArray(content?.projects?.project_1_results)
        ? content.projects.project_1_results
        : ['45% ↑ Conversion', '60% ↑ Speed', '2.5x ↑ Engagement'],
      project_2_enabled: content?.projects?.project_2_enabled !== false,
      project_2_title: content?.projects?.project_2_title || 'Mobile Banking App',
      project_2_category: content?.projects?.project_2_category || 'Fintech',
      project_2_description: content?.projects?.project_2_description || 'Fintech application serving 100k+ users with 4.9⭐ rating',
      project_2_image: content?.projects?.project_2_image || 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
      project_2_url: content?.projects?.project_2_url || '',
      project_2_github: content?.projects?.project_2_github || '',
      project_2_technologies: Array.isArray(content?.projects?.project_2_technologies)
        ? content.projects.project_2_technologies
        : ['React Native', 'Express', 'PostgreSQL', 'AWS'],
      project_2_results: Array.isArray(content?.projects?.project_2_results)
        ? content.projects.project_2_results
        : ['100k+ Users', '4.9★ Rating', '$2M+ Saved']
    },
    testimonials: {
      section_title: content?.testimonials?.section_title || 'Kind Words',
      testimonial_1_author: content?.testimonials?.testimonial_1_author || 'Sarah Chen',
      testimonial_1_role: content?.testimonials?.testimonial_1_role || 'CTO, TechStart',
      testimonial_1_content: content?.testimonials?.testimonial_1_content || 'Alex is an exceptional designer and developer. He transformed our product vision into reality.',
      testimonial_1_avatar: content?.testimonials?.testimonial_1_avatar || 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop',
      testimonial_1_rating: content?.testimonials?.testimonial_1_rating || 5,
      testimonial_2_author: content?.testimonials?.testimonial_2_author || 'Michael Rodriguez',
      testimonial_2_role: content?.testimonials?.testimonial_2_role || 'Product Manager, InnovateCo',
      testimonial_2_content: content?.testimonials?.testimonial_2_content || 'Working with Alex was a pleasure. His ability to understand complex requirements is unmatched.',
      testimonial_2_avatar: content?.testimonials?.testimonial_2_avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      testimonial_2_rating: content?.testimonials?.testimonial_2_rating || 5
    },
    contact: {
      contact_title: content?.contact?.contact_title || "Let's Create Something Amazing",
      contact_subtitle: content?.contact?.contact_subtitle || 'Have a project in mind? I\'d love to hear about it.',
      email: content?.contact?.email || 'alex@creativestudio.com',
      phone: content?.contact?.phone || '',
      location: content?.contact?.location || 'San Francisco, CA / Remote',
      calendly_url: content?.contact?.calendly_url || '',
      github_url: content?.contact?.github_url || 'https://github.com/alexjohnson',
      linkedin_url: content?.contact?.linkedin_url || 'https://linkedin.com/in/alexjohnson',
      twitter_url: content?.contact?.twitter_url || 'https://twitter.com/alexjohnson',
      dribbble_url: content?.contact?.dribbble_url || ''
    },
    footer: {
      show_copyright: content?.footer?.show_copyright !== false,
      copyright_text: content?.footer?.copyright_text || 'All rights reserved.',
      show_social: content?.footer?.show_social !== false
    }
  };

  // Apply custom colors from customization
  const primaryColor = customization?.colors?.primary || customization?.primaryColor || '#7C3AED';
  const secondaryColor = customization?.colors?.secondary || customization?.secondaryColor || '#06B6D4';
  const theme = customization?.theme || 'light';
  const borderRadius = customization?.borderRadius || '1rem';

  // Determine if we're in preview mode (either from props or from context)
  const isPreviewMode = isPreview || hideNavigation || standalone;

  // Helper function to render icons
  const renderIcon = (iconName) => {
    const iconProps = { className: "w-5 h-5" };
    switch(iconName) {
      case 'PenTool': return <PenTool {...iconProps} />;
      case 'Code': return <Code {...iconProps} />;
      case 'Layers': return <Layers {...iconProps} />;
      case 'Smartphone': return <Smartphone {...iconProps} />;
      default: return <Sparkles {...iconProps} />;
    }
  };

  // Get availability badge color
  const getAvailabilityColor = () => {
    switch(data.hero.availability) {
      case 'available': return 'bg-green-100 text-green-700';
      case 'freelance': return 'bg-purple-100 text-purple-700';
      case 'fulltime': return 'bg-blue-100 text-blue-700';
      case 'busy': return 'bg-amber-100 text-amber-700';
      default: return 'bg-green-100 text-green-700';
    }
  };

  const getAvailabilityText = () => {
    switch(data.hero.availability) {
      case 'available': return 'Available for work';
      case 'freelance': return 'Open to freelance';
      case 'fulltime': return 'Seeking full-time';
      case 'busy': return 'Currently busy';
      default: return 'Available for work';
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* Preview Mode Badge - Only show when in preview mode */}
      {isPreviewMode && (
        <div className="fixed top-4 right-4 z-50">
          <div className="px-3 py-1.5 bg-amber-500 text-white text-xs rounded-full shadow-lg flex items-center gap-1.5">
            <Sparkles className="w-3 h-3" />
            Preview Mode
          </div>
        </div>
      )}

      {/* Navigation - Only render if NOT in preview mode */}
      {!isPreviewMode && (
        <nav className={`fixed top-0 left-0 right-0 z-40 border-b ${theme === 'dark' ? 'bg-gray-900/80 border-gray-800' : 'bg-white/80 border-gray-100'} backdrop-blur-md`}>
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}
                >
                  <span className="text-white font-bold text-lg">
                    {data.hero.full_name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <span className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {data.hero.full_name.split(' ')[0]}
                </span>
              </div>
              <div className="hidden md:flex items-center gap-8">
                <a href="#work" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors font-medium`}>Work</a>
                <a href="#about" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors font-medium`}>About</a>
                <a href="#services" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors font-medium`}>Services</a>
                <a href="#contact" className={`${theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors font-medium`}>Contact</a>
              </div>
              <a 
                href="#contact" 
                className="px-6 py-2.5 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all font-medium"
                style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}
              >
                Let's Talk
              </a>
            </div>
          </div>
        </nav>
      )}

      {/* Add padding top only when navigation is visible */}
      <div className={!isPreviewMode ? 'pt-20' : ''}>
        {/* Hero Section */}
        <section className={`py-20 px-6 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 via-white to-pink-50'}`}>
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                {!isPreviewMode && (
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${getAvailabilityColor()}`}>
                    <Sparkles className="w-4 h-4" />
                    {getAvailabilityText()}
                  </div>
                )}
                
                <h1 className={`text-5xl md:text-6xl lg:text-7xl font-bold leading-tight ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {data.hero.full_name.split(' ').map((word, i) => 
                    i === 0 ? word : (
                      <span 
                        key={i} 
                        className="text-transparent bg-clip-text"
                        style={{ backgroundImage: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}
                      > {word}</span>
                    )
                  )}
                </h1>
                
                <p className={`text-2xl font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {data.hero.title}
                </p>
                
                <p className={`text-lg leading-relaxed max-w-xl ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {data.hero.tagline}
                </p>
                
                <div className="flex gap-8 pt-4">
                  <div>
                    <div className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>5+</div>
                    <div className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>Years Experience</div>
                  </div>
                  <div>
                    <div className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>50+</div>
                    <div className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>Projects</div>
                  </div>
                  <div>
                    <div className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>30+</div>
                    <div className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>Happy Clients</div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-4 pt-4">
                  <a
                    href="#contact"
                    className="px-8 py-4 text-white rounded-xl font-medium hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2"
                    style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}
                  >
                    Start a Project
                    <ChevronRight className="w-4 h-4" />
                  </a>
                  {data.hero.resume_url && !isPreviewMode && (
                    <a
                      href={data.hero.resume_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-8 py-4 rounded-xl font-medium border-2 flex items-center gap-2 transition-all ${
                        theme === 'dark' 
                          ? 'bg-gray-800 text-white border-gray-700 hover:border-gray-600' 
                          : 'bg-white text-gray-700 border-gray-200 hover:border-purple-600 hover:text-purple-600'
                      }`}
                    >
                      <Download className="w-4 h-4" />
                      Download CV
                    </a>
                  )}
                </div>
                
                {!isPreviewMode && (
                  <div className="flex items-center gap-4 pt-6">
                    <span className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>Follow me:</span>
                    {data.contact.github_url && (
                      <a href={data.contact.github_url} target="_blank" rel="noopener noreferrer" className={`p-3 rounded-xl transition-all ${theme === 'dark' ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-900 hover:text-white'}`}>
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {data.contact.twitter_url && (
                      <a href={data.contact.twitter_url} target="_blank" rel="noopener noreferrer" className={`p-3 rounded-xl transition-all ${theme === 'dark' ? 'bg-gray-800 text-gray-300 hover:bg-blue-600' : 'bg-gray-100 text-gray-600 hover:bg-blue-500 hover:text-white'}`}>
                        <Twitter className="w-5 h-5" />
                      </a>
                    )}
                    {data.contact.linkedin_url && (
                      <a href={data.contact.linkedin_url} target="_blank" rel="noopener noreferrer" className={`p-3 rounded-xl transition-all ${theme === 'dark' ? 'bg-gray-800 text-gray-300 hover:bg-blue-700' : 'bg-gray-100 text-gray-600 hover:bg-blue-700 hover:text-white'}`}>
                        <Linkedin className="w-5 h-5" />
                      </a>
                    )}
                    {data.contact.dribbble_url && (
                      <a href={data.contact.dribbble_url} target="_blank" rel="noopener noreferrer" className={`p-3 rounded-xl transition-all ${theme === 'dark' ? 'bg-gray-800 text-gray-300 hover:bg-pink-600' : 'bg-gray-100 text-gray-600 hover:bg-pink-600 hover:text-white'}`}>
                        <Dribbble className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
              
              <div className="relative flex justify-center">
                <div className="relative w-96 h-96">
                  <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-30"
                       style={{ background: primaryColor }}></div>
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full blur-3xl opacity-30"
                       style={{ background: secondaryColor || primaryColor }}></div>
                  
                  <div className="relative w-full h-full">
                    <div className="absolute inset-0 rounded-[2.5rem] rotate-6 opacity-20"
                         style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}></div>
                    <div className="absolute inset-0 rounded-[2.5rem] -rotate-3 opacity-20"
                         style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}></div>
                    <div className="relative w-full h-full overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl">
                      <img
                        src={data.hero.profile_image}
                        alt={data.hero.full_name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  
                  {!isPreviewMode && (
                    <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                           style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}>
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-gray-900">5+</p>
                        <p className="text-xs text-gray-500">Years of Excellence</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Rest of the sections remain the same... */}
        {/* About Section */}
        <section id="about" className={`py-24 px-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-sm uppercase tracking-wider font-semibold"
                    style={{ color: primaryColor }}>About Me</span>
              <h2 className={`text-4xl md:text-5xl font-bold mt-4 mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {data.about.about_title}
              </h2>
              <div className="w-24 h-1.5 mx-auto rounded-full"
                   style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}></div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className={`lg:col-span-2 rounded-3xl p-8 shadow-xl ${
                theme === 'dark' 
                  ? 'bg-gray-900 border-gray-700' 
                  : 'bg-gradient-to-br from-gray-50 to-white border border-gray-100'
              }`}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                       style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}>
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>My Journey</h3>
                    <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}>Product Designer & Developer</p>
                  </div>
                </div>
                <p className={`text-lg leading-relaxed mb-6 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {data.about.about_content}
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium flex items-center gap-2">
                    Design Thinker
                  </span>
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium flex items-center gap-2">
                    Code Artist
                  </span>
                  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-2">
                    User Advocate
                  </span>
                </div>
              </div>

              <div className="rounded-3xl p-8 text-white shadow-xl"
                   style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur">
                    <Code className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">Core Skills</h3>
                </div>
                <div className="space-y-4">
                  {data.about.skills.slice(0, 5).map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-white/90">{skill}</span>
                        <span className="text-xs text-white/70">{95 - index * 5}%</span>
                      </div>
                      <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-white rounded-full"
                          style={{ width: `${95 - index * 5}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className={`py-24 px-6 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-sm uppercase tracking-wider font-semibold"
                    style={{ color: primaryColor }}>Services</span>
              <h2 className={`text-4xl md:text-5xl font-bold mt-4 mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {data.services.section_title}
              </h2>
              <p className={`text-xl max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                What I can do for you and your business
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => {
                const title = data.services[`service_${i}_title`];
                const description = data.services[`service_${i}_description`];
                const icon = data.services[`service_${i}_icon`];
                
                if (!title) return null;
                
                return (
                  <div key={i} className={`group p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 ${
                    theme === 'dark'
                      ? 'bg-gray-800 hover:bg-gray-700'
                      : 'bg-white hover:shadow-xl'
                  }`}>
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-white"
                         style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}>
                      {renderIcon(icon)}
                    </div>
                    <h3 className={`text-2xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {title}
                    </h3>
                    <p className={`mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {description}
                    </p>
                    {!isPreviewMode && (
                      <a href="#contact" className={`inline-flex items-center gap-2 font-semibold group-hover:gap-3 transition-all`}
                         style={{ color: primaryColor }}>
                        Learn more
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="work" className={`py-24 px-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-sm uppercase tracking-wider font-semibold"
                    style={{ color: primaryColor }}>Portfolio</span>
              <h2 className={`text-4xl md:text-5xl font-bold mt-4 mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {data.projects.section_title}
              </h2>
              <p className={`text-xl max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {data.projects.section_subtitle}
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {[1, 2].map((i) => {
                const enabled = data.projects[`project_${i}_enabled`];
                if (!enabled) return null;
                
                const title = data.projects[`project_${i}_title`];
                const description = data.projects[`project_${i}_description`];
                const image = data.projects[`project_${i}_image`];
                const technologies = data.projects[`project_${i}_technologies`] || [];
                const results = data.projects[`project_${i}_results`] || [];
                const url = data.projects[`project_${i}_url`];
                
                return (
                  <div key={i} className={`group rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                    theme === 'dark' ? 'bg-gray-900' : 'bg-white'
                  }`}>
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute bottom-6 left-6 right-6 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
                        <div className="flex flex-wrap gap-2">
                          {technologies.slice(0, 3).map((tech, idx) => (
                            <span key={idx} className="px-3 py-1.5 bg-white/20 backdrop-blur text-white text-xs font-medium rounded-lg">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="p-8">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className={`text-2xl font-bold group-hover:transition-colors ${
                          theme === 'dark' ? 'text-white group-hover:text-purple-400' : 'text-gray-900 group-hover:text-purple-600'
                        }`}>
                          {title}
                        </h3>
                        {url && !isPreviewMode && (
                          <a href={url} target="_blank" rel="noopener noreferrer" 
                             className={`p-2 rounded-lg transition-colors ${
                               theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                             }`}>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      <p className={`mb-6 leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                        {description}
                      </p>
                      {results.length > 0 && (
                        <div className="grid grid-cols-3 gap-3 mb-6">
                          {results.slice(0, 3).map((result, idx) => (
                            <div key={idx} className={`rounded-lg p-3 text-center ${
                              theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50'
                            }`}>
                              <span className="text-sm font-semibold" style={{ color: primaryColor }}>{result}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {!isPreviewMode && (
                        <a
                          href={url || '#'}
                          target={url ? "_blank" : "_self"}
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-semibold group/link"
                          style={{ color: primaryColor }}
                        >
                          View Case Study
                          <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            
            {!isPreviewMode && (
              <div className="text-center mt-12">
                <button className={`px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-xl inline-flex items-center gap-2 ${
                  theme === 'dark'
                    ? 'bg-gray-700 text-white hover:bg-gray-600'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}>
                  View All Projects
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className={`py-24 px-6 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-sm uppercase tracking-wider font-semibold"
                    style={{ color: primaryColor }}>Testimonials</span>
              <h2 className={`text-4xl md:text-5xl font-bold mt-4 mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {data.testimonials.section_title}
              </h2>
              <p className={`text-xl max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                What clients and colleagues say about working with me
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2].map((i) => {
                const author = data.testimonials[`testimonial_${i}_author`];
                const role = data.testimonials[`testimonial_${i}_role`];
                const content = data.testimonials[`testimonial_${i}_content`];
                const avatar = data.testimonials[`testimonial_${i}_avatar`];
                const rating = data.testimonials[`testimonial_${i}_rating`] || 5;
                
                if (!author) return null;
                
                return (
                  <div key={i} className={`p-8 rounded-3xl relative ${
                    theme === 'dark'
                      ? 'bg-gray-800'
                      : 'bg-white shadow-lg'
                  }`}>
                    <Quote className="absolute top-6 right-6 w-10 h-10 opacity-10"
                           style={{ color: primaryColor }} />
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-full overflow-hidden">
                        <img src={avatar} alt={author} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                          {author}
                        </h4>
                        <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                          {role}
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          {[...Array(5)].map((_, idx) => (
                            <Star key={idx} className={`w-4 h-4 ${idx < rating ? 'fill-current text-yellow-400' : 'text-gray-300'}`} />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className={`text-lg leading-relaxed italic ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                      "{content}"
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 relative overflow-hidden"
                 style={{ background: `linear-gradient(135deg, ${primaryColor}CC, ${secondaryColor || primaryColor}CC)` }}>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }}></div>
          </div>
          
          <div className="max-w-7xl mx-auto relative">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur text-white rounded-full text-sm font-medium mb-4">
                📬 Get In Touch
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                {data.contact.contact_title}
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                {data.contact.contact_subtitle}
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div className="space-y-6">
                <div className="group bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all hover:scale-[1.02]">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center shadow-lg bg-white/20">
                      <Mail className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white/80 mb-1">Email</p>
                      <a 
                        href={`mailto:${data.contact.email}`}
                        className="text-2xl font-semibold text-white hover:text-white/80 transition-colors"
                      >
                        {data.contact.email}
                      </a>
                      <p className="text-sm text-white/70 mt-2">Typically replies within 24h</p>
                    </div>
                  </div>
                </div>

                <div className="group bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all hover:scale-[1.02]">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center shadow-lg bg-white/20">
                      <MapPin className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white/80 mb-1">Location</p>
                      <p className="text-2xl font-semibold text-white">
                        {data.contact.location}
                      </p>
                      <p className="text-sm text-white/70 mt-2">Available for remote work worldwide</p>
                    </div>
                  </div>
                </div>

                {!isPreviewMode && (
                  <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
                    <p className="text-lg font-semibold text-white mb-4">Connect with me</p>
                    <div className="flex gap-4">
                      {data.contact.github_url && (
                        <a href={data.contact.github_url} target="_blank" rel="noopener noreferrer" 
                           className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-white/30 hover:scale-110 transition-all">
                          <Github className="w-6 h-6" />
                        </a>
                      )}
                      {data.contact.twitter_url && (
                        <a href={data.contact.twitter_url} target="_blank" rel="noopener noreferrer" 
                           className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-white/30 hover:scale-110 transition-all">
                          <Twitter className="w-6 h-6" />
                        </a>
                      )}
                      {data.contact.linkedin_url && (
                        <a href={data.contact.linkedin_url} target="_blank" rel="noopener noreferrer" 
                           className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-white/30 hover:scale-110 transition-all">
                          <Linkedin className="w-6 h-6" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-20"
                     style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full blur-3xl opacity-20"
                     style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}></div>
                
                <div className="relative">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h3>
                  
                  <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                        <input
                          type="text"
                          placeholder="John"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 transition-all"
                          style={{ focusRingColor: primaryColor }}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                        <input
                          type="text"
                          placeholder="Doe"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 transition-all"
                          style={{ focusRingColor: primaryColor }}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="email"
                          placeholder="hello@example.com"
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 transition-all"
                          style={{ focusRingColor: primaryColor }}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                      <textarea
                        placeholder="Tell me about your project..."
                        rows={4}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 transition-all resize-none"
                        style={{ focusRingColor: primaryColor }}
                      ></textarea>
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full px-6 py-4 text-white rounded-xl font-semibold hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group"
                      style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}
                    >
                      Send Message
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    
                    <p className="text-sm text-gray-500 text-center">
                      ✨ I'll get back to you within 24 hours
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer - Only show if NOT in preview mode */}
        {!isPreviewMode && data.footer.show_copyright && (
          <footer className={`py-8 px-6 ${theme === 'dark' ? 'bg-gray-950' : 'bg-gray-900'}`}>
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                       style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor || primaryColor})` }}>
                    <span className="text-white font-bold text-sm">
                      {data.hero.full_name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <span className="text-white font-semibold">{data.hero.full_name}</span>
                </div>
                
                <div className="flex items-center gap-6">
                  <a href="#work" className="text-gray-400 hover:text-white transition-colors text-sm">Work</a>
                  <a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm">About</a>
                  <a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm">Services</a>
                  <a href="#contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</a>
                </div>
                
                <p className="text-sm text-gray-500">
                  © {new Date().getFullYear()} {data.footer.copyright_text}
                </p>
              </div>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
};

export default PortfolioTemplate;