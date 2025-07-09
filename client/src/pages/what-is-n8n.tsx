import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { HexagonIcon, PolygonCard, ChromeButton } from '@/components/polygon-card';
import { 
  ArrowRight, 
  Zap, 
  Workflow, 
  Code, 
  Globe, 
  Shield, 
  Users,
  Play,
  CheckCircle,
  Cpu,
  Settings,
  Target,
  Rocket
} from 'lucide-react';

export default function WhatIsN8n() {
  return (
    <>
      {/* SEO Meta Tags */}
      <title>What is N8n? Complete Guide for Content Creators | N8n AI Studio</title>
      <meta name="description" content="Learn how N8n workflow automation can transform your content creation process. Complete guide to N8n for YouTubers, music producers, and social media creators." />
      <meta property="og:title" content="What is N8n? Automation Guide for Content Creators" />
      <meta property="og:description" content="Discover how N8n automation workflows can save content creators 20+ hours weekly. Perfect for YouTubers and music producers." />
      <meta name="keywords" content="N8n automation, workflow automation, content creator tools, YouTube automation, social media automation, N8n tutorial" />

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
                  Get Started Free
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
              <HexagonIcon className="w-24 h-24 mx-auto mb-6" color="blue" glow>
                <Workflow className="text-white text-3xl" />
              </HexagonIcon>
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold chrome-text mb-6">
              What is N8n?
            </h1>
            <p className="text-2xl text-gray-300 mb-8 leading-relaxed">
              The workflow automation platform that's revolutionizing how content creators manage their digital presence.
            </p>
            <Link href="/builder">
              <ChromeButton variant="primary" className="text-lg px-8 py-4">
                <Play className="w-5 h-5 mr-2" />
                Try It Free Now
              </ChromeButton>
            </Link>
          </div>
        </motion.section>

        {/* What is N8n Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="py-16 bg-gray-900/30"
        >
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-white mb-6">
                  N8n: Your Content Creation Autopilot
                </h2>
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  N8n is a powerful workflow automation platform that connects your favorite apps and services. 
                  Think of it as the brain that makes all your content tools work together seamlessly.
                </p>
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  For content creators, this means automating everything from posting your latest YouTube video 
                  to Instagram, responding to comments, tracking analytics, and growing your audience - all without lifting a finger.
                </p>
                
                <div className="space-y-4">
                  {[
                    "Connect 400+ apps and services",
                    "Visual workflow builder (no coding required)",
                    "Self-hosted or cloud options",
                    "Real-time automation triggers",
                    "Advanced AI integration capabilities"
                  ].map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-center space-x-3"
                    >
                      <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <PolygonCard className="p-8" shimmer animate>
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-6">Before vs. After N8n</h3>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-red-400">Without Automation</h4>
                        <ul className="text-sm text-gray-300 space-y-2">
                          <li>❌ 8+ hours weekly posting</li>
                          <li>❌ Manual cross-platform uploads</li>
                          <li>❌ Missed optimal posting times</li>
                          <li>❌ Inconsistent engagement</li>
                          <li>❌ Scattered analytics</li>
                        </ul>
                      </div>
                      
                      <div className="space-y-4">
                        <h4 className="font-semibold text-green-400">With N8n Automation</h4>
                        <ul className="text-sm text-gray-300 space-y-2">
                          <li>✅ 30 minutes setup, done!</li>
                          <li>✅ Auto-post everywhere</li>
                          <li>✅ Perfect timing every time</li>
                          <li>✅ 24/7 audience engagement</li>
                          <li>✅ Unified dashboard view</li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <div className="text-2xl font-bold text-green-400">20+ Hours Saved Weekly</div>
                      <div className="text-sm text-gray-300">More time for creating, less time managing</div>
                    </div>
                  </div>
                </PolygonCard>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* How It Works Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="py-20"
        >
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold chrome-text mb-6">
                How N8n Works for Content Creators
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Simple 3-step process to automate your entire content workflow
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "1",
                  icon: Target,
                  title: "Define Your Workflow",
                  description: "Tell our AI what you want to automate. \"When I upload to YouTube, post to Instagram and TikTok with optimized captions.\""
                },
                {
                  step: "2", 
                  icon: Settings,
                  title: "AI Builds Your Automation",
                  description: "Our expert AI creates a complete N8n workflow with all the right connections, triggers, and optimizations."
                },
                {
                  step: "3",
                  icon: Rocket,
                  title: "Deploy & Scale",
                  description: "Export to your N8n instance or use our cloud hosting. Your content empire runs on autopilot 24/7."
                }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.2 }}
                >
                  <PolygonCard className="h-full p-6 text-center" shimmer animate>
                    <div className="relative mb-6">
                      <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {step.step}
                      </div>
                      <HexagonIcon className="w-16 h-16 mx-auto" color="cyan" glow>
                        <step.icon className="text-white text-xl" />
                      </HexagonIcon>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{step.description}</p>
                  </PolygonCard>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Why Content Creators Love N8n */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="py-20 bg-gray-900/30"
        >
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold chrome-text mb-6">
                Why YouTubers & Producers Choose N8n
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: Zap,
                  title: "Lightning Fast Setup",
                  description: "Unlike complex platforms, N8n workflows can be built and deployed in minutes, not weeks. Perfect for creators who want results now.",
                  benefit: "Setup in under 10 minutes"
                },
                {
                  icon: Code,
                  title: "No Coding Required",
                  description: "Visual workflow builder means you can create powerful automations without writing a single line of code. If you can drag and drop, you can automate.",
                  benefit: "100% visual interface"
                },
                {
                  icon: Globe,
                  title: "Connect Everything",
                  description: "From YouTube and Instagram to Spotify and Discord - N8n connects 400+ platforms. One workflow, unlimited possibilities.",
                  benefit: "400+ app integrations"
                },
                {
                  icon: Shield,
                  title: "Your Data, Your Control",
                  description: "Unlike SaaS platforms, N8n can be self-hosted. Your content, subscriber data, and analytics stay completely private and secure.",
                  benefit: "Complete data ownership"
                },
                {
                  icon: Users,
                  title: "Built for Scale",
                  description: "Whether you have 1K or 1M subscribers, N8n scales with your growth. Handle millions of operations without breaking a sweat.",
                  benefit: "Unlimited scalability"
                },
                {
                  icon: Settings,
                  title: "Advanced Customization",
                  description: "Need something specific? N8n's open architecture lets you create custom nodes and integrations tailored to your unique workflow needs.",
                  benefit: "Infinite customization"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                >
                  <PolygonCard className="h-full p-6" shimmer>
                    <div className="flex items-start space-x-4">
                      <HexagonIcon className="w-12 h-12 flex-shrink-0" color="purple" glow>
                        <feature.icon className="text-white" />
                      </HexagonIcon>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                        <div className="text-sm font-medium text-green-400 mb-3">{feature.benefit}</div>
                        <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </PolygonCard>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="py-20 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-cyan-600/20"
        >
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold chrome-text mb-6">
              Ready to Experience N8n Magic?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of creators who automated their success. Build your first workflow in under 2 minutes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link href="/builder">
                <ChromeButton variant="primary" className="text-xl px-12 py-6 w-full sm:w-auto">
                  <Rocket className="w-6 h-6 mr-3" />
                  Start Building Workflows
                  <ArrowRight className="w-6 h-6 ml-3" />
                </ChromeButton>
              </Link>
              <Link href="/automation-guide">
                <ChromeButton variant="secondary" className="text-xl px-12 py-6 w-full sm:w-auto">
                  <Play className="w-6 h-6 mr-3" />
                  See Creator Examples
                </ChromeButton>
              </Link>
            </div>

            <p className="text-sm text-gray-400">
              ✓ No credit card required  ✓ 10 free workflows  ✓ Export to any N8n instance
            </p>
          </div>
        </motion.section>
      </div>
    </>
  );
}