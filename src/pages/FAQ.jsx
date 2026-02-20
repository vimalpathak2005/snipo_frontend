import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, CreditCard, Lock, Zap, Globe } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';

const faqCategories = [
  { id: 'general', label: 'General', icon: HelpCircle },
  { id: 'pricing', label: 'Pricing & Plans', icon: CreditCard },
  { id: 'security', label: 'Security & Privacy', icon: Lock },
];

const faqs = {
  general: [
    {
      question: 'What is Snipzo?',
      answer: 'Snipzo is an advanced URL shortening and link management platform that provides detailed analytics, custom domains, QR code generation, and enterprise-grade security features for businesses of all sizes.'
    },
    {
      question: 'Is there a free plan?',
      answer: 'Yes! We offer a free plan that includes basic URL shortening, QR code generation, and limited analytics. You can upgrade to paid plans for advanced features and higher usage limits.'
    },
    {
      question: 'How do I get started?',
      answer: 'Simply sign up for a free account on our homepage. No credit card required. You can start creating shortened links immediately after registration.'
    },
  ],
  pricing: [
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans. All payments are processed securely through Stripe.'
    },
    {
      question: 'Can I change my plan later?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. When upgrading, you\'ll be charged a prorated amount. When downgrading, changes take effect at the next billing cycle.'
    },
    {
      question: 'Do you offer refunds?',
      answer: 'We offer a 30-day money-back guarantee on all annual plans. Monthly plans can be canceled at any time, but refunds are not typically provided for partial months.'
    },
  ],
  security: [
    {
      question: 'Is my data secure?',
      answer: 'Yes, we use industry-standard encryption (TLS 1.3) for all data transmission and AES-256 encryption for data at rest. We are SOC 2 Type II compliant and GDPR compliant.'
    },
    {
      question: 'Where is my data stored?',
      answer: 'We use AWS data centers located in the United States and European Union. You can choose your preferred region during signup. All data is replicated across multiple availability zones for redundancy.'
    },
    {
      question: 'Do you track personal information?',
      answer: 'We only collect necessary information to provide our service. We anonymize analytics data and never sell your personal information to third parties. Read our Privacy Policy for complete details.'
    },
  ],
};

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState('general');
  const [openQuestion, setOpenQuestion] = useState(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Frequently Asked{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Questions
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10">
              Find answers to common questions about Snipzo
            </p>
            
          </motion.div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {faqCategories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                    activeCategory === category.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {faqs[activeCategory]?.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border border-border rounded-2xl overflow-hidden"
                >
                  <button
                    className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                    onClick={() => setOpenQuestion(openQuestion === index ? null : index)}
                  >
                    <span className="font-semibold text-lg pr-8">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground transition-transform ${
                        openQuestion === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  <AnimatePresence>
                    {openQuestion === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-6 pb-5 pt-2">
                          <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-6">
              <HelpCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-6">Still have questions?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8" asChild>
                <a href="mailto:support@snipzo.com">Contact Support</a>
              </Button>
              <Button size="lg" variant="outline" className="px-8" asChild>
                <a href="/contact">Visit Help Center</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}