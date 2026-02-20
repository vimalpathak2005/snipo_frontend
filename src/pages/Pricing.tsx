import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Zap, Users, Building, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const plans = {
  monthly: [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for getting started',
      features: [
        { text: '1,000 links/month', included: true },
        { text: 'Basic analytics', included: true },
        { text: 'QR code generation', included: true },
        { text: 'Custom domains', included: false },
        { text: 'Team collaboration', included: false },
        { text: 'API access', included: false },
        { text: 'Priority support', included: false },
      ],
      cta: 'Get Started Free',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$29',
      description: 'For growing businesses',
      features: [
        { text: '10,000 links/month', included: true },
        { text: 'Advanced analytics', included: true },
        { text: 'Custom QR codes', included: true },
        { text: '5 custom domains', included: true },
        { text: '3 team members', included: true },
        { text: 'API access', included: true },
        { text: 'Email support', included: true },
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Business',
      price: '$99',
      description: 'For scaling teams',
      features: [
        { text: '50,000 links/month', included: true },
        { text: 'Enterprise analytics', included: true },
        { text: 'Dynamic QR codes', included: true },
        { text: 'Unlimited domains', included: true },
        { text: '10 team members', included: true },
        { text: 'Advanced API', included: true },
        { text: '24/7 support', included: true },
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ],
  annual: [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for getting started',
      features: [
        { text: '1,000 links/month', included: true },
        { text: 'Basic analytics', included: true },
        { text: 'QR code generation', included: true },
        { text: 'Custom domains', included: false },
        { text: 'Team collaboration', included: false },
        { text: 'API access', included: false },
        { text: 'Priority support', included: false },
      ],
      cta: 'Get Started Free',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$290',
      description: 'For growing businesses',
      features: [
        { text: '10,000 links/month', included: true },
        { text: 'Advanced analytics', included: true },
        { text: 'Custom QR codes', included: true },
        { text: '5 custom domains', included: true },
        { text: '3 team members', included: true },
        { text: 'API access', included: true },
        { text: 'Email support', included: true },
      ],
      cta: 'Start Free Trial',
      popular: true,
      badge: '2 months free',
    },
    {
      name: 'Business',
      price: '$950',
      description: 'For scaling teams',
      features: [
        { text: '50,000 links/month', included: true },
        { text: 'Enterprise analytics', included: true },
        { text: 'Dynamic QR codes', included: true },
        { text: 'Unlimited domains', included: true },
        { text: '10 team members', included: true },
        { text: 'Advanced API', included: true },
        { text: '24/7 support', included: true },
      ],
      cta: 'Contact Sales',
      popular: false,
      badge: '2 months free',
    },
  ],
};

const faqs = [
  {
    question: 'Can I change plans later?',
    answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes are prorated.',
  },
  {
    question: 'Is there a free trial?',
    answer: 'All paid plans come with a 14-day free trial. No credit card required to start.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, PayPal, and bank transfers for annual plans.',
  },
  {
    question: 'Do you offer discounts for non-profits?',
    answer: 'Yes, we offer special pricing for non-profit organizations. Contact our sales team.',
  },
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Simple,{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Transparent Pricing
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10">
              Choose the perfect plan for your needs. Scale up as you grow.
            </p>
            
            {/* Billing Toggle */}
            <div className="inline-flex items-center bg-muted rounded-xl p-1 mb-12">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-background shadow'
                    : 'text-muted-foreground'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('annual')}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  billingCycle === 'annual'
                    ? 'bg-background shadow'
                    : 'text-muted-foreground'
                }`}
              >
                Annual <span className="text-green-600 text-sm ml-1">(Save 20%)</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-12 pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans[billingCycle].map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-primary to-accent text-white px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <div className={`h-full p-8 rounded-3xl border-2 ${
                  plan.popular
                    ? 'border-primary bg-card shadow-2xl'
                    : 'border-border bg-card'
                }`}>
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-2xl font-bold">{plan.name}</h3>
                      {plan.name === 'Free' && (
                        <Zap className="w-5 h-5 text-yellow-500" />
                      )}
                      {plan.name === 'Pro' && (
                        <Users className="w-5 h-5 text-blue-500" />
                      )}
                      {plan.name === 'Business' && (
                        <Building className="w-5 h-5 text-purple-500" />
                      )}
                    </div>
                    <p className="text-muted-foreground mb-4">{plan.description}</p>
                    
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      {plan.price !== '$0' && (
                        <span className="text-muted-foreground">
                          /{billingCycle === 'monthly' ? 'month' : 'year'}
                        </span>
                      )}
                    </div>
                    
                    {plan.badge && (
                      <div className="mt-2">
                        <span className="text-sm text-green-600 font-medium">
                          {plan.badge}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-500" />
                        ) : (
                          <X className="w-5 h-5 text-muted-foreground" />
                        )}
                        <span className={feature.included ? '' : 'text-muted-foreground'}>
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? 'bg-gradient-to-r from-primary to-accent'
                        : ''
                    }`}
                    variant={plan.popular ? 'default' : 'outline'}
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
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
                Need a custom plan?
              </h2>
              <p className="text-lg text-white/90 max-w-2xl mx-auto mb-10">
                Contact our sales team for custom pricing, volume discounts, and enterprise features.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="xl" 
                  className="bg-white text-primary hover:bg-white/90 px-8 py-6 text-lg font-semibold rounded-xl"
                >
                  Contact Sales
                </Button>
                <Button 
                  size="xl" 
                  variant="outline" 
                  className="bg-transparent border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold rounded-xl"
                >
                  Schedule Demo
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-muted-foreground">Common questions about our pricing</p>
            </div>
            
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="p-6 rounded-2xl bg-card border border-border">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <HelpCircle className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-2">{faq.question}</h3>
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-4">
                Still have questions?
              </p>
              <Button variant="outline" asChild>
                <a href="/contact">Contact Support</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}