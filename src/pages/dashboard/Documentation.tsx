// src/pages/dashboard/Documentation.jsx - SIMPLIFIED VERSION
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen,
  Code,
  Terminal,
  Zap,
  Shield,
  BarChart3,
  Link2,
  QrCode,
  Settings,
  Globe,
  Download,
  FileText,
  ChevronRight,
  Sparkles,
  Key,
  Cpu,
  Users,
  Clock,
  Smartphone,
  Monitor,
  Globe2,
  AlertCircle,
  Server,
  Database,
  Lock,
  CpuIcon,
  ZapIcon,
  MessageSquare,
  HelpCircle,
  Rocket,
  TrendingUp,
  Palette
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Documentation() {
  const features = [
    {
      title: 'URL Shortening',
      icon: Link2,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      points: [
        'Create short links instantly',
        'Custom aliases for branded links',
        'Track clicks in real-time',
        'Password protection available'
      ]
    },
    {
      title: 'Advanced Analytics',
      icon: BarChart3,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      points: [
        'Real-time click tracking',
        'Geographic location data',
        'Device and browser analytics',
        'Daily, weekly, monthly reports'
      ]
    },
    {
      title: 'QR Code Generation',
      icon: QrCode,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
      points: [
        'Customizable colors and sizes',
        'Download in PNG format',
        'Direct download from dashboard',
        'High-resolution QR codes'
      ]
    },
    {
      title: 'Security & Privacy',
      icon: Shield,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
      points: [
        'Secure HTTPS links',
        'Password-protected links',
        'Privacy-focused analytics',
        'Safe browsing protection'
      ]
    }
  ];

  const gettingStartedSteps = [
    {
      step: '01',
      title: 'Create Account',
      description: 'Register for free or log into your account',
      icon: Users,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      step: '02',
      title: 'Shorten URL',
      description: 'Paste your long URL and click shorten',
      icon: Link2,
      color: 'from-green-500 to-emerald-500'
    },
    {
      step: '03',
      title: 'Customize',
      description: 'Set custom alias, password, or expiration',
      icon: Settings,
      color: 'from-purple-500 to-pink-500'
    },
    {
      step: '04',
      title: 'Share & Track',
      description: 'Share your link and monitor analytics',
      icon: TrendingUp,
      color: 'from-orange-500 to-red-500'
    }
  ];

  const faqs = [
    {
      question: 'Is SnipLink free to use?',
      answer: 'Yes, SnipLink is completely free with all features available. No hidden costs or premium tiers.',
      icon: ZapIcon
    },
    {
      question: 'How do I create a short URL?',
      answer: 'Go to "Create Link" page, paste your long URL, customize if needed, and click "Shorten URL".',
      icon: HelpCircle
    },
    {
      question: 'Can I track clicks on my links?',
      answer: 'Yes! All links have built-in analytics. Click on any link in your dashboard to view detailed statistics.',
      icon: BarChart3
    },
    {
      question: 'How do I download QR codes?',
      answer: 'In the QR Codes section, click the download icon on any QR card to save it as PNG.',
      icon: Download
    },
    {
      question: 'Are my links permanent?',
      answer: 'Yes, all shortened URLs are permanent by default unless you set an expiration date.',
      icon: Clock
    },
    {
      question: 'Can I customize QR codes?',
      answer: 'Yes, click "Customize" on any QR card to change colors, size, and error correction level.',
      icon: Palette
    },
    {
      question: 'Is there a limit to how many links I can create?',
      answer: 'No, you can create unlimited short URLs with your account.',
      icon: Rocket
    },
    {
      question: 'How do I contact support?',
      answer: 'Use the help button in the dashboard or email us at support@sniplink.com',
      icon: MessageSquare
    }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-accent/5 p-6 lg:p-8 border border-border/50 backdrop-blur-sm"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-xl bg-gradient-to-r from-primary to-accent">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">
                SnipLink{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Documentation
                </span>
              </h1>
              <p className="text-muted-foreground mt-2 text-lg">
                Learn how to use SnipLink effectively with our simple guide
              </p>
            </div>
          </div>
          
          {/* Stats Cards */}
          <div className="flex flex-wrap gap-4 mt-6">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/50 border border-border/50">
              <Zap className="w-3 h-3 text-yellow-500" />
              <span className="text-sm">Simple & Easy to Use</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/50 border border-border/50">
              <Shield className="w-3 h-3 text-green-500" />
              <span className="text-sm">100% Free Forever</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/50 border border-border/50">
              <Rocket className="w-3 h-3 text-purple-500" />
              <span className="text-sm">No Limits or Restrictions</span>
            </div>
          </div>
        </div>
        
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/20 to-transparent rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent/20 to-transparent rounded-full translate-y-1/2 -translate-x-1/2" />
      </motion.div>

      {/* Main Tabs */}
      <Tabs defaultValue="getting-started" className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-3 bg-card/50 backdrop-blur-sm border-border/50">
            <TabsTrigger value="getting-started" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent">
              <Zap className="w-4 h-4 mr-2" />
              Quick Start
            </TabsTrigger>
            <TabsTrigger value="features" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500">
              <Sparkles className="w-4 h-4 mr-2" />
              Features
            </TabsTrigger>
            <TabsTrigger value="faq" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500">
              <HelpCircle className="w-4 h-4 mr-2" />
              FAQ
            </TabsTrigger>
          </TabsList>
        </motion.div>

        {/* Getting Started Tab */}
        <TabsContent value="getting-started" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-yellow-500/20 to-yellow-500/10">
                    <Zap className="w-5 h-5 text-yellow-500" />
                  </div>
                  <CardTitle>Get Started in 4 Simple Steps</CardTitle>
                </div>
                <CardDescription>
                  Follow these steps to start shortening URLs and tracking analytics
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Steps */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {gettingStartedSteps.map((item, index) => (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="relative group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl blur-xl" style={{ background: `linear-gradient(135deg, ${item.color.split(' ')[1]}, ${item.color.split(' ')[3]})` }} />
                      <div className="relative p-6 rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-4">
                          <div className={`p-2 rounded-lg bg-gradient-to-br ${item.color}`}>
                            <item.icon className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-2xl font-bold text-muted-foreground">{item.step}</span>
                        </div>
                        <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <Separator />

            

                <Separator />

                {/* Quick Tips */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Pro Tips</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      'Use custom aliases to create memorable links',
                      'Download QR codes for print materials and offline sharing',
                      'Check analytics daily to track your link performance',
                      'Use the dashboard search to quickly find specific links'
                    ].map((tip, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-border/50">
                        <ChevronRight className="w-4 h-4 text-primary mt-0.5" />
                        <span className="text-sm">{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Features Tab */}
        <TabsContent value="features" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-green-500/20 to-green-500/10">
                    <Sparkles className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <CardTitle>All Features Included</CardTitle>
                    <CardDescription>
                      Everything you need for effective link management
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 sm:grid-cols-2">
                  {features.map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent" />
                        <CardHeader className="pb-3">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${feature.bgColor}`}>
                              <feature.icon className={`w-5 h-5 bg-gradient-to-br ${feature.color} bg-clip-text text-transparent`} />
                            </div>
                            <CardTitle className="text-lg">{feature.title}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {feature.points.map((point, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-br mt-1.5" style={{ 
                                  background: `linear-gradient(135deg, ${feature.color.split(' ')[1]}, ${feature.color.split(' ')[3]})` 
                                }} />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* FAQ Tab */}
        <TabsContent value="faq" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/10">
                    <HelpCircle className="w-5 h-5 text-purple-500" />
                  </div>
                  <div>
                    <CardTitle>Frequently Asked Questions</CardTitle>
                    <CardDescription>
                      Get answers to common questions about SnipLink
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  {faqs.map((faq, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                    >
                      <div className="p-4 rounded-lg border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors">
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10">
                            <faq.icon className="w-4 h-4 text-primary" />
                          </div>
                          <div className="flex-1 space-y-2">
                            <div className="font-semibold">{faq.question}</div>
                            <p className="text-sm text-muted-foreground">{faq.answer}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <Separator />

              
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}