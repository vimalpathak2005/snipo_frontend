import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, Search, Filter, Grid, List, 
  Star, Users, Clock, Check, Sparkles, 
  Zap, TrendingUp, Palette, Code, Image
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { pagesAPI } from '@/lib/api';

interface Template {
  _id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  thumbnail: string;
  isPremium: boolean;
  isActive: boolean;
  stats: {
    usedCount: number;
    averageRating: number;
  };
  metadata: {
    difficulty: string;
    setupTime: string;
    recommendedFor: string[];
    style: string;
    responsive: boolean;
  };
  tags: string[];
}

export function TemplateSelection() {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { id: 'all', label: 'All Templates', count: 0 },
    { id: 'business', label: 'Business', count: 0 },
    { id: 'portfolio', label: 'Portfolio', count: 0 },
    { id: 'personal', label: 'Personal', count: 0 },
    { id: 'marketing', label: 'Marketing', count: 0 },
    { id: 'event', label: 'Events', count: 0 },
    { id: 'landing', label: 'Landing Pages', count: 0 }
  ];

  const fetchTemplates = async () => {
    try {
      setLoading(true);
      const response = await pagesAPI.getTemplates({
        category: category !== 'all' ? category : undefined,
        search: search || undefined
      });
      
      if (response.success) {
        setTemplates(response.templates || []);
      } else {
        toast.error('Failed to load templates');
      }
    } catch (error) {
      toast.error('Error loading templates');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, [category, search]);

  const handleCreatePage = (templateId: string) => {
    navigate(`/dashboard/pages/create/${templateId}`);
  };

  if (loading && templates.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading templates...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Choose a Template</h1>
          <p className="text-muted-foreground">
            Start with a professionally designed template
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          >
            {viewMode === 'grid' ? (
              <>
                <List className="mr-2 h-4 w-4" />
                List View
              </>
            ) : (
              <>
                <Grid className="mr-2 h-4 w-4" />
                Grid View
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search templates by name, category, or features..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Button
            key={cat.id}
            variant={category === cat.id ? "default" : "outline"}
            size="sm"
            onClick={() => setCategory(cat.id)}
          >
            {cat.label}
            <Badge variant="secondary" className="ml-2">
              {templates.filter(t => cat.id === 'all' || t.category === cat.id).length}
            </Badge>
          </Button>
        ))}
      </div>

      {/* All Templates */}
      <Tabs defaultValue="all">
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="all">All Templates</TabsTrigger>
            <TabsTrigger value="free">Free</TabsTrigger>
            <TabsTrigger value="premium">Premium</TabsTrigger>
            <TabsTrigger value="newest">Newest</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="all" className="space-y-4">
          {templates.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No templates found</h3>
                  <p className="text-muted-foreground">
                    {search ? 'Try a different search term' : 'Check back soon for new templates'}
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-4"
            }>
              {templates.map((template) => (
                viewMode === 'grid' ? (
                  <Card key={template._id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={template.thumbnail}
                        alt={template.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                      {template.isPremium && (
                        <div className="absolute top-3 right-3">
                          <Badge className="bg-amber-500">
                            <Star className="h-3 w-3 mr-1" />
                            Pro
                          </Badge>
                        </div>
                      )}
                    </div>
                    <CardHeader>
                      <CardTitle>{template.name}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {template.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">{template.category}</Badge>
                        {template.tags?.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="outline">{tag}</Badge>
                        ))}
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Zap className="h-3 w-3 text-muted-foreground" />
                          <span>{template.metadata?.difficulty || 'Medium'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-3 w-3 text-muted-foreground" />
                          <span>{template.metadata?.setupTime || '5 minutes'} setup</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-3 w-3 text-muted-foreground" />
                          <span>Used by {template.stats?.usedCount || 0} people</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        className="w-full"
                        onClick={() => handleCreatePage(template._id)}
                      >
                        Use Template
                      </Button>
                    </CardFooter>
                  </Card>
                ) : (
                  <Card key={template._id}>
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-1/3">
                        <img
                          src={template.thumbnail}
                          alt={template.name}
                          className="w-full h-48 md:h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-bold">{template.name}</h3>
                            <p className="text-muted-foreground">{template.description}</p>
                          </div>
                          {template.isPremium && (
                            <Badge className="bg-amber-500">
                              <Star className="h-3 w-3 mr-1" />
                              Premium
                            </Badge>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-2 mb-4">
                          <Badge variant="secondary">{template.category}</Badge>
                          {template.tags?.slice(0, 5).map((tag) => (
                            <Badge key={tag} variant="outline">{tag}</Badge>
                          ))}
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                          <div className="flex items-center gap-2">
                            <Zap className="h-4 w-4 text-primary" />
                            <span className="text-sm">{template.metadata?.difficulty || 'Medium'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-primary" />
                            <span className="text-sm">{template.metadata?.setupTime || '5 minutes'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-primary" />
                            <span className="text-sm">{template.stats?.usedCount || 0} users</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Palette className="h-4 w-4 text-primary" />
                            <span className="text-sm">{template.metadata?.style || 'Modern'}</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            {template.metadata?.responsive && (
                              <Badge variant="outline" className="text-green-600 border-green-600">
                                <Check className="h-3 w-3 mr-1" />
                                Responsive
                              </Badge>
                            )}
                          </div>
                          <Button onClick={() => handleCreatePage(template._id)}>
                            Use Template
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                )
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="free">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {templates
              .filter(t => !t.isPremium)
              .map((template) => (
                <Card key={template._id}>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={template.thumbnail}
                      alt={template.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{template.name}</CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button 
                      className="w-full"
                      onClick={() => handleCreatePage(template._id)}
                    >
                      Use Template
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="premium">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {templates
              .filter(t => t.isPremium)
              .map((template) => (
                <Card key={template._id}>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={template.thumbnail}
                      alt={template.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-amber-500">
                        <Star className="h-3 w-3 mr-1" />
                        Premium
                      </Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle>{template.name}</CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button 
                      className="w-full"
                      onClick={() => handleCreatePage(template._id)}
                    >
                      Use Template
                    </Button>
                  </CardFooter>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}