import { motion } from 'framer-motion';
import { Users, Target, Globe, Shield, Rocket, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const values = [
  {
    icon: Target,
    title: 'Mission',
    description: 'To simplify link management while providing powerful analytics that drive better business decisions.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'We believe great things happen when teams work together with the right tools.',
  },
  {
    icon: Globe,
    title: 'Global Impact',
    description: 'Serving businesses in over 200 countries with reliable, fast link management.',
  },
  {
    icon: Shield,
    title: 'Trust',
    description: 'Enterprise-grade security and privacy are at the core of everything we build.',
  },
];

const team = [
  {
    name: 'Alex Johnson',
    role: 'CEO & Founder',
    bio: 'Former product lead at Google, passionate about developer tools.',
  },
  {
    name: 'Sarah Chen',
    role: 'CTO',
    bio: 'Ex-AWS engineer specializing in distributed systems.',
  },
  {
    name: 'Marcus Lee',
    role: 'Head of Product',
    bio: 'Product management veteran from Stripe and Dropbox.',
  },
  {
    name: 'Elena Rossi',
    role: 'Lead Designer',
    bio: 'Previously at Figma, focused on creating intuitive user experiences.',
  },
];

export default function About() {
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
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Redefining{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Link Management
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-10">
              Snipzo was born from a simple idea: links should do more. 
              What started as a side project is now powering millions of links for businesses worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2020, Snipzo began as a solution to a common problem: 
                  managing and tracking links was too complicated and expensive for small businesses.
                </p>
                <p>
                  Today, we serve over 50,000 businesses ranging from startups to Fortune 500 companies, 
                  helping them understand their audience and optimize their marketing efforts.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl">
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-6">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The passionate people behind Snipzo
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                  <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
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
              <div className="inline-flex p-3 rounded-xl bg-white/10 mb-6">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Join thousands of forward-thinking businesses
              </h2>
              <p className="text-lg text-white/90 max-w-2xl mx-auto mb-10">
                Start your journey with Snipzo today
              </p>
              <Button 
                size="xl" 
                className="bg-white text-primary hover:bg-white/90 px-8 py-6 text-lg font-semibold rounded-xl"
                asChild
              >
                <a href="/auth?signup=true">Get Started Free</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}