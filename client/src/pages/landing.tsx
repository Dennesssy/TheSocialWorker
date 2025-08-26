import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { HexagonIcon, PolygonCard, ChromeButton } from '@/components/polygon-card';
import { AutomationVisualization, AutomationCostCalculator } from '@/components/automation-visualization';
import { CentralNavigation } from '@/components/central-navigation';
import { AnimatedWorkflowCanvas } from '@/components/animated-workflow-canvas';
import { 
  Play, 
  Music, 
  Youtube, 
  Instagram, 
  TrendingUp, 
  Clock, 
  Zap, 
  ArrowRight,
  CheckCircle,
  Star,
  Users,
  BarChart3,
  Rocket,
  Cpu,
  BookOpen,
  Smartphone,
  MessageSquare
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { setPageMetadata } from '@/lib/seo';

export default function Landing() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const [typewriterText, setTypewriterText] = useState('');
  const [currentPhrase, setCurrentPhrase] = useState(0);
  
  const phrases = [
    "content creation",
    "audience engagement", 
    "analytics tracking",
    "follower growth"
  ];

  useEffect(() => {
    setPageMetadata({
      title: 'N8n AI Studio — Automate Content Creation & Growth',
      description: 'Automate posting, engagement, and analytics across YouTube, Instagram, TikTok, and more. Save 20+ hours weekly with AI-powered N8n workflows.',
      keywords: [
        'n8n automation',
        'content creator automation',
        'youtube automation',
        'social media workflows',
        'ai content automation'
      ],
    });

    const phrase = phrases[currentPhrase];
    let currentIndex = 0;
    
    const typewriterInterval = setInterval(() => {
      if (currentIndex <= phrase.length) {
        setTypewriterText(phrase.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typewriterInterval);
        setTimeout(() => {
          setCurrentPhrase((prev) => (prev + 1) % phrases.length);
          setTypewriterText('');
        }, 2000);
      }
    }, 100);

    return () => clearInterval(typewriterInterval);
  }, [currentPhrase]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100 relative overflow-hidden">
        {/* Animated Background Canvas */}
        <AnimatedWorkflowCanvas />
        
        {/* Navigation */}
        <CentralNavigation />
        
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative overflow-hidden min-h-screen flex items-center"
        >
          {/* Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-cyan-600/10"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(96,165,250,0.1),transparent_70%)]"></div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <HexagonIcon className="w-16 h-16" color="chrome" glow>
                  <Cpu className="text-white text-2xl" />
                </HexagonIcon>
                <h1 className="text-4xl md:text-6xl font-bold chrome-text">
                  N8n AI Studio
                </h1>
              </div>

              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Maximize Content, Minimize{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  Chores
                </span>
              </h2>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Join <strong>10,000+ YouTubers and music producers</strong> who automated their content chores. 
                Focus on creating while AI handles the repetitive tasks - <strong>save 20+ hours weekly</strong> and grow your audience on autopilot.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                {[
                  { icon: Clock, label: "Hours Saved", value: "20+/week" },
                  { icon: TrendingUp, label: "Growth Rate", value: "3x faster" },
                  { icon: Users, label: "Creators", value: "10,000+" }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="flex justify-center mb-2">
                      <HexagonIcon className="w-12 h-12" color="blue" glow>
                        <stat.icon className="text-white" />
                      </HexagonIcon>
                    </div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                {isAuthenticated ? (
                  <>
                    <Link href="/dashboard">
                      <ChromeButton variant="primary" className="text-lg px-8 py-4 w-full sm:w-auto">
                        <BarChart3 className="w-5 h-5 mr-2" />
                        Go to Dashboard
                      </ChromeButton>
                    </Link>
                    <Link href="/builder">
                      <ChromeButton variant="secondary" className="text-lg px-8 py-4 w-full sm:w-auto">
                        <Rocket className="w-5 h-5 mr-2" />
                        Create Workflow
                      </ChromeButton>
                    </Link>
                  </>
                ) : (
                  <>
                    <ChromeButton 
                      variant="primary" 
                      className="text-lg px-8 py-4 w-full sm:w-auto"
                      onClick={() => window.location.href = '/onboarding'}
                    >
                      <Rocket className="w-5 h-5 mr-2" />
                      Get Started Free
                    </ChromeButton>
                    <ChromeButton 
                      variant="secondary" 
                      className="text-lg px-8 py-4 w-full sm:w-auto"
                      onClick={() => window.location.href = '/api/login'}
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Login
                    </ChromeButton>
                  </>
                )}
              </div>

              <p className="text-sm text-gray-400 mt-4">
                ✓ No credit card required  ✓ 10 free workflows  ✓ Setup in 2 minutes
              </p>
            </motion.div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <PolygonCard className="p-8" shimmer animate>
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-white mb-2">Your Content Empire</h3>
                    <p className="text-gray-300">Automated Across All Platforms</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: Youtube, label: "YouTube", color: "text-red-400" },
                      { icon: Instagram, label: "Instagram", color: "text-pink-400" },
                      { icon: Music, label: "Spotify", color: "text-green-400" },
                      { icon: TrendingUp, label: "TikTok", color: "text-blue-400" }
                    ].map((platform, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                        className="bg-gray-800/50 border border-gray-600 rounded-lg p-4 text-center"
                      >
                        <platform.icon className={`w-8 h-8 mx-auto mb-2 ${platform.color}`} />
                        <div className="text-sm text-white font-medium">{platform.label}</div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="text-center pt-4">
                    <div className="text-3xl font-bold text-green-400">+247%</div>
                    <div className="text-sm text-gray-300">Average Growth Rate</div>
                  </div>
                </div>
              </PolygonCard>
            </motion.div>
          </div>
        </motion.section>

        {/* How It Works - 3D Visualization */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="py-20 bg-gray-900/30"
        >
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold chrome-text mb-6">
                See Your Audio Become Posts Automatically
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Watch how your new audio becomes Twitter posts twice daily using ultra-low cost GPT-4.1 Nano.
                Total cost for a week of automation: under $0.02
              </p>
            </div>

            {/* 3D Automation Visualization */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-16"
            >
              <AutomationVisualization />
            </motion.div>

            {/* Cost Calculator */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="max-w-md mx-auto"
            >
              <AutomationCostCalculator />
            </motion.div>
          </div>
        </motion.section>

        {/* Templates Preview Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="py-20 bg-gray-900/30"
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold chrome-text mb-6">
                Ready-to-Use Templates
              </h3>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Start with proven workflows designed by AI for content creators. 
                Copy, customize, and deploy in minutes.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  title: "YouTube to Multi-Platform",
                  description: "Auto-share videos across Instagram, Twitter, LinkedIn & TikTok with platform-specific captions",
                  icon: Youtube,
                  platforms: ["YouTube", "Instagram", "Twitter", "TikTok"],
                  time: "15 min setup",
                  difficulty: "Beginner"
                },
                {
                  title: "Music Release Automation", 
                  description: "Promote new releases across streaming platforms and social media automatically",
                  icon: Music,
                  platforms: ["Spotify", "Apple Music", "Instagram", "Twitter"],
                  time: "20 min setup",
                  difficulty: "Intermediate"
                },
                {
                  title: "Smart Engagement Monitor",
                  description: "Track comments, mentions & DMs with auto-responses and Discord notifications",
                  icon: MessageSquare,
                  platforms: ["YouTube", "Instagram", "Twitter", "Discord"],
                  time: "25 min setup",
                  difficulty: "Intermediate"
                }
              ].map((template, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.2 }}
                >
                  <PolygonCard className="h-full hover:scale-105 transition-transform cursor-pointer" shimmer>
                    <div className="p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <HexagonIcon color="blue" glow className="w-12 h-12">
                            <template.icon className="text-white" />
                          </HexagonIcon>
                          <div>
                            <h4 className="font-semibold text-white">{template.title}</h4>
                            <p className="text-xs text-gray-400">{template.difficulty} • {template.time}</p>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 text-sm leading-relaxed">{template.description}</p>
                      
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {template.platforms.map((platform) => (
                            <span 
                              key={platform} 
                              className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300 border border-gray-600"
                            >
                              {platform}
                            </span>
                          ))}
                        </div>
                        
                        <Button
                          onClick={() => window.location.href = '/templates'}
                          variant="outline" 
                          size="sm"
                          className="w-full"
                        >
                          Use Template
                          <ArrowRight className="w-3 h-3 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </PolygonCard>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center">
              <Button
                onClick={() => window.location.href = '/templates'}
                variant="default"
                className="text-lg px-8 py-4 bg-blue-600 hover:bg-blue-700"
              >
                Browse All 50+ Templates
                <Rocket className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </motion.section>

        {/* Social Proof */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="py-16 bg-gray-900/50"
        >
          <div className="max-w-7xl mx-auto px-4">
            <h3 className="text-3xl font-bold text-center text-white mb-12">
              Trusted by Top Content Creators
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Alex Chen",
                  role: "Music Producer • 500K YouTube Subscribers",
                  quote: "Went from 8 hours of posting weekly to completely automated. My engagement tripled while I focused on creating.",
                  avatar: "AC"
                },
                {
                  name: "Sarah Kim", 
                  role: "YouTuber • 1M+ Total Views",
                  quote: "This platform saved my career. I was burning out from manual posting. Now I create content, AI handles the rest.",
                  avatar: "SK"
                },
                {
                  name: "DJ Martinez",
                  role: "Content Creator • 250K Followers",
                  quote: "My streams automatically post to Instagram, YouTube, and TikTok with perfect timing. Game changer for music creators.",
                  avatar: "DM"
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                >
                  <PolygonCard className="h-full p-6" shimmer>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-white">{testimonial.name}</div>
                        <div className="text-sm text-gray-400">{testimonial.role}</div>
                      </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed">"{testimonial.quote}"</p>
                    <div className="flex items-center mt-4">
                      {[1,2,3,4,5].map((star) => (
                        <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </PolygonCard>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Features Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="py-20"
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-bold chrome-text mb-6">
                Built for Content Creators Like You
              </h3>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Stop juggling platforms. Our AI understands your content workflow and automates everything from posting to engagement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: "Smart Multi-Platform Posting",
                  description: "One upload, automatic posting to YouTube, Instagram, TikTok with platform-optimized content.",
                  benefit: "Save 15+ hours weekly"
                },
                {
                  icon: BarChart3,
                  title: "AI Audience Engagement",
                  description: "Automatically respond to comments, DMs, and engage with your community 24/7.",
                  benefit: "3x engagement growth"
                },
                {
                  icon: TrendingUp,
                  title: "Performance Analytics",
                  description: "Track what works across all platforms. AI suggests optimal posting times and content types.",
                  benefit: "247% average growth"
                },
                {
                  icon: Music,
                  title: "Music Creator Tools",
                  description: "Auto-distribute tracks, create visual content, sync lyrics across streaming platforms.",
                  benefit: "Release tracks 10x faster"
                },
                {
                  icon: Play,
                  title: "Video Content Automation",
                  description: "Auto-generate thumbnails, descriptions, tags. Schedule premieres and manage uploads.",
                  benefit: "Upload optimization"
                },
                {
                  icon: Users,
                  title: "Audience Growth Hacks",
                  description: "Cross-promote content, find collaboration opportunities, automate outreach campaigns.",
                  benefit: "Audience growth automation"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <PolygonCard className="h-full p-6 hover:shadow-2xl transition-all duration-300" shimmer animate>
                    <div className="text-center mb-6">
                      <HexagonIcon className="w-16 h-16 mx-auto mb-4" color="purple" glow>
                        <feature.icon className="text-white text-xl" />
                      </HexagonIcon>
                      <h4 className="text-xl font-bold text-white mb-2">{feature.title}</h4>
                      <div className="text-sm font-medium text-green-400 mb-3">{feature.benefit}</div>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                  </PolygonCard>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Blog Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="py-20 bg-gray-900/30"
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-bold chrome-text mb-6">
                Learn Automation Strategies
              </h3>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Discover proven automation techniques from successful content creators and music producers.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Link href="/blog/maximize-content-minimize-complacency">
                  <PolygonCard className="h-full p-6 hover:shadow-2xl transition-all duration-300 cursor-pointer" shimmer animate>
                    <div className="flex items-start space-x-4 mb-4">
                      <HexagonIcon className="w-12 h-12" color="blue" glow>
                        <TrendingUp className="text-white text-lg" />
                      </HexagonIcon>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-white mb-2">
                          Maximize Content, Minimize Complacency
                        </h4>
                        <p className="text-gray-300 text-sm mb-3">
                          Transform your social media strategy with intelligent automation. Learn how top creators scale their content while maintaining authentic engagement.
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-gray-400">
                          <span>8 min read</span>
                          <span>•</span>
                          <span>Social Media Strategy</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-300 text-sm font-medium">Read Article</span>
                      <ArrowRight className="w-4 h-4 text-blue-300" />
                    </div>
                  </PolygonCard>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Link href="/blog/apple-shortcuts-automation">
                  <PolygonCard className="h-full p-6 hover:shadow-2xl transition-all duration-300 cursor-pointer" shimmer animate>
                    <div className="flex items-start space-x-4 mb-4">
                      <HexagonIcon className="w-12 h-12" color="green" glow>
                        <Smartphone className="text-white text-lg" />
                      </HexagonIcon>
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-white mb-2">
                          Automate with Apple Shortcuts
                        </h4>
                        <p className="text-gray-300 text-sm mb-3">
                          Discover powerful Apple Shortcuts that transform your iPhone into a content creation powerhouse. One-tap automation for all platforms.
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-gray-400">
                          <span>12 min read</span>
                          <span>•</span>
                          <span>iOS Automation</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-green-300 text-sm font-medium">Read Guide</span>
                      <ArrowRight className="w-4 h-4 text-green-300" />
                    </div>
                  </PolygonCard>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="py-20 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-cyan-600/20"
        >
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h3 className="text-4xl md:text-5xl font-bold chrome-text mb-6">
              Ready to Automate Your Content Empire?
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of creators who automated their way to success. Start your first workflow in under 2 minutes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link href="/builder">
                <ChromeButton variant="primary" className="text-xl px-12 py-6 w-full sm:w-auto">
                  <Rocket className="w-6 h-6 mr-3" />
                  Start Your Free Automation
                  <ArrowRight className="w-6 h-6 ml-3" />
                </ChromeButton>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-300">
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>10 free workflows included</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Setup in under 2 minutes</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Footer */}
        <footer className="py-12 bg-gray-900">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <HexagonIcon className="w-10 h-10" color="chrome" glow>
                    <Cpu className="text-white" />
                  </HexagonIcon>
                  <h4 className="text-xl font-bold chrome-text">N8n AI Studio</h4>
                </div>
                <p className="text-gray-300">
                  Empowering content creators with intelligent automation.
                </p>
              </div>
              
              <div>
                <h5 className="font-semibold text-white mb-4">Learn</h5>
                <ul className="space-y-2 text-gray-300">
                  <li><Link href="/what-is-n8n" className="hover:text-blue-400 transition-colors">What is N8n?</Link></li>
                  <li><Link href="/automation-guide" className="hover:text-blue-400 transition-colors">Automation for Creators</Link></li>
                  <li><Link href="/templates" className="hover:text-blue-400 transition-colors">Workflow Templates</Link></li>
                </ul>
              </div>
              
              <div>
                <h5 className="font-semibold text-white mb-4">Creators</h5>
                <ul className="space-y-2 text-gray-300">
                  <li><a href="#" className="hover:text-blue-400 transition-colors">YouTuber Guide</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Music Producer Tools</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Success Stories</a></li>
                </ul>
              </div>
              
              <div>
                <h5 className="font-semibold text-white mb-4">Support</h5>
                <ul className="space-y-2 text-gray-300">
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Community</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Us</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2025 N8n AI Studio. Built for content creators, by creators.</p>
            </div>
          </div>
        </footer>
      </div>
  );
}