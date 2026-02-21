import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BarChart3, Link2, QrCode, Shield, Zap, Globe, 
  Users, CheckCircle, Sparkles, Rocket, ArrowRight,
  Crown, Star, Clock, Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const features = [
  {
    icon: Link2,
    title: 'Smart Shortening',
    description: 'Create branded, memorable short links with advanced customization.',
    highlights: ['Custom slugs', 'Branded domains', 'Link expiration'],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Track clicks, locations, and devices with real-time insights.',
    highlights: ['Real-time tracking', 'Geographic data', 'Device analytics'],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: QrCode,
    title: 'Dynamic QR Codes',
    description: 'Generate customizable QR codes that update without changing the code.',
    highlights: ['Dynamic content', 'Custom designs', 'Scan tracking'],
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level security with encryption and threat monitoring.',
    highlights: ['SSL encryption', 'DDoS protection', 'Audit logs'],
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Work together with role-based access and team management.',
    highlights: ['Team workspaces', 'Role management', 'Activity logs'],
    gradient: 'from-indigo-500 to-blue-500',
  },
  {
    icon: Zap,
    title: 'API Access',
    description: 'Powerful REST API and webhooks for custom integrations.',
    highlights: ['REST API', 'Webhooks', 'Documentation'],
    gradient: 'from-yellow-500 to-amber-500',
  },
];

const plans = [
  {
    name: 'Basic',
    price: 'Free',
    features: ['Custom domains', 'Basic analytics', '1 team member', 'Email support'],
    cta: 'Start Free',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    features: ['Custom domains', 'Advanced analytics', '5 team members', 'API access', 'Priority support'],
    cta: 'Start Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    features: ['Everything in Pro', 'Unlimited members', 'SLA guarantee', '24/7 support', 'SAML SSO'],
    cta: 'Contact Sales',
    popular: false,
  },
];

const stats = [
  { icon: Zap, value: '99.9%', label: 'Uptime' },
  { icon: Globe, value: '200+', label: 'Countries' },
  { icon: Users, value: '50K+', label: 'Customers' },
  { icon: Star, value: '4.9/5', label: 'Rating' },
];

export default function Features() {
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
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Powerful Features</span>
            </motion.div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              Everything you need to{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                grow your business
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-muted-foreground mb-8 sm:mb-10">
              Advanced tools designed for marketers, developers, and businesses of all sizes.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Button 
                size="lg"
                className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 bg-gradient-to-r from-primary to-accent text-base sm:text-lg font-semibold"
                asChild
              >
                <Link to="/auth?signup=true">
                  <Rocket className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Start Free Trial
                </Link>
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg font-semibold"
                asChild
              >
                <Link to="/pricing">
                  View Pricing
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto mt-12 sm:mt-16"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="p-4 rounded-xl bg-card border border-border/50 text-center"
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2 text-primary" />
                  <p className="text-lg sm:text-xl font-bold">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Powerful features, simple interface
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Everything you need to manage, track, and optimize your links
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg"
                >
                  <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${feature.gradient} mb-4`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
                  
                  <ul className="space-y-2">
                    {feature.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2 text-xs sm:text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Crown className="w-4 h-4" />
              Simple Pricing
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Choose the right plan for you
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              No hidden fees. Cancel anytime.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-6 rounded-xl bg-card border ${
                  plan.popular ? 'border-primary shadow-lg shadow-primary/10' : 'border-border/50'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-2xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-sm text-muted-foreground">{plan.period}</span>
                  )}
                </div>
                
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-primary to-accent' 
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                  variant={plan.popular ? 'default' : 'secondary'}
                  asChild
                >
                  <Link to={plan.name === 'Enterprise' ? '/contact' : '/auth?signup=true'}>
                    {plan.cta}
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-r from-primary to-accent p-8 sm:p-12"
          >
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <Target className="w-8 h-8 sm:w-10 sm:h-10 text-white mx-auto mb-4" />
              
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3">
                Ready to transform your link strategy?
              </h2>
              
              <p className="text-sm sm:text-base text-white/90 mb-6">
                Join thousands of businesses already using our platform
              </p>
              
              <Button 
                size="lg"
                className="bg-white text-primary hover:bg-white/90 px-6 sm:px-8 py-4 sm:py-6 text-sm sm:text-base font-semibold rounded-xl w-full sm:w-auto"
                asChild
              >
                <Link to="/auth?signup=true">
                  Start Your Free Trial
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                </Link>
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