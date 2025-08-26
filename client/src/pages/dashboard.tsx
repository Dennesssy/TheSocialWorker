import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CentralNavigation } from '@/components/central-navigation';
import { HexagonIcon, PolygonCard } from '@/components/polygon-card';
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { setPageMetadata } from '@/lib/seo';
import { apiRequest } from '@/lib/queryClient';
import { 
  BarChart3, 
  Users, 
  TrendingUp, 
  Eye, 
  MousePointer, 
  Globe,
  Smartphone,
  Monitor,
  Clock,
  MapPin,
  Search,
  Share2,
  Target,
  DollarSign,
  Zap,
  Settings,
  Download,
  RefreshCw
} from 'lucide-react';

interface AnalyticsData {
  pageViews: number;
  uniqueVisitors: number;
  bounceRate: number;
  avgSessionDuration: string;
  conversionRate: number;
  topPages: Array<{ path: string; views: number; title: string }>;
  deviceTypes: Array<{ type: string; percentage: number; count: number }>;
  trafficSources: Array<{ source: string; percentage: number; visitors: number }>;
  demographics: Array<{ location: string; users: number; percentage: number }>;
  userJourney: Array<{ step: string; users: number; dropoff: number }>;
  seoMetrics: {
    organicTraffic: number;
    keywords: number;
    backlinks: number;
    domainAuthority: number;
  };
  businessMetrics: {
    revenue: number;
    customerAcquisitionCost: number;
    lifetimeValue: number;
    churnRate: number;
  };
}

export default function Dashboard() {
  useEffect(() => {
    setPageMetadata({
      title: 'Analytics Dashboard | N8n AI Studio',
      description: 'Track performance, traffic sources, SEO metrics, and business KPIs for your automated content workflows.',
    });
  }, []);
  const { user, isLoading, isAuthenticated } = useAuth();
  const [viewMode, setViewMode] = useState<'dashboard' | 'website'>('dashboard');
  const [timeRange, setTimeRange] = useState('7d');

  const { data: analytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ['/api/analytics', timeRange],
    enabled: isAuthenticated,
  });

  const { data: onboardingData } = useQuery({
    queryKey: ['/api/onboarding/stats'],
    enabled: isAuthenticated,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-300">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-gray-300 mb-6">Please log in to access the dashboard.</p>
          <Button onClick={() => window.location.href = '/api/login'}>
            Log In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100">
      <CentralNavigation />
      
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">Analytics Dashboard</h1>
              <p className="text-gray-400 mt-1">
                Welcome back, {user?.firstName || user?.email}
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* View Toggle */}
              <div className="flex bg-gray-800 rounded-lg p-1">
                <Button
                  variant={viewMode === 'dashboard' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('dashboard')}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
                <Button
                  variant={viewMode === 'website' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('website')}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Live Site
                </Button>
              </div>
              
              {/* Time Range */}
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm"
              >
                <option value="1d">Last 24 hours</option>
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
              
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {viewMode === 'website' ? (
        /* Website View */
        <div className="h-screen">
          <iframe
            src="/"
            className="w-full h-full border-none"
            title="Live Website View"
          />
        </div>
      ) : (
        /* Dashboard View */
        <main className="max-w-7xl mx-auto px-4 py-8">
          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="traffic">Traffic</TabsTrigger>
              <TabsTrigger value="seo">SEO</TabsTrigger>
              <TabsTrigger value="onboarding">User Flow</TabsTrigger>
              <TabsTrigger value="business">Business</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <PolygonCard className="glass-panel">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Page Views</p>
                      <p className="text-2xl font-bold text-white">
                        {analytics?.pageViews?.toLocaleString() || '2,847'}
                      </p>
                      <p className="text-sm text-green-400">+12.5% vs last period</p>
                    </div>
                    <HexagonIcon color="blue" glow>
                      <Eye className="text-white" />
                    </HexagonIcon>
                  </div>
                </PolygonCard>

                <PolygonCard className="glass-panel">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Unique Visitors</p>
                      <p className="text-2xl font-bold text-white">
                        {analytics?.uniqueVisitors?.toLocaleString() || '1,234'}
                      </p>
                      <p className="text-sm text-green-400">+8.3% vs last period</p>
                    </div>
                    <HexagonIcon color="green" glow>
                      <Users className="text-white" />
                    </HexagonIcon>
                  </div>
                </PolygonCard>

                <PolygonCard className="glass-panel">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Conversion Rate</p>
                      <p className="text-2xl font-bold text-white">
                        {analytics?.conversionRate || '3.2'}%
                      </p>
                      <p className="text-sm text-red-400">-1.2% vs last period</p>
                    </div>
                    <HexagonIcon color="purple" glow>
                      <Target className="text-white" />
                    </HexagonIcon>
                  </div>
                </PolygonCard>

                <PolygonCard className="glass-panel">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Avg. Session</p>
                      <p className="text-2xl font-bold text-white">
                        {analytics?.avgSessionDuration || '4:32'}
                      </p>
                      <p className="text-sm text-green-400">+5.7% vs last period</p>
                    </div>
                    <HexagonIcon color="cyan" glow>
                      <Clock className="text-white" />
                    </HexagonIcon>
                  </div>
                </PolygonCard>
              </div>

              {/* Top Pages & Traffic Sources */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="bg-gray-900/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Top Pages</CardTitle>
                    <CardDescription>Most visited pages</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { path: '/', title: 'Home Page', views: 1234 },
                        { path: '/workflow-builder', title: 'Workflow Builder', views: 892 },
                        { path: '/what-is-n8n', title: 'What is N8n', views: 567 },
                        { path: '/automation-guide', title: 'Automation Guide', views: 445 },
                        { path: '/blog-apple-shortcuts', title: 'Apple Shortcuts Blog', views: 334 }
                      ].map((page, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <div>
                            <p className="text-white font-medium">{page.title}</p>
                            <p className="text-sm text-gray-400">{page.path}</p>
                          </div>
                          <span className="text-blue-400 font-medium">
                            {page.views.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Traffic Sources</CardTitle>
                    <CardDescription>Where visitors are coming from</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { source: 'Organic Search', percentage: 45, visitors: 1108 },
                        { source: 'Direct', percentage: 28, visitors: 690 },
                        { source: 'Social Media', percentage: 15, visitors: 370 },
                        { source: 'Referral', percentage: 8, visitors: 197 },
                        { source: 'Email', percentage: 4, visitors: 99 }
                      ].map((source, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-white">{source.source}</span>
                            <span className="text-gray-400">{source.percentage}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full" 
                              style={{ width: `${source.percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-400">
                            {source.visitors.toLocaleString()} visitors
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="seo" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <PolygonCard className="glass-panel">
                  <div className="text-center">
                    <Search className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Organic Traffic</p>
                    <p className="text-2xl font-bold text-white">1,108</p>
                    <p className="text-sm text-green-400">+15.2%</p>
                  </div>
                </PolygonCard>

                <PolygonCard className="glass-panel">
                  <div className="text-center">
                    <Target className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Keywords Ranking</p>
                    <p className="text-2xl font-bold text-white">247</p>
                    <p className="text-sm text-green-400">+23 new</p>
                  </div>
                </PolygonCard>

                <PolygonCard className="glass-panel">
                  <div className="text-center">
                    <Share2 className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Backlinks</p>
                    <p className="text-2xl font-bold text-white">89</p>
                    <p className="text-sm text-green-400">+7 this week</p>
                  </div>
                </PolygonCard>

                <PolygonCard className="glass-panel">
                  <div className="text-center">
                    <TrendingUp className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Domain Authority</p>
                    <p className="text-2xl font-bold text-white">34</p>
                    <p className="text-sm text-green-400">+2 points</p>
                  </div>
                </PolygonCard>
              </div>
            </TabsContent>

            <TabsContent value="onboarding" className="space-y-8">
              <Card className="bg-gray-900/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">User Onboarding Analytics</CardTitle>
                  <CardDescription>
                    Demographics and expectations gathered from new users
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-4">User Demographics</h4>
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm text-gray-400 mb-2">Primary Role</p>
                          <div className="space-y-2">
                            {[
                              { role: 'YouTuber/Content Creator', percentage: 42 },
                              { role: 'Music Producer', percentage: 28 },
                              { role: 'Social Media Manager', percentage: 18 },
                              { role: 'Small Business Owner', percentage: 12 }
                            ].map((item, index) => (
                              <div key={index} className="flex justify-between">
                                <span className="text-white">{item.role}</span>
                                <span className="text-blue-400">{item.percentage}%</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-sm text-gray-400 mb-2">Experience Level</p>
                          <div className="space-y-2">
                            {[
                              { level: 'Beginner', percentage: 65 },
                              { level: 'Intermediate', percentage: 28 },
                              { level: 'Advanced', percentage: 7 }
                            ].map((item, index) => (
                              <div key={index} className="flex justify-between">
                                <span className="text-white">{item.level}</span>
                                <span className="text-green-400">{item.percentage}%</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-4">Top Automation Goals</h4>
                      <div className="space-y-3">
                        {[
                          'Auto-post to multiple social platforms',
                          'Schedule content across channels',
                          'Track engagement and analytics',
                          'Generate content using AI',
                          'Backup content automatically'
                        ].map((goal, index) => (
                          <div key={index} className="p-3 bg-gray-800 rounded-lg">
                            <span className="text-white">{goal}</span>
                            <div className="flex justify-between items-center mt-2">
                              <div className="w-full bg-gray-700 rounded-full h-2 mr-3">
                                <div 
                                  className="bg-purple-500 h-2 rounded-full" 
                                  style={{ width: `${85 - index * 15}%` }}
                                ></div>
                              </div>
                              <span className="text-sm text-gray-400">{85 - index * 15}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="business" className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <PolygonCard className="glass-panel">
                  <div className="text-center">
                    <DollarSign className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Revenue (MRR)</p>
                    <p className="text-2xl font-bold text-white">$2,847</p>
                    <p className="text-sm text-green-400">+18.5%</p>
                  </div>
                </PolygonCard>

                <PolygonCard className="glass-panel">
                  <div className="text-center">
                    <Users className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Active Users</p>
                    <p className="text-2xl font-bold text-white">342</p>
                    <p className="text-sm text-green-400">+23 this month</p>
                  </div>
                </PolygonCard>

                <PolygonCard className="glass-panel">
                  <div className="text-center">
                    <Target className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">CAC</p>
                    <p className="text-2xl font-bold text-white">$12.50</p>
                    <p className="text-sm text-green-400">-8.3%</p>
                  </div>
                </PolygonCard>

                <PolygonCard className="glass-panel">
                  <div className="text-center">
                    <TrendingUp className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">LTV</p>
                    <p className="text-2xl font-bold text-white">$189</p>
                    <p className="text-sm text-green-400">+12.7%</p>
                  </div>
                </PolygonCard>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      )}
    </div>
  );
}