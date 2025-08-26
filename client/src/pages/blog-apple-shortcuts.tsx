import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowRight, 
  Smartphone,
  Zap,
  Download,
  Play,
  Share2,
  Camera,
  Music,
  MessageSquare,
  Instagram,
  Twitter,
  Youtube
} from 'lucide-react';
import { Link } from 'wouter';
import { CentralNavigation } from '@/components/central-navigation';
import { useEffect } from 'react';
import { setPageMetadata } from '@/lib/seo';
import { Button } from '@/components/ui/button';

const shortcutExamples = [
  {
    name: "Instant Story Creator",
    description: "Record video, add music, and post to Instagram Stories in one tap",
    icon: Instagram,
    steps: [
      "Tap shortcut to start recording",
      "Choose background music from library", 
      "Auto-add captions with AI transcription",
      "Apply trending filters and effects",
      "Post directly to Instagram Stories"
    ],
    timesSaved: "15 minutes → 30 seconds",
    downloads: "2.3K+"
  },
  {
    name: "Tweet Thread Builder",
    description: "Convert voice memos into engaging Twitter threads automatically",
    icon: Twitter,
    steps: [
      "Record your thoughts as voice memo",
      "AI transcribes and segments into tweets",
      "Auto-generates relevant hashtags",
      "Formats for optimal readability",
      "Schedule or post thread immediately"
    ],
    timesSaved: "20 minutes → 2 minutes",
    downloads: "1.8K+"
  },
  {
    name: "YouTube Scheduler Pro",
    description: "Upload videos with auto-generated titles, descriptions, and thumbnails",
    icon: Youtube,
    steps: [
      "Select video from camera roll",
      "AI analyzes content for keywords",
      "Generates SEO-optimized title and description",
      "Creates custom thumbnail with branding",
      "Schedules upload for optimal time"
    ],
    timesSaved: "45 minutes → 5 minutes",
    downloads: "3.1K+"
  },
  {
    name: "Cross-Platform Share",
    description: "Post the same content across all social platforms with platform-specific optimization",
    icon: Share2,
    steps: [
      "Create content in preferred app",
      "Select platforms for distribution",
      "Auto-resize for each platform's specs",
      "Customize captions per platform",
      "Post simultaneously or schedule"
    ],
    timesSaved: "30 minutes → 1 minute",
    downloads: "4.2K+"
  }
];

const integrationSteps = [
  {
    title: "Install Apple Shortcuts",
    description: "Download the Shortcuts app from the App Store if you don't have it",
    icon: Download
  },
  {
    title: "Import Creator Shortcuts",
    description: "Tap our custom shortcut links to add them to your Shortcuts library",
    icon: Smartphone
  },
  {
    title: "Connect Your Apps",
    description: "Grant permissions for Instagram, Twitter, YouTube, and other social apps",
    icon: Share2
  },
  {
    title: "Customize & Automate",
    description: "Modify shortcuts for your brand and set up automation triggers",
    icon: Zap
  }
];

export default function BlogAppleShortcuts() {
  useEffect(() => {
    setPageMetadata({
      title: 'Automate Content with Apple Shortcuts | Creator Guide',
      description: 'Turn your iPhone into a content automation powerhouse. Essential Apple Shortcuts for posting, editing, and scheduling.',
      keywords: ['apple shortcuts','ios automation','creator tools','social media automation'],
      ogTitle: 'Apple Shortcuts for Creators',
      ogDescription: 'One-tap content automation across platforms using iOS Shortcuts.',
    });
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100">
      <CentralNavigation />
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* SEO Optimized Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-blue-600/20 border border-blue-500/30 rounded-full px-4 py-2 mb-6"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Smartphone className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">Apple Shortcuts Guide</span>
          </motion.div>
          
          <h1 className="text-5xl font-bold mb-6 chrome-text">
            Automate Your Content with Apple Shortcuts
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Discover powerful Apple Shortcuts that transform your iPhone into a content creation powerhouse. 
            Automate posting, editing, and scheduling across all social media platforms with simple taps.
          </p>
          
          {/* Article Meta */}
          <div className="flex items-center justify-center space-x-6 mt-8 text-gray-400">
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Automation Expert</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>December 2024</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>12 min read</span>
            </div>
          </div>
        </motion.header>

        {/* Introduction */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <div className="prose prose-lg prose-invert max-w-none">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Content creators spend countless hours on repetitive tasks—resizing images, writing captions, 
              scheduling posts, and managing multiple social media platforms. What if you could automate 
              90% of these tasks with just a few taps on your iPhone?
            </p>
            
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Apple Shortcuts is a powerful automation tool that's already on your device, waiting to 
              transform how you create and distribute content. With the right shortcuts, you can go from 
              idea to published content across all platforms in under a minute.
            </p>

            <div className="bg-blue-600/20 border border-blue-500/30 rounded-xl p-6 mb-8">
              <h3 className="text-xl font-semibold text-blue-300 mb-3">
                📱 What You'll Learn
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li>• 4 powerful shortcuts that save hours of manual work</li>
                <li>• Step-by-step setup instructions with screenshots</li>
                <li>• Advanced customization for your specific workflow</li>
                <li>• Integration with popular social media platforms</li>
                <li>• Pro tips from successful content creators</li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Shortcut Examples */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center chrome-text">
            Essential Creator Shortcuts
          </h2>
          
          <div className="space-y-8">
            {shortcutExamples.map((shortcut, index) => (
              <motion.div
                key={shortcut.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="bg-gray-800/50 border border-gray-700 rounded-xl p-6"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <shortcut.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-white mb-2">
                      {shortcut.name}
                    </h3>
                    <p className="text-gray-300 mb-4">
                      {shortcut.description}
                    </p>
                    <div className="flex items-center space-x-6 text-sm">
                      <span className="flex items-center space-x-2 text-green-400">
                        <Clock className="w-4 h-4" />
                        <span>{shortcut.timesSaved}</span>
                      </span>
                      <span className="flex items-center space-x-2 text-blue-400">
                        <Download className="w-4 h-4" />
                        <span>{shortcut.downloads} downloads</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-medium text-white mb-3">How it works:</h4>
                    <ol className="space-y-2">
                      {shortcut.steps.map((step, stepIndex) => (
                        <li key={stepIndex} className="flex items-start space-x-3 text-gray-300">
                          <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                            {stepIndex + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  
                  <div className="flex flex-col justify-center">
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white mb-3">
                      <Download className="w-4 h-4 mr-2" />
                      Get This Shortcut
                    </Button>
                    <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                      <Play className="w-4 h-4 mr-2" />
                      Watch Demo
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Setup Guide */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center chrome-text">
            Quick Setup Guide
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {integrationSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                className="bg-gradient-to-br from-gray-800/50 to-gray-700/30 border border-gray-600 rounded-xl p-6"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-300">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Advanced Tips */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center chrome-text">
            Pro Creator Tips
          </h2>
          
          <div className="prose prose-lg prose-invert max-w-none">
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-8">
              <h3 className="text-xl font-semibold text-green-300 mb-4">
                💡 Automation Triggers
              </h3>
              <p className="text-gray-300 mb-4">
                Set up location-based triggers so your shortcuts run automatically. For example, 
                when you arrive at a studio or specific location, your phone can automatically 
                prepare your content creation workspace.
              </p>
            </div>

            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-8">
              <h3 className="text-xl font-semibold text-blue-300 mb-4">
                🎨 Brand Consistency
              </h3>
              <p className="text-gray-300 mb-4">
                Customize shortcuts to automatically apply your brand colors, fonts, and watermarks. 
                Create templates that ensure every piece of content maintains your visual identity 
                across all platforms.
              </p>
            </div>

            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-8">
              <h3 className="text-xl font-semibold text-purple-300 mb-4">
                📊 Analytics Integration
              </h3>
              <p className="text-gray-300 mb-4">
                Build shortcuts that automatically track your content performance by logging 
                post details to a Numbers spreadsheet or Notion database. Monitor which 
                automated posts perform best.
              </p>
            </div>

            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-orange-300 mb-4">
                🔄 Workflow Chaining
              </h3>
              <p className="text-gray-300">
                Connect multiple shortcuts together to create powerful workflows. For example, 
                chain the "Record → Edit → Post" process so completing one step automatically 
                triggers the next.
              </p>
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center bg-gradient-to-r from-green-600/20 to-blue-600/20 border border-green-500/30 rounded-xl p-8"
        >
          <h2 className="text-3xl font-bold mb-4 chrome-text">
            Ready to Automate Your Content Creation?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Download our complete collection of creator shortcuts and transform your iPhone 
            into the ultimate content automation tool. Join 10,000+ creators already saving 
            hours every week.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-3">
              <Download className="w-5 h-5 mr-2" />
              Download All Shortcuts
            </Button>
            <Link href="/builder">
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 px-8 py-3">
                Build N8n Workflows
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          <p className="text-sm text-gray-400 mt-6">
            Compatible with iOS 15+ • Works with all major social media apps
          </p>
        </motion.section>

        {/* SEO Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p className="mb-4">
            Automate your content creation workflow with powerful Apple Shortcuts. 
            Save time on Instagram, Twitter, YouTube, and TikTok posting with one-tap automation.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span>Apple Shortcuts</span>
            <span>•</span>
            <span>Content Automation</span>
            <span>•</span>
            <span>Social Media Tools</span>
            <span>•</span>
            <span>iOS Automation</span>
            <span>•</span>
            <span>Creator Productivity</span>
          </div>
        </footer>
      </main>
    </div>
  );
}