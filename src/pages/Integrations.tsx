import { motion } from 'framer-motion';
import { Link2, GitBranch, Zap, Puzzle, Workflow, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const categories = [
  { id: 'all', label: 'All Integrations' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'productivity', label: 'Productivity' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'development', label: 'Development' },
];

const integrations = [
  {
    name: 'Slack',
    category: 'productivity',
    description: 'Get notifications for link clicks and analytics in Slack',
    icon: '🟣',
    status: 'available',
  },
  {
    name: 'Zapier',
    category: 'productivity',
    description: 'Connect Snipzo with 5000+ apps via Zapier',
    icon: '🟠',
    status: 'available',
  },
  {
    name: 'Google Analytics',
    category: 'analytics',
    description: 'Sync link analytics with Google Analytics',
    icon: '🔵',
    status: 'available',
  },
  {
    name: 'Shopify',
    category: 'marketing',
    description: 'Track e-commerce links and conversions',
    icon: '🟢',
    status: 'available',
  },
  {
    name: 'Notion',
    category: 'productivity',
    description: 'Create and manage links directly from Notion',
    icon: '⚫',
    status: 'coming-soon',
  },
  {
    name: 'Figma',
    category: 'development',
    description: 'Generate QR codes for design prototypes',
    icon: '🟤',
    status: 'coming-soon',
  },
  {
    name: 'HubSpot',
    category: 'marketing',
    description: 'Track leads and customer journeys',
    icon: '🟣',
    status: 'available',
  },
  {
    name: 'GitHub',
    category: 'development',
    description: 'Shorten and track documentation links',
    icon: '⚫',
    status: 'available',
  },
];

const popularIntegrations = integrations.filter(i => i.status === 'available').slice(0, 4);

export default function Integrations() {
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
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Puzzle className="w-4 h-4" />
              Connect Your Tools
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Integrations
            </h1>
            
            <p className="text-xl text-muted-foreground">
              Connect Snipzo with your favorite tools and automate your workflows.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Popular Integrations */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-6">Popular Integrations</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Start with our most popular integrations
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {popularIntegrations.map((integration, index) => (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-2xl">{integration.icon}</div>
                    <div>
                      <h3 className="font-bold">{integration.name}</h3>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-xs text-muted-foreground">Available</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6">{integration.description}</p>
                  <Button variant="outline" size="sm" className="w-full">
                    Connect
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Browse by Category</h2>
            
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant="outline"
                  className="rounded-xl"
                >
                  {category.label}
                </Button>
              ))}
            </div>

            {/* All Integrations Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((integration, index) => (
                <motion.div
                  key={integration.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{integration.icon}</div>
                        <div>
                          <h3 className="font-bold">{integration.name}</h3>
                          <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${
                            integration.status === 'available'
                              ? 'bg-green-500/10 text-green-600'
                              : 'bg-yellow-500/10 text-yellow-600'
                          }`}>
                            {integration.status === 'available' ? 'Available' : 'Coming Soon'}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-6">{integration.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{integration.category}</span>
                      {integration.status === 'available' ? (
                        <Button size="sm" variant="ghost">
                          Connect
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foreground">Coming soon</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Zapier Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 text-orange-600 text-sm font-medium mb-6">
                <Zap className="w-4 h-4" />
                Powered by Zapier
              </div>
              
              <h2 className="text-3xl font-bold mb-6">Connect with 5000+ Apps</h2>
              <p className="text-muted-foreground mb-8">
                Use Zapier to connect Snipzo with thousands of apps without writing any code.
              </p>
              
              <div className="space-y-4">
                {[
                  'Automatically create links from new content',
                  'Send notifications to Slack or Discord',
                  'Log clicks to Google Sheets',
                  'Create tasks in Asana or Trello',
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              
              <Button className="mt-8" size="lg">
                Explore Zapier Integration
              </Button>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 rounded-2xl blur" />
              <div className="relative p-8 rounded-2xl bg-card border border-border/50">
                <div className="text-center">
                  <div className="text-6xl mb-6">⚡</div>
                  <h3 className="text-xl font-bold mb-4">Zapier Integration</h3>
                  <p className="text-muted-foreground mb-6">
                    No-code automation with thousands of apps
                  </p>
                  <Button variant="outline" className="w-full">
                    View All Zaps
                  </Button>
                </div>
              </div>
            </div>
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
              <div className="inline-flex p-3 rounded-xl bg-white/10 mb-6">
                <Workflow className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Need a Custom Integration?
              </h2>
              <p className="text-lg text-white/90 max-w-2xl mx-auto mb-10">
                Contact us for custom integration solutions and API support.
              </p>
              <Button 
                size="xl" 
                className="bg-white text-primary hover:bg-white/90 px-8 py-6 text-lg font-semibold rounded-xl"
              >
                Contact Integration Team
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}