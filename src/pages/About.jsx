import { motion } from 'framer-motion';
import { Users, Target, Globe, Shield, Rocket, Award, Coffee, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const stats = [
  { value: '50K+', label: 'Businesses Trust Us', icon: Users },
  { value: '200+', label: 'Countries Served', icon: Globe },
  { value: '15M+', label: 'Links Created', icon: Target },
  { value: '99.9%', label: 'Uptime', icon: Shield },
];

const values = [
  {
    icon: Target,
    title: 'Mission-Driven',
    description: 'Building tools that make link management simple and powerful for everyone.',
  },
  {
    icon: Users,
    title: 'Customer First',
    description: 'Your success is our success. We listen, adapt, and improve constantly.',
  },
  {
    icon: Shield,
    title: 'Trust & Security',
    description: 'Enterprise-grade security with privacy at the core of everything we build.',
  },
  {
    icon: Heart,
    title: 'Passion for Excellence',
    description: 'We never settle for "good enough" when we can make it great.',
  },
];

const team = [
  {
    name: 'Alex Johnson',
    role: 'CEO & Founder',
    bio: 'Former product lead at Google, passionate about developer tools.',
    emoji: '👨‍💼',
  },
  {
    name: 'Sarah Chen',
    role: 'CTO',
    bio: 'Ex-AWS engineer specializing in distributed systems.',
    emoji: '👩‍💻',
  },
  {
    name: 'Marcus Lee',
    role: 'Head of Product',
    bio: 'Product veteran from Stripe focused on user experience.',
    emoji: '👨‍🎨',
  },
  {
    name: 'Elena Rossi',
    role: 'Lead Designer',
    bio: 'Previously at Figma, creating intuitive interfaces.',
    emoji: '👩‍🎨',
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <Award className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Since 2026</span>
            </motion.div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              We're on a mission to{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                simplify link management
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              What started as a side project is now powering millions of links for businesses worldwide.
              We're building the future of link management, one click at a time.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mt-12 sm:mt-16"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="p-4 sm:p-6 rounded-xl bg-card border border-border/50 text-center"
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2 text-primary" />
                  <p className="text-xl sm:text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Our Story</h2>
              <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2020, Snipzo began with a simple observation: 
                  managing and tracking links was too complicated and expensive for small businesses.
                  We set out to build a solution that combines powerful analytics with simplicity.
                </p>
                <p>
                  Today, we're proud to serve over 50,000 businesses ranging from ambitious startups 
                  to Fortune 500 companies, helping them understand their audience and optimize their 
                  marketing efforts through better link management.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">What Drives Us</h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              The principles that guide our decisions every day
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg"
                >
                  <div className="inline-flex p-2 rounded-lg bg-primary/10 mb-4">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Meet the Team</h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              The passionate people building Snipzo
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg text-center"
              >
                <div className="text-4xl mb-3">{member.emoji}</div>
                <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-r from-primary to-accent p-8 sm:p-12"
          >
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <div className="inline-flex p-2 rounded-lg bg-white/10 mb-4">
                <Coffee className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3">
                Join us in shaping the future
              </h2>
              
              <p className="text-sm sm:text-base text-white/90 mb-6">
                Start your journey with Snipzo today
              </p>
              
              <Button 
                size="lg"
                className="bg-white text-primary hover:bg-white/90 px-6 sm:px-8 py-4 sm:py-6 text-sm sm:text-base font-semibold rounded-xl w-full sm:w-auto"
                asChild
              >
                <a href="/auth?signup=true">Get Started Free</a>
              </Button>
              
              <p className="text-xs sm:text-sm text-white/70 mt-4">
                No credit card required • 14-day free trial
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}