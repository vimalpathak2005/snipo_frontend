import { motion } from 'framer-motion';
import { Code, Terminal, Cpu, GitBranch, Shield, Zap, BookOpen, Server } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const sdks = [
  { language: 'JavaScript', icon: 'JS', color: 'bg-yellow-500' },
  { language: 'Python', icon: 'PY', color: 'bg-blue-500' },
  { language: 'Go', icon: 'GO', color: 'bg-cyan-500' },
  { language: 'Ruby', icon: 'RB', color: 'bg-red-500' },
  { language: 'PHP', icon: 'PHP', color: 'bg-purple-500' },
  { language: 'Java', icon: 'JV', color: 'bg-orange-500' },
];

const apiFeatures = [
  {
    icon: Cpu,
    title: 'RESTful API',
    description: 'Full-featured REST API with predictable resource URLs',
  },
  {
    icon: GitBranch,
    title: 'Webhooks',
    description: 'Real-time notifications for link events and analytics',
  },
  {
    icon: Shield,
    title: 'Authentication',
    description: 'API keys, OAuth 2.0, and JWT token support',
  },
  {
    icon: Zap,
    title: 'Rate Limiting',
    description: 'Generous rate limits with clear headers and documentation',
  },
];

const codeExample = `// Create a new short link
const response = await fetch('https://api.snipzo.com/v1/links', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    url: 'https://example.com/very-long-url',
    custom_slug: 'my-custom-slug',
    expire_at: '2024-12-31T23:59:59Z'
  })
});

const data = await response.json();
console.log(data.short_url); // https://snip.zo/abc123`;

export default function Developers() {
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
              <Code className="w-4 h-4" />
              Developer First
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Developer{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Platform
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground">
              Powerful API, comprehensive documentation, and tools for developers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SDKs */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-6">Official SDKs</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get started quickly with our official SDKs for popular languages
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {sdks.map((sdk, index) => (
              <motion.div
                key={sdk.language}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${sdk.color} flex items-center justify-center text-white font-bold`}>
                      {sdk.icon}
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-lg">{sdk.language}</h3>
                      <div className="flex gap-2 mt-2">
                        <Button size="sm" variant="ghost" className="h-7 text-xs">
                          Docs
                        </Button>
                        <Button size="sm" variant="ghost" className="h-7 text-xs">
                          GitHub
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* API Features */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-6">API Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to build with Snipzo
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {apiFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border/50 text-center"
              >
                <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Example */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6">Get Started in Minutes</h2>
                <p className="text-muted-foreground mb-8">
                  Our API is designed to be intuitive and easy to use. Here's a quick example:
                </p>
                
                <div className="space-y-6">
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <h4 className="font-bold mb-2">1. Get Your API Key</h4>
                    <p className="text-sm text-muted-foreground">
                      Generate an API key from your dashboard settings
                    </p>
                  </div>
                  
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <h4 className="font-bold mb-2">2. Make Your First Request</h4>
                    <p className="text-sm text-muted-foreground">
                      Use the example code to create your first short link
                    </p>
                  </div>
                  
                  <Button className="w-full" size="lg">
                    <BookOpen className="w-4 h-4 mr-2" />
                    View Full Documentation
                  </Button>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur" />
                <div className="relative bg-gray-900 rounded-xl p-6 overflow-hidden">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <div className="text-sm text-gray-400 ml-4">JavaScript Example</div>
                  </div>
                  
                  <pre className="text-sm text-gray-300 overflow-x-auto">
                    <code>{codeExample}</code>
                  </pre>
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
                <Terminal className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Ready to Build?
              </h2>
              <p className="text-lg text-white/90 max-w-2xl mx-auto mb-10">
                Start integrating Snipzo into your applications today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="xl" 
                  className="bg-white text-primary hover:bg-white/90 px-8 py-6 text-lg font-semibold rounded-xl"
                >
                  Get API Key
                </Button>
                <Button 
                  size="xl" 
                  variant="outline" 
                  className="bg-transparent border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold rounded-xl"
                >
                  API Reference
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}