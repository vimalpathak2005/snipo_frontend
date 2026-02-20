import { motion } from 'framer-motion';
import { Scale, FileText, Shield, AlertCircle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const sections = [
  {
    title: 'Acceptance of Terms',
    content: `By accessing and using Snipzo's services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.`,
  },
  {
    title: 'Description of Service',
    content: `Snipzo provides URL shortening, link management, analytics, and related services. We reserve the right to modify or discontinue any part of our services at any time.`,
  },
  {
    title: 'User Accounts',
    content: `You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.`,
  },
  {
    title: 'Acceptable Use',
    content: `You agree not to use our services for any unlawful purpose or in any way that could damage, disable, overburden, or impair our services. Prohibited activities include but are not limited to:
- Spamming or sending unsolicited messages
- Distributing malware or viruses
- Engaging in phishing or fraudulent activities
- Violating intellectual property rights
- Bypassing security measures`,
  },
  {
    title: 'Intellectual Property',
    content: `All content and materials available on our services, including but not limited to text, graphics, logos, and software, are the property of Snipzo or our licensors and are protected by intellectual property laws.`,
  },
  {
    title: 'Limitation of Liability',
    content: `To the maximum extent permitted by law, Snipzo shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use our services.`,
  },
  {
    title: 'Termination',
    content: `We may terminate or suspend your access to our services immediately, without prior notice, for conduct that we believe violates these Terms of Service or is harmful to other users, us, or third parties.`,
  },
  {
    title: 'Changes to Terms',
    content: `We reserve the right to modify these Terms of Service at any time. We will notify users of any material changes by posting the new terms on our website. Your continued use of our services constitutes acceptance of the revised terms.`,
  },
];

export default function Terms() {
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
              <Scale className="w-8 h-8 text-primary" />
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Terms of{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Service
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground">
              Please read these terms carefully before using our services
            </p>
            
            <div className="mt-6 text-sm text-muted-foreground">
              Last Updated: {lastUpdated}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="p-8 rounded-3xl bg-yellow-500/10 border border-yellow-500/20">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-yellow-600 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-yellow-800 mb-3">Important Notice</h3>
                  <p className="text-yellow-700">
                    These Terms of Service constitute a legally binding agreement between you and Snipzo. 
                    By using our services, you acknowledge that you have read, understood, and agree to be 
                    bound by these terms.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                    {index + 1}. {section.title}
                  </h2>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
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
            <h2 className="text-3xl font-bold mb-6">Questions About Terms?</h2>
            <p className="text-muted-foreground mb-8">
              If you have questions about these Terms of Service, please contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:legal@snipzo.com"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                Contact Legal Team
              </a>
              <a
                href="/privacy"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-border font-medium hover:bg-muted transition-colors"
              >
                View Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}