import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BarChart3, Link2, QrCode, Shield, Zap, Globe, 
  Users, CheckCircle, Sparkles, Rocket, ArrowRight,
  Crown, Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const features = [
  {
    icon: Link2,
    title: 'Smart URL Shortening',
    description: 'Create branded, memorable short links with advanced customization options.',
    highlights: ['Custom slugs', 'Branded domains', 'Link expiration', 'Password protection'],
    gradient: 'from-blue-500 to-cyan-500',
    stats: ['50M+ links shortened', '99.99% uptime', 'Global CDN'],
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Track clicks, locations, devices, and referrers with real-time insights.',
    highlights: ['Real-time tracking', 'Geographic data', 'Device analytics', 'Conversion tracking'],
    gradient: 'from-purple-500 to-pink-500',
    stats: ['Real-time updates', '30+ metrics', 'Export to CSV'],
  },
  {
    icon: QrCode,
    title: 'Dynamic QR Codes',
    description: 'Generate customizable QR codes that can be updated without changing the code.',
    highlights: ['Dynamic content', 'Custom designs', 'Analytics tracking', 'Bulk generation'],
    gradient: 'from-green-500 to-emerald-500',
    stats: ['Unlimited QR codes', 'Custom branding', 'Scan analytics'],
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level security with SSL encryption, DDoS protection, and threat monitoring.',
    highlights: ['SSL encryption', 'DDoS protection', 'Audit logs', 'SAML SSO'],
    gradient: 'from-orange-500 to-red-500',
    stats: ['SOC 2 compliant', 'GDPR ready', 'Zero data retention'],
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Work together with role-based access control and team management features.',
    highlights: ['Team workspaces', 'Role management', 'Shared links', 'Activity logs'],
    gradient: 'from-indigo-500 to-blue-500',
    stats: ['Unlimited team members', '5 role types', 'Activity dashboard'],
  },
  {
    icon: Zap,
    title: 'API & Integrations',
    description: 'Powerful API and pre-built integrations with your favorite tools.',
    highlights: ['REST API', 'Webhooks', 'Zapier integration', 'Slack integration'],
    gradient: 'from-yellow-500 to-amber-500',
    stats: ['99.9% API uptime', '100+ integrations', 'Detailed docs'],
  },
];

const comparisonFeatures = [
  {
    feature: 'Custom Domains',
    basic: true,
    pro: true,
    enterprise: true,
  },
  {
    feature: 'Advanced Analytics',
    basic: 'Limited',
    pro: true,
    enterprise: true,
  },
  {
    feature: 'Team Members',
    basic: '1',
    pro: '5',
    enterprise: 'Unlimited',
  },
  {
    feature: 'API Access',
    basic: false,
    pro: true,
    enterprise: true,
  },
  {
    feature: 'Priority Support',
    basic: false,
    pro: true,
    enterprise: '24/7',
  },
  {
    feature: 'SLA Guarantee',
    basic: false,
    pro: '99.9%',
    enterprise: '99.99%',
  },
];

const stats = [
  { icon: Zap, label: 'Lightning Fast', value: '99.9%', desc: 'Uptime' },
  { icon: Shield, label: 'Secure', value: '256-bit', desc: 'Encryption' },
  { icon: Globe, label: 'Global', value: '200+', desc: 'Countries' },
  { icon: Star, label: 'Optimized', value: 'All', desc: 'Devices' },
];

export default function Features() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/5">
      <Navbar />
      
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 w-[400px] h-[400px] bg-gradient-to-r from-primary/20 via-purple-500/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-gradient-to-r from-accent/20 via-pink-500/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(0deg,white,transparent)]" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 backdrop-blur-sm mb-8">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Explore Advanced Features
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Everything you need to{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                supercharge your links
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed mb-10 max-w-3xl mx-auto">
              Advanced tools and features designed for marketers, developers, and businesses of all sizes.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-12">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 border border-border/50 backdrop-blur-sm"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm font-semibold text-muted-foreground">{stat.label}</div>
                <div className="text-xs text-muted-foreground/70">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group relative p-8 rounded-3xl bg-gradient-to-br from-card/80 to-card/40 border border-border/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 hover:shadow-2xl"
              >
                {/* Icon */}
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg mb-6`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {feature.description}
                </p>
                
                {/* Highlights */}
                <ul className="space-y-2.5 mb-8">
                  {feature.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-3 text-sm">
                      <div className="flex-shrink-0 w-2 h-2 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
                
                {/* Stats */}
                <div className="pt-6 border-t border-border/50">
                  <div className="flex flex-wrap gap-2">
                    {feature.stats.map((stat, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-muted text-xs text-muted-foreground"
                      >
                        <CheckCircle className="w-3 h-3" />
                        {stat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-gradient-to-b from-transparent to-muted/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Crown className="w-4 h-4" />
              Choose Your Plan
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Compare{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Features
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Select the perfect plan for your needs
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left p-6 font-semibold">Feature</th>
                  <th className="text-center p-6">
                    <div className="inline-flex flex-col items-center">
                      <span className="font-semibold">Basic</span>
                      <span className="text-sm text-muted-foreground">Free</span>
                    </div>
                  </th>
                  <th className="text-center p-6">
                    <div className="inline-flex flex-col items-center">
                      <span className="font-semibold">Pro</span>
                      <span className="text-sm text-muted-foreground">$29/mo</span>
                    </div>
                  </th>
                  <th className="text-center p-6">
                    <div className="inline-flex flex-col items-center">
                      <span className="font-semibold">Enterprise</span>
                      <span className="text-sm text-muted-foreground">Custom</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, index) => (
                  <tr
                    key={row.feature}
                    className="border-b border-border/30 hover:bg-muted/30 transition-colors"
                  >
                    <td className="p-6 font-medium">{row.feature}</td>
                    <td className="text-center p-6">
                      {typeof row.basic === 'boolean' ? (
                        row.basic ? (
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )
                      ) : (
                        <span className="font-medium">{row.basic}</span>
                      )}
                    </td>
                    <td className="text-center p-6">
                      {typeof row.pro === 'boolean' ? (
                        row.pro ? (
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )
                      ) : (
                        <span className="font-medium">{row.pro}</span>
                      )}
                    </td>
                    <td className="text-center p-6">
                      {typeof row.enterprise === 'boolean' ? (
                        row.enterprise ? (
                          <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )
                      ) : (
                        <span className="font-medium">{row.enterprise}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-accent" />
            
            {/* Content */}
            <div className="relative z-10 text-center p-12 lg:p-20">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Ready to experience{' '}
                <span className="relative">
                  <span className="relative z-10">advanced link management?</span>
                  <div className="absolute -bottom-1 left-0 w-full h-2 bg-white/30 rounded-full" />
                </span>
              </h2>
              
              <p className="text-lg text-white/90 max-w-2xl mx-auto mb-10">
                Join thousands of businesses using our platform to power their links and drive results.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  size="xl" 
                  className="bg-white text-primary hover:bg-white/90 px-8 py-6 text-lg font-semibold rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300"
                >
                  <Link to="/auth?signup=true" className="flex items-center">
                    <Rocket className="w-6 h-6 mr-2" />
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-3" />
                  </Link>
                </Button>
                
                <Button 
                  size="xl" 
                  variant="outline" 
                  className="bg-transparent border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold rounded-xl"
                >
                  <Link to="/pricing" className="flex items-center">
                    Compare Plans
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
              </div>
              
              <p className="text-sm text-white/70 mt-8">
                No credit card required • 14-day free trial • Cancel anytime
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}