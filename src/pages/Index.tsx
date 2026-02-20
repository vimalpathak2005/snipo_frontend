import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Link2, QrCode, BarChart3, Shield, Zap, Globe, Sparkles, TrendingUp, Lock, Globe as GlobeIcon, Smartphone, Users, Target, Clock, Star, CheckCircle, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useState } from 'react';
import { toast } from 'sonner';

const features = [
  {
    icon: Link2,
    title: 'Smart URL Shortening',
    description: 'Transform lengthy URLs into clean, memorable links with advanced customization options.',
    gradient: 'from-blue-500 to-cyan-500',
    link: '/features#shortening',
  },
  {
    icon: QrCode,
    title: 'Dynamic QR Codes',
    description: 'Generate customizable QR codes with brand colors and dynamic content updates.',
    gradient: 'from-purple-500 to-pink-500',
    link: '/features#qr-codes',
  },
  {
    icon: BarChart3,
    title: 'Real-time Analytics',
    description: 'Track performance with detailed insights on clicks, locations, and user behavior.',
    gradient: 'from-green-500 to-emerald-500',
    link: '/features#analytics',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level security with SSL encryption and threat protection for all links.',
    gradient: 'from-orange-500 to-red-500',
    link: '/features#security',
  },
  {
    icon: Zap,
    title: 'Lightning Speed',
    description: 'Global CDN ensures instant redirects with 99.99% uptime guarantee.',
    gradient: 'from-yellow-500 to-amber-500',
    link: '/features#performance',
  },
  {
    icon: Globe,
    title: 'Brand Customization',
    description: 'Use custom domains and white-label solutions for professional branding.',
    gradient: 'from-indigo-500 to-blue-500',
    link: '/features#branding',
  },
];

const stats = [
  { value: '15M+', label: 'Links Created', suffix: 'and counting', icon: Link2, color: 'from-blue-500 to-cyan-500' },
  { value: '99.9%', label: 'Uptime', suffix: 'guaranteed reliability', icon: Zap, color: 'from-green-500 to-emerald-500' },
  { value: '200+', label: 'Countries', suffix: 'worldwide coverage', icon: Globe, color: 'from-purple-500 to-pink-500' },
  { value: '50K+', label: 'Businesses', suffix: 'trust our platform', icon: Users, color: 'from-orange-500 to-red-500' },
];

const integrations = [
  { 
    name: 'Slack', 
    color: 'bg-[#611f69] hover:bg-[#4a154b]',
    icon: '💬',
    url: '/integrations/slack'
  },
  { 
    name: 'Google', 
    color: 'bg-[#4285F4] hover:bg-[#3367D6]',
    icon: '🔍',
    url: '/integrations/google'
  },
  { 
    name: 'Shopify', 
    color: 'bg-[#7AB55C] hover:bg-[#5d9e43]',
    icon: '🛒',
    url: '/integrations/shopify'
  },
  { 
    name: 'Notion', 
    color: 'bg-[#000000] hover:bg-[#333333]',
    icon: '📝',
    url: '/integrations/notion'
  },
  { 
    name: 'Figma', 
    color: 'bg-[#F24E1E] hover:bg-[#d84315]',
    icon: '🎨',
    url: '/integrations/figma'
  },
  { 
    name: 'Zapier', 
    color: 'bg-[#FF4A00] hover:bg-[#e63e00]',
    icon: '⚡',
    url: '/integrations/zapier'
  },
];

const testimonials = [
  {
    name: 'Alex Chen',
    role: 'Marketing Director',
    company: 'TechCorp',
    content: 'Increased our click-through rates by 300% with detailed analytics.',
    avatar: '👨‍💼',
    rating: 5
  },
  {
    name: 'Sarah Johnson',
    role: 'E-commerce Manager',
    company: 'ShopSwift',
    content: 'The QR code generator saved us hours of design work every week.',
    avatar: '👩‍💼',
    rating: 5
  },
  {
    name: 'Michael Rodriguez',
    role: 'Developer',
    company: 'StartUpXYZ',
    content: 'API integration was seamless. Our team loves the custom branding options.',
    avatar: '👨‍💻',
    rating: 5
  },
];

const benefits = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Instant URL shortening with our global CDN'
  },
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description: 'Bank-level encryption and 99.9% uptime guarantee'
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Real-time insights and detailed reporting'
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Share links and analytics with your entire team'
  }
];

export default function Index() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/auth?signup=true');
  };

  const handleFeatureClick = (link: string) => {
    navigate(link);
  };

  const handleIntegrationClick = (url: string) => {
    navigate(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/5 overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          {/* Floating gradient orbs */}
          <motion.div
            animate={{ 
              x: [0, 100, 0],
              y: [0, -50, 0],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-gradient-to-r from-primary/20 via-purple-500/10 to-transparent rounded-full blur-3xl"
          />
          <motion.div
            animate={{ 
              x: [0, -100, 0],
              y: [0, 50, 0],
              rotate: [360, 180, 0]
            }}
            transition={{ 
              duration: 25,
              repeat: Infinity,
              ease: "linear",
              delay: 5
            }}
            className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-r from-accent/20 via-pink-500/10 to-transparent rounded-full blur-3xl"
          />
          
          {/* Grid Pattern */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(0deg,white,transparent)]" />
          </div>
          
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-5xl mx-auto mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 backdrop-blur-sm mb-8 cursor-pointer group"
              onClick={() => navigate('/customers')}
            >
              <div className="relative">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <motion.div
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-primary/20 rounded-full blur-sm"
                />
              </div>
              <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Trusted by 50,000+ professionals worldwide
              </span>
              <ArrowRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6 leading-tight">
                <span className="block bg-gradient-to-r from-foreground via-foreground to-foreground/90 bg-clip-text text-transparent">
                  Transform Your Links Into
                </span>
                <span className="relative inline-block mt-2">
                  <span className="relative bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                    Powerful Marketing Tools
                  </span>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full"
                  />
                </span>
              </h1>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-10"
            >
              Advanced analytics, dynamic QR codes, and enterprise-grade security in one powerful platform. 
              Turn every link into an opportunity.
            </motion.p>
          </motion.div>

          {/* Main CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/40 via-accent/40 to-primary/40 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-gradient" />
              
              {/* Inner container */}
              <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-8 lg:p-12 shadow-2xl shadow-primary/5 overflow-hidden">
                {/* Subtle pattern */}
                <div className="absolute inset-0 bg-dot-pattern opacity-5" />
                
                <div className="relative z-10">
                  <div className="text-center mb-8">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                    >
                      <h3 className="text-2xl lg:text-3xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                        Start Growing Today
                      </h3>
                      <p className="text-muted-foreground text-lg">
                        Join thousands of businesses already using our platform
                      </p>
                    </motion.div>
                  </div>
                  

                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full sm:w-auto"
                    >
                      <Button 
                        onClick={handleGetStarted}
                        size="lg"
                        className="w-full h-14 rounded-xl bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 text-lg font-semibold group"
                      >
                        <Rocket className="w-5 h-5 mr-2" />
                        Get Started Free
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </motion.div>
                    
                    
                  </div>
                  
                  <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground mt-8 pt-8 border-t border-border/50">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="p-1.5 rounded-md bg-green-500/10">
                        <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                      </div>
                      <span>No credit card required</span>
                    </motion.div>
                    
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="p-1.5 rounded-md bg-blue-500/10">
                        <Clock className="w-3.5 h-3.5 text-blue-500" />
                      </div>
                      <span>14-day free trial</span>
                    </motion.div>
                    
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="p-1.5 rounded-md bg-purple-500/10">
                        <Star className="w-3.5 h-3.5 text-purple-500" />
                      </div>
                      <span>Cancel anytime</span>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-24"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative cursor-pointer"
                    onClick={() => navigate('/about#stats')}
                  >
                    <div className="relative p-6 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 border border-border/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 overflow-hidden">
                      {/* Gradient overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500" 
                           style={{ background: `linear-gradient(135deg, ${stat.color})` }} />
                      
                      {/* Animated border */}
                      <div className="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-br from-transparent via-border/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="relative">
                        <div className="flex items-center gap-4 mb-4">
                          <motion.div
                            whileHover={{ rotate: 15, scale: 1.1 }}
                            className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}
                          >
                            <Icon className="w-5 h-5 text-white" />
                          </motion.div>
                          <div>
                            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                              {stat.value}
                            </p>
                            <p className="text-sm font-semibold mt-1">{stat.label}</p>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">{stat.suffix}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/5 -z-10" />
        <motion.div
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
            rotate: [0, 90, 180, 270, 360]
          }}
          transition={{ 
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -right-40 top-1/4 w-96 h-96 bg-gradient-to-r from-primary/5 to-accent/5 rounded-full blur-3xl"
        />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 text-primary text-sm font-medium mb-6 cursor-pointer group"
              onClick={() => navigate('/features')}
            >
              <Zap className="w-4 h-4 animate-pulse" />
              <span className="font-semibold">Powerful Features</span>
              <ArrowRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </motion.div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Everything you need to{' '}
              <span className="relative">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  scale your impact
                </span>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 1 }}
                  className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent rounded-full"
                />
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Advanced tools designed for marketers, developers, and businesses of all sizes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
                className="group relative cursor-pointer"
                onClick={() => handleFeatureClick(feature.link)}
              >
                {/* Glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-br rounded-3xl blur opacity-0 group-hover:opacity-40 transition duration-500"
                     style={{ background: `linear-gradient(135deg, ${feature.gradient})` }} />
                
                <div className="relative p-8 rounded-3xl bg-gradient-to-br from-card/80 to-card/40 border border-border/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 hover:shadow-2xl h-full overflow-hidden">
                  {/* Feature icon */}
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg mb-6`}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                    {feature.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {feature.description}
                  </p>
                  
                  <div className="mt-auto pt-6 border-t border-border/50">
                    <div className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors group/link">
                      <span>Explore feature</span>
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Feature CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Button 
              onClick={() => navigate('/features')}
              className="rounded-full px-8 py-6 text-lg font-semibold bg-gradient-to-r from-primary to-accent"
            >
              View All Features
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-muted-foreground text-sm font-medium mb-4">
              <Users className="w-4 h-4" />
              Trusted by Industry Leaders
            </div>
            <h3 className="text-2xl font-bold mb-4">What Our Customers Say</h3>
            <p className="text-muted-foreground">
              Join thousands of businesses transforming their link strategy
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative"
              >
                <div className="relative p-6 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 border border-border/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-3xl">{testimonial.avatar}</div>
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role} • {testimonial.company}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Final CTA */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.005 }}
            className="relative rounded-3xl overflow-hidden group"
          >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-accent" />
            
            {/* Animated Orbs */}
            <motion.div
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"
            />
            <motion.div
              animate={{ 
                scale: [1, 1.4, 1],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"
            />
            
            {/* Content */}
            <div className="relative z-10 text-center p-12 lg:p-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                  Ready to transform your{' '}
                  <span className="relative">
                    <span className="relative z-10">digital presence?</span>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, duration: 1 }}
                      className="absolute -bottom-1 left-0 w-full h-2 bg-white/30 rounded-full"
                    />
                  </span>
                </h2>
                
                <p className="text-lg text-white/90 max-w-2xl mx-auto mb-10">
                  Join thousands of businesses driving better results from every link. 
                  Start your free trial today.
                </p>
              </motion.div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    size="xl" 
                    className="bg-white text-primary hover:bg-white/90 px-8 py-6 text-lg font-semibold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 group"
                    onClick={handleGetStarted}
                  >
                    <Rocket className="w-6 h-6 mr-2" />
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </div>
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="text-sm text-white/70 mt-8"
              >
                No credit card required • 14-day free trial • Cancel anytime
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}