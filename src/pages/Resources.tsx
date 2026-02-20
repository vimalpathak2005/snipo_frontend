import { motion } from 'framer-motion';
import { BookOpen, FileText, Video, Download, FileCode, Presentation, GraduationCap, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const resourceTypes = [
  {
    icon: BookOpen,
    title: 'Guides',
    description: 'Comprehensive guides on link management best practices',
    count: '12 guides',
  },
  {
    icon: FileText,
    title: 'Case Studies',
    description: 'Real-world examples of businesses using Snipzo',
    count: '8 studies',
  },
  {
    icon: Video,
    title: 'Video Tutorials',
    description: 'Step-by-step video tutorials for all features',
    count: '24 videos',
  },
  {
    icon: Download,
    title: 'Templates',
    description: 'Ready-to-use templates for common workflows',
    count: '15 templates',
  },
  {
    icon: FileCode,
    title: 'API Docs',
    description: 'Complete API documentation and examples',
    count: 'Full API',
  },
  {
    icon: Presentation,
    title: 'Webinars',
    description: 'Live and recorded webinars on advanced topics',
    count: 'Monthly',
  },
];

const featuredResources = [
  {
    title: 'The Ultimate Guide to Link Management',
    type: 'Guide',
    description: 'Everything you need to know about managing links at scale',
    download: 'PDF, 24 pages',
  },
  {
    title: 'QR Code Marketing Best Practices',
    type: 'Guide',
    description: 'How to effectively use QR codes in your marketing campaigns',
    download: 'PDF, 18 pages',
  },
  {
    title: 'Enterprise Link Security Whitepaper',
    type: 'Whitepaper',
    description: 'Security considerations for enterprise link management',
    download: 'PDF, 32 pages',
  },
];

export default function Resources() {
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
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Resources &{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Guides
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground">
              Everything you need to master link management and analytics.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Resource Types */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {resourceTypes.map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl">
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-6">
                    <resource.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{resource.title}</h3>
                  <p className="text-muted-foreground mb-4">{resource.description}</p>
                  <div className="text-sm font-medium text-primary">{resource.count}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Featured Resources</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Download our most popular guides and whitepapers
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {featuredResources.map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl">
                  <div className="inline-flex px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                    {resource.type}
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4">{resource.title}</h3>
                  <p className="text-muted-foreground mb-6">{resource.description}</p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Format:</span>
                      <span className="font-medium">{resource.download}</span>
                    </div>
                    
                    <Button className="w-full" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Download Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
                <GraduationCap className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Learning Paths</h2>
              <p className="text-muted-foreground">
                Structured learning resources for different roles
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: 'For Marketers',
                  description: 'Learn how to use links effectively in campaigns',
                  steps: ['Link Strategy', 'Analytics', 'Campaign Tracking', 'Optimization'],
                },
                {
                  title: 'For Developers',
                  description: 'Integrate Snipzo into your applications',
                  steps: ['API Basics', 'Webhooks', 'SDKs', 'Advanced Integration'],
                },
              ].map((path, index) => (
                <div key={path.title} className="p-8 rounded-3xl bg-card border border-border/50">
                  <h3 className="text-xl font-bold mb-3">{path.title}</h3>
                  <p className="text-muted-foreground mb-6">{path.description}</p>
                  
                  <div className="space-y-3">
                    {path.steps.map((step, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-xs font-bold">{idx + 1}</span>
                        </div>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold mb-6">Join Our Community</h2>
            <p className="text-xl text-muted-foreground mb-10">
              Connect with other Snipzo users, share tips, and get help from the community.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8">
                Join Community Forum
              </Button>
              <Button size="lg" variant="outline" className="px-8">
                View Events
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}