import { motion } from 'framer-motion';
import { Calendar, User, Tag, ArrowRight, Search, Clock, Eye, Share2, Bookmark, TrendingUp, MessageCircle, ChevronRight, Filter, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useState } from 'react';

const blogPosts = [
  {
    id: 1,
    title: '10 Ways to Improve Your Link Strategy in 2024',
    excerpt: 'Discover actionable strategies to optimize your links for better engagement and tracking.',
    author: 'Sarah Chen',
    authorRole: 'Head of Marketing',
    authorAvatar: 'SC',
    date: 'Dec 15, 2023',
    readTime: '5 min read',
    category: 'Marketing',
    tags: ['Strategy', 'Optimization', 'Growth'],
    views: 1248,
    comments: 42,
    featured: true,
    gradient: 'from-blue-500 to-cyan-500',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Advanced Analytics: What Your Links Are Telling You',
    excerpt: 'Learn how to interpret link analytics to make data-driven marketing decisions and boost ROI.',
    author: 'Marcus Lee',
    authorRole: 'Data Analyst',
    authorAvatar: 'ML',
    date: 'Dec 10, 2023',
    readTime: '7 min read',
    category: 'Analytics',
    tags: ['Data', 'Insights', 'Metrics'],
    views: 892,
    comments: 28,
    featured: true,
    gradient: 'from-purple-500 to-pink-500',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'QR Codes in Modern Marketing Campaigns',
    excerpt: 'How to effectively use QR codes to bridge offline and online marketing efforts seamlessly.',
    author: 'Elena Rossi',
    authorRole: 'Tech Evangelist',
    authorAvatar: 'ER',
    date: 'Dec 5, 2023',
    readTime: '4 min read',
    category: 'Technology',
    tags: ['QR Codes', 'Innovation', 'Digital'],
    views: 1567,
    comments: 31,
    gradient: 'from-green-500 to-emerald-500',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Enterprise Link Management Best Practices',
    excerpt: 'Scaling your link management strategy for large organizations and distributed teams.',
    author: 'Alex Johnson',
    authorRole: 'Enterprise Solutions',
    authorAvatar: 'AJ',
    date: 'Nov 28, 2023',
    readTime: '8 min read',
    category: 'Enterprise',
    tags: ['Scale', 'Teams', 'Management'],
    views: 723,
    comments: 19,
    gradient: 'from-orange-500 to-red-500',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'Security Considerations for URL Shorteners',
    excerpt: 'Protecting your links and data with enterprise-grade security measures and encryption.',
    author: 'David Kim',
    authorRole: 'Security Lead',
    authorAvatar: 'DK',
    date: 'Nov 20, 2023',
    readTime: '6 min read',
    category: 'Security',
    tags: ['Security', 'Privacy', 'Encryption'],
    views: 945,
    comments: 23,
    gradient: 'from-yellow-500 to-amber-500',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'Integrating Snipzo with Your Marketing Stack',
    excerpt: 'How to connect Snipzo with your favorite marketing tools for seamless workflows.',
    author: 'Michelle Wang',
    authorRole: 'Product Manager',
    authorAvatar: 'MW',
    date: 'Nov 15, 2023',
    readTime: '5 min read',
    category: 'Integration',
    tags: ['Integration', 'Automation', 'Tools'],
    views: 1032,
    comments: 35,
    gradient: 'from-indigo-500 to-blue-500',
    image: 'https://images.unsplash.com/photo-1553272725-086100aecf5e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    title: 'The Psychology of Click-Worthy Links',
    excerpt: 'Understanding user behavior to create links that people actually want to click.',
    author: 'Dr. Robert Chen',
    authorRole: 'Behavioral Psychologist',
    authorAvatar: 'RC',
    date: 'Nov 10, 2023',
    readTime: '6 min read',
    category: 'Psychology',
    tags: ['Behavior', 'UX', 'Psychology'],
    views: 1124,
    comments: 47,
    gradient: 'from-pink-500 to-rose-500',
    image: 'https://images.unsplash.com/photo-1551836026-d5c2c5af78e4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    title: 'Mobile-First Link Optimization Strategies',
    excerpt: 'Optimizing your links for mobile users who make up 60% of all web traffic.',
    author: 'Jessica Park',
    authorRole: 'Mobile Specialist',
    authorAvatar: 'JP',
    date: 'Nov 5, 2023',
    readTime: '4 min read',
    category: 'Mobile',
    tags: ['Mobile', 'Optimization', 'Performance'],
    views: 876,
    comments: 22,
    gradient: 'from-teal-500 to-cyan-500',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 9,
    title: 'A/B Testing Your Links for Maximum Conversion',
    excerpt: 'Scientific approaches to testing and optimizing your links for better conversion rates.',
    author: 'Michael Torres',
    authorRole: 'Growth Engineer',
    authorAvatar: 'MT',
    date: 'Oct 28, 2023',
    readTime: '7 min read',
    category: 'Testing',
    tags: ['Testing', 'Optimization', 'Conversion'],
    views: 1345,
    comments: 39,
    gradient: 'from-violet-500 to-purple-500',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  },
];

const categories = ['All', 'Marketing', 'Analytics', 'Technology', 'Enterprise', 'Security', 'Integration', 'Psychology', 'Mobile', 'Testing'];
const featuredPosts = blogPosts.filter(post => post.featured);

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarkedPosts, setBookmarkedPosts] = useState<number[]>([]);

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const toggleBookmark = (postId: number) => {
    setBookmarkedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/5">
      <Navbar />
      
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            animate={{ 
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -top-40 -right-40 w-[400px] h-[400px] bg-gradient-to-r from-primary/20 via-purple-500/10 to-transparent rounded-full blur-3xl"
          />
          <motion.div
            animate={{ 
              x: [0, -100, 0],
              y: [0, 50, 0],
            }}
            transition={{ 
              duration: 25,
              repeat: Infinity,
              ease: "linear",
              delay: 5
            }}
            className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-gradient-to-r from-accent/20 via-pink-500/10 to-transparent rounded-full blur-3xl"
          />
          
          <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(0deg,white,transparent)]" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 backdrop-blur-sm mb-8"
            >
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Latest Insights & Updates
              </span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Snipzo{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                  Knowledge Base
                </span>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.3, duration: 1 }}
                  className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full"
                />
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Expert insights, actionable tips, and industry updates on link management, analytics, and digital marketing success.
            </p>
          </motion.div>

          {/* Search & Filter */}
          <div className="max-w-3xl mx-auto mb-12">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000" />
              <div className="relative">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search articles, topics, or authors..."
                    className="pl-12 py-6 text-lg rounded-2xl border-border/50 bg-card/50 backdrop-blur-sm w-full"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <Filter className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Categories */}
          <motion.div 
            className="flex flex-wrap justify-center gap-3 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/25'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80 border border-border'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Featured Stories
              </h2>
              <Button variant="ghost" className="text-sm">
                View All Featured
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {featuredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group relative"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-br rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-500" 
                       style={{ background: `linear-gradient(135deg, ${post.gradient})` }} />
                  
                  <div className="relative rounded-3xl overflow-hidden bg-card border border-border/50 shadow-xl group-hover:shadow-2xl transition-all duration-300">
                    <div className="grid lg:grid-cols-2">
                      <div className="p-8 lg:p-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
                          <Tag className="w-3 h-3" />
                          {post.category}
                        </div>
                        
                        <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                          {post.title}
                        </h3>
                        
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {post.excerpt}
                        </p>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            {post.author}
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {post.date}
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {post.readTime}
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <Button className="group/btn">
                            Read Full Story
                            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                          
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => toggleBookmark(post.id)}
                              className="p-2 rounded-lg hover:bg-muted transition-colors"
                            >
                              <Bookmark className={`w-4 h-4 ${bookmarkedPosts.includes(post.id) ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
                            </button>
                            <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                              <Share2 className="w-4 h-4 text-muted-foreground" />
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      <div 
                        className="h-64 lg:h-auto bg-cover bg-center relative"
                        style={{ backgroundImage: `url(${post.image})` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white/90">
                          <div className="flex items-center gap-2 text-sm">
                            <Eye className="w-4 h-4" />
                            {post.views.toLocaleString()} views
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <MessageCircle className="w-4 h-4" />
                            {post.comments} comments
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-20 bg-gradient-to-b from-transparent to-muted/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold">Latest Articles</h2>
            <div className="text-sm text-muted-foreground">
              Showing {filteredPosts.length} of {blogPosts.length} articles
            </div>
          </div>
          
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">No articles found matching your criteria.</div>
              <Button variant="outline" onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}>
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(index * 0.05, 0.3) }}
                  whileHover={{ y: -8 }}
                  className="group relative"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-br rounded-3xl blur opacity-0 group-hover:opacity-20 transition duration-500" 
                       style={{ background: `linear-gradient(135deg, ${post.gradient})` }} />
                  
                  <div className="relative h-full p-6 rounded-3xl bg-gradient-to-br from-card/80 to-card/40 border border-border/50 backdrop-blur-sm group-hover:border-primary/30 transition-all duration-300 group-hover:shadow-xl overflow-hidden">
                    {/* Image */}
                    <div className="relative h-48 rounded-2xl overflow-hidden mb-6">
                      <div 
                        className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                        style={{ backgroundImage: `url(${post.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 text-xs font-medium">
                          <Tag className="w-3 h-3" />
                          {post.category}
                        </span>
                      </div>
                      <button 
                        onClick={() => toggleBookmark(post.id)}
                        className="absolute top-4 right-4 p-2 rounded-full bg-white/90 hover:bg-white transition-colors"
                      >
                        <Bookmark className={`w-4 h-4 ${bookmarkedPosts.includes(post.id) ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
                      </button>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-muted text-xs text-muted-foreground">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      
                      <p className="text-sm text-muted-foreground mb-6 line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between mt-auto pt-6 border-t border-border/50">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold bg-gradient-to-br ${post.gradient} text-white`}>
                            {post.authorAvatar}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{post.author}</p>
                            <p className="text-xs text-muted-foreground">{post.authorRole}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {post.readTime}
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {post.views.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Hover Actions */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-card via-card to-transparent opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <Button className="w-full">
                        Read Article
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-accent" />
            
            {/* Animated Orbs */}
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"
            />
            
            <div className="relative z-10 text-center p-12 lg:p-20">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Never Miss an{' '}
                <span className="relative">
                  <span className="relative z-10">Update</span>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 1 }}
                    className="absolute -bottom-1 left-0 w-full h-2 bg-white/30 rounded-full"
                  />
                </span>
              </h2>
              
              <p className="text-lg text-white/90 max-w-2xl mx-auto mb-10">
                Subscribe to our newsletter for the latest insights, tips, and updates delivered straight to your inbox.
              </p>
              
              <div className="max-w-md mx-auto">
                <div className="flex gap-3">
                  <Input
                    placeholder="Enter your email"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60 py-6 rounded-xl"
                  />
                  <Button 
                    size="lg" 
                    className="bg-white text-primary hover:bg-white/90 px-8 py-6 rounded-xl font-semibold"
                  >
                    Subscribe
                  </Button>
                </div>
                <p className="text-sm text-white/60 mt-4">
                  No spam, ever. Unsubscribe anytime.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}