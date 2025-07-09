import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { HexagonIcon, PolygonCard, ChromeButton } from '@/components/polygon-card';
import { 
  ArrowRight, 
  Youtube, 
  Music, 
  Instagram, 
  TrendingUp, 
  Clock, 
  Users,
  BarChart3,
  MessageSquare,
  Zap,
  Play,
  CheckCircle,
  Cpu,
  Calendar,
  Share2,
  Target,
  Rocket
} from 'lucide-react';

export default function AutomationGuide() {
  return (
    <>
      {/* SEO Meta Tags */}
      <title>Content Creator Automation Guide | How YouTubers & Producers Scale | N8n AI Studio</title>
      <meta name="description" content="Complete automation guide for content creators. Learn how YouTubers and music producers are using workflow automation to save 20+ hours weekly and grow 3x faster." />
      <meta property="og:title" content="Content Creator Automation Guide - Scale Your Content Empire" />
      <meta property="og:description" content="Discover the automation strategies top creators use to grow their audience while saving 20+ hours weekly. Perfect for YouTubers and music producers." />
      <meta name="keywords" content="content creator automation, YouTube automation workflows, music producer automation, social media automation guide, creator productivity" />

      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100">
        {/* Navigation */}
        <nav className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-700">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <Link href="/">
                <div className="flex items-center space-x-3">
                  <HexagonIcon className="w-10 h-10" color="chrome" glow>
                    <Cpu className="text-white" />
                  </HexagonIcon>
                  <h1 className="text-xl font-bold chrome-text">N8n AI Studio</h1>
                </div>
              </Link>
              <Link href="/builder">
                <ChromeButton variant="primary">
                  Start Automating
                </ChromeButton>
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="py-20"
        >
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <HexagonIcon className="w-24 h-24 mx-auto mb-6" color="green" glow>
                <Rocket className="text-white text-3xl" />
              </HexagonIcon>
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold chrome-text mb-6">
              Content Creator Automation Guide
            </h1>
            <p className="text-2xl text-gray-300 mb-8 leading-relaxed">
              How YouTubers and music producers are switching to automation to scale their content empires and reclaim their time.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[
                { value: "20+ Hours", label: "Saved Weekly" },
                { value: "3x Faster", label: "Growth Rate" },
                { value: "247%", label: "Avg. Engagement Boost" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="bg-gray-900/50 border border-gray-700 rounded-lg p-4"
                >
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <Link href="/builder">
              <ChromeButton variant="primary" className="text-lg px-8 py-4">
                <Play className="w-5 h-5 mr-2" />
                Start Your Automation Journey
              </ChromeButton>
            </Link>
          </div>
        </motion.section>

        {/* The Problem Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="py-16 bg-gray-900/30"
        >
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-6">
                The Creator Burnout Crisis
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Content creators spend more time on chores than creating. Manual tasks, missed opportunities, and burnout are killing creativity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Clock,
                  title: "Time Drain",
                  stat: "8+ hours weekly",
                  description: "Manual posting across platforms steals time from actual content creation"
                },
                {
                  icon: Target,
                  title: "Missed Opportunities", 
                  stat: "60% lower reach",
                  description: "Poor timing and inconsistent posting hurts audience growth"
                },
                {
                  icon: MessageSquare,
                  title: "Engagement Drop",
                  stat: "50% response rate",
                  description: "Can't keep up with comments, DMs, and community management"
                },
                {
                  icon: BarChart3,
                  title: "Analytics Chaos",
                  stat: "5+ platforms",
                  description: "Scattered data makes it impossible to optimize content strategy"
                }
              ].map((problem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <PolygonCard className="h-full p-6 text-center border-red-500/20" shimmer>
                    <HexagonIcon className="w-12 h-12 mx-auto mb-4" color="blue" glow>
                      <problem.icon className="text-white" />
                    </HexagonIcon>
                    <h3 className="font-bold text-white mb-2">{problem.title}</h3>
                    <div className="text-lg font-bold text-red-400 mb-2">{problem.stat}</div>
                    <p className="text-sm text-gray-300">{problem.description}</p>
                  </PolygonCard>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* The Solution Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="py-20"
        >
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold chrome-text mb-6">
                How Smart Creators Are Scaling With Automation
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Top creators discovered the secret: automate the chores, focus on what matters - creating amazing content.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* YouTuber Automation */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <PolygonCard className="h-full p-6" shimmer animate>
                  <div className="text-center mb-6">
                    <HexagonIcon className="w-16 h-16 mx-auto mb-4" color="red" glow>
                      <Youtube className="text-white text-xl" />
                    </HexagonIcon>
                    <h3 className="text-2xl font-bold text-white mb-2">YouTuber Automation</h3>
                    <div className="text-sm text-green-400 font-medium">Save 15+ hours weekly</div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-white">Automated Workflows:</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Auto-post to Instagram, TikTok when YouTube video goes live</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Generate platform-specific captions and hashtags</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Auto-respond to comments with AI assistance</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Schedule optimal posting times across time zones</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Track performance metrics in unified dashboard</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <div className="text-lg font-bold text-green-400">Result: 247% growth</div>
                    <div className="text-sm text-gray-300">More content, better engagement</div>
                  </div>
                </PolygonCard>
              </motion.div>

              {/* Music Producer Automation */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <PolygonCard className="h-full p-6" shimmer animate>
                  <div className="text-center mb-6">
                    <HexagonIcon className="w-16 h-16 mx-auto mb-4" color="purple" glow>
                      <Music className="text-white text-xl" />
                    </HexagonIcon>
                    <h3 className="text-2xl font-bold text-white mb-2">Music Producer Automation</h3>
                    <div className="text-sm text-green-400 font-medium">Release tracks 10x faster</div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-white">Automated Workflows:</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Auto-distribute to Spotify, Apple Music, SoundCloud</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Create visual content for Instagram and TikTok</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Sync lyrics and metadata across platforms</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Auto-tag collaborators and send notifications</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Track streaming analytics and royalty payments</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="mt-6 p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                    <div className="text-lg font-bold text-purple-400">Result: 10x releases</div>
                    <div className="text-sm text-gray-300">More music, wider reach</div>
                  </div>
                </PolygonCard>
              </motion.div>

              {/* Social Media Manager Automation */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                <PolygonCard className="h-full p-6" shimmer animate>
                  <div className="text-center mb-6">
                    <HexagonIcon className="w-16 h-16 mx-auto mb-4" color="cyan" glow>
                      <Share2 className="text-white text-xl" />
                    </HexagonIcon>
                    <h3 className="text-2xl font-bold text-white mb-2">Social Media Automation</h3>
                    <div className="text-sm text-green-400 font-medium">3x engagement growth</div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-white">Automated Workflows:</h4>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Cross-platform content repurposing</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>AI-powered audience engagement responses</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Trending hashtag research and optimization</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Competitor analysis and trend monitoring</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>Performance reporting and optimization</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="mt-6 p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                    <div className="text-lg font-bold text-cyan-400">Result: 300% engagement</div>
                    <div className="text-sm text-gray-300">Better reach, stronger community</div>
                  </div>
                </PolygonCard>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Success Stories */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="py-20 bg-gray-900/30"
        >
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold chrome-text mb-6">
                Real Creator Success Stories
              </h2>
              <p className="text-xl text-gray-300">
                See how automation transformed these creators' workflows and results
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  name: "Alex Chen",
                  role: "Music Producer",
                  subscribers: "500K YouTube • 1M Spotify monthly",
                  quote: "Automation saved my career. I was spending 40+ hours weekly on manual posting and promotion. Now I focus on creating music while my workflows handle everything else. My monthly streams increased 400% in 6 months.",
                  metrics: ["400% stream increase", "40 hours saved weekly", "6 months to scale"],
                  avatar: "AC"
                },
                {
                  name: "Sarah Kim",
                  role: "YouTuber & Content Creator", 
                  subscribers: "2M YouTube • 800K Instagram",
                  quote: "Before automation, I was posting manually to 6 platforms daily. It was exhausting. Now my single YouTube upload automatically becomes 15+ pieces of content across all platforms with perfect timing.",
                  metrics: ["15+ auto-generated posts", "6 platforms automated", "Zero manual work"],
                  avatar: "SK"
                },
                {
                  name: "DJ Martinez",
                  role: "Electronic Music Artist",
                  subscribers: "750K total followers",
                  quote: "My live streams now automatically create clips for TikTok, Instagram stories, and YouTube shorts. The automation even adds captions and music tags. My engagement tripled without any extra effort.",
                  metrics: ["300% engagement boost", "Auto clip generation", "Zero editing time"],
                  avatar: "DM"
                },
                {
                  name: "Maya Patel",
                  role: "Lifestyle YouTuber",
                  subscribers: "1.5M across platforms",
                  quote: "Automation handles my entire content calendar. When I upload a video, it schedules Instagram posts, creates TikTok teasers, sends newsletters, and even responds to initial comments. I got my life back.",
                  metrics: ["Complete automation", "Multi-platform sync", "Life balance restored"],
                  avatar: "MP"
                }
              ].map((story, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                >
                  <PolygonCard className="h-full p-6" shimmer>
                    <div className="flex items-start space-x-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                        {story.avatar}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-white text-lg">{story.name}</h3>
                        <div className="text-sm text-gray-400 mb-1">{story.role}</div>
                        <div className="text-sm text-blue-400">{story.subscribers}</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-300 leading-relaxed mb-4">"{story.quote}"</p>
                    
                    <div className="grid grid-cols-1 gap-2">
                      {story.metrics.map((metric, metricIndex) => (
                        <div key={metricIndex} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                          <span className="text-sm text-green-400 font-medium">{metric}</span>
                        </div>
                      ))}
                    </div>
                  </PolygonCard>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Getting Started Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="py-20"
        >
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold chrome-text mb-6">
              Your Automation Journey Starts Here
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of creators who automated their way to success. Start your first workflow in under 2 minutes.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[
                {
                  step: "1",
                  title: "Describe Your Workflow",
                  description: "Tell our AI what you want to automate in plain English"
                },
                {
                  step: "2", 
                  title: "AI Builds Everything",
                  description: "Get a complete N8n workflow optimized for your content type"
                },
                {
                  step: "3",
                  title: "Deploy & Scale",
                  description: "Export to N8n or use our hosting. Start saving time immediately"
                }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 + index * 0.1 }}
                  className="bg-gray-900/50 border border-gray-700 rounded-lg p-4"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm mx-auto mb-3">
                    {step.step}
                  </div>
                  <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-300">{step.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/builder">
                <ChromeButton variant="primary" className="text-xl px-12 py-6 w-full sm:w-auto">
                  <Rocket className="w-6 h-6 mr-3" />
                  Start Automating Now
                  <ArrowRight className="w-6 h-6 ml-3" />
                </ChromeButton>
              </Link>
              <Link href="/what-is-n8n">
                <ChromeButton variant="secondary" className="text-xl px-12 py-6 w-full sm:w-auto">
                  <Play className="w-6 h-6 mr-3" />
                  Learn About N8n
                </ChromeButton>
              </Link>
            </div>

            <p className="text-sm text-gray-400 mt-6">
              ✓ No credit card required  ✓ 10 free workflows  ✓ Setup in 2 minutes
            </p>
          </div>
        </motion.section>
      </div>
    </>
  );
}