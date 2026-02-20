import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Users } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const sections = [
  {
    title: 'Information We Collect',
    content: `We collect information you provide directly to us, such as when you create an account, use our services, or contact us for support.

This may include:
- Contact information (name, email address)
- Account credentials
- Payment information
- Content you submit through our services`,
  },
  {
    title: 'How We Use Your Information',
    content: `We use the information we collect to:
- Provide, maintain, and improve our services
- Process transactions and send related information
- Send technical notices, updates, and security alerts
- Respond to your comments and questions
- Monitor and analyze trends and usage
- Personalize your experience`,
  },
  {
    title: 'Information Sharing',
    content: `We do not sell your personal information. We may share information:
- With vendors and service providers who need access to perform work on our behalf
- To comply with laws or respond to legal requests
- To protect the rights and property of Snipzo and our users
- With your consent or at your direction`,
  },
  {
    title: 'Data Security',
    content: `We implement appropriate technical and organizational security measures designed to protect your personal information. However, no security system is impenetrable, and we cannot guarantee the security of our systems 100%.`,
  },
  {
    title: 'Your Rights',
    content: `Depending on your location, you may have certain rights regarding your personal information, such as:
- Access to your personal information
- Correction of inaccurate information
- Deletion of your information
- Objection to processing
- Data portability`,
  },
  {
    title: 'Changes to This Policy',
    content: `We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date.`,
  },
];

export default function Privacy() {
  const lastUpdated = 'December 1, 2023';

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
            <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-6">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Privacy{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Policy
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              How we collect, use, and protect your information
            </p>
            <div className="mt-6 text-sm text-muted-foreground">
              Last Updated: {lastUpdated}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Privacy Principles */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              {
                icon: Lock,
                title: 'Transparency',
                description: 'Clear communication about data practices',
              },
              {
                icon: Shield,
                title: 'Security',
                description: 'Enterprise-grade protection',
              },
              {
                icon: Eye,
                title: 'Control',
                description: 'You own your data',
              },
              {
                icon: Users,
                title: 'Respect',
                description: 'Privacy by design',
              },
            ].map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border/50 text-center"
              >
                <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
                  <principle.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{principle.title}</h3>
                <p className="text-sm text-muted-foreground">{principle.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Policy Content */}
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              {sections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="mb-12"
                >
                  <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                  <div className="text-muted-foreground whitespace-pre-line leading-relaxed">
                    {section.content}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Questions About Privacy?</h2>
            <p className="text-muted-foreground mb-8">
              If you have questions about our privacy practices or your personal information, 
              please contact our privacy team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:privacy@snipzo.com"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                Contact Privacy Team
              </a>
              <a
                href="/terms"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-border font-medium hover:bg-muted transition-colors"
              >
                View Terms of Service
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}