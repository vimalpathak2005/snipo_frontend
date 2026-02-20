import { motion } from 'framer-motion';
import { Building, Shield, Users, Globe, BarChart, Zap, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const features = [
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II compliant, SSO, audit logs, and advanced threat protection',
  },
  {
    icon: Users,
    title: 'Team Management',
    description: 'Role-based access control with unlimited team members and workspaces',
  },
  {
    icon: Globe,
    title: 'Global Infrastructure',
    description: 'Multi-region deployment with 99.99% uptime SLA and DDoS protection',
  },
  {
    icon: BarChart,
    title: 'Advanced Analytics',
    description: 'Custom reporting, data export, and dedicated analytics dashboard',
  },
  {
    icon: Building,
    title: 'Custom Domains',
    description: 'Unlimited branded domains with SSL certificate management',
  },
  {
    icon: Zap,
    title: 'Priority Support',
    description: '24/7 dedicated support with SLAs and account management',
  },
];

const enterprisePlans = [
  {
    name: 'Business Pro',
    description: 'For scaling businesses',
    features: [
      'Up to 50 team members',
      '5 custom domains',
      'Advanced security features',
      'SLA: 99.9% uptime',
      'Email support',
    ],
  },
  {
    name: 'Enterprise',
    description: 'For large organizations',
    features: [
      'Unlimited team members',
      'Unlimited custom domains',
      'Enterprise security suite',
      'SLA: 99.99% uptime',
      '24/7 phone support',
      'Dedicated account manager',
      'Custom integrations',
    ],
    highlighted: true,
  },
];

const testimonials = [
  {
    quote: "Snipzo's enterprise platform transformed our link management. The security features alone were worth the investment.",
    author: "Alex Johnson",
    role: "CTO, TechCorp",
  },
  {
    quote: "The team management features saved us countless hours. Our marketing team can now collaborate seamlessly.",
    author: "Sarah Miller",
    role: "Marketing Director, GrowthInc",
  },
];

export default function Enterprise() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Building className="w-4 h-4" />
              Enterprise Grade
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Enterprise{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Link Management
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed mb-10">
              Advanced security, team collaboration, and enterprise-grade infrastructure 
              for organizations that demand reliability and control.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8 py-6 text-lg">
                Schedule Demo
              </Button>
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
                View Pricing
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Built for{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Enterprise Needs
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to manage links at enterprise scale
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl">
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-6">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Enterprise Plans</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {enterprisePlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`p-8 rounded-3xl border-2 ${
                  plan.highlighted
                    ? 'border-primary bg-card shadow-2xl'
                    : 'border-border bg-card'
                }`}
              >
                {plan.highlighted && (
                  <div className="inline-flex px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground mb-6">{plan.description}</p>
                
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button
                  className={`w-full ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-primary to-accent'
                      : ''
                  }`}
                  variant={plan.highlighted ? 'default' : 'outline'}
                  size="lg"
                >
                  Contact Sales
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Trusted by Enterprise Teams</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="p-8 rounded-3xl bg-card border border-border/50"
              >
                <div className="text-4xl text-muted-foreground mb-4">"</div>
                <p className="text-lg italic mb-6">{testimonial.quote}</p>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-accent" />
            <div className="relative z-10 text-center p-12 lg:p-20">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Ready for Enterprise?
              </h2>
              <p className="text-lg text-white/90 max-w-2xl mx-auto mb-10">
                Schedule a demo with our enterprise team to see how Snipzo can scale with your organization.
              </p>
              <Button 
                size="xl" 
                className="bg-white text-primary hover:bg-white/90 px-8 py-6 text-lg font-semibold rounded-xl"
              >
                Request Enterprise Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}