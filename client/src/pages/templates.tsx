import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { HexagonIcon, PolygonCard, ChromeButton } from '@/components/polygon-card';
import { useEffect } from 'react';
import { setPageMetadata } from '@/lib/seo';
import { Sparkles, Rocket, Cpu } from 'lucide-react';

const templates = [
  {
    id: 'yt-crosspost',
    name: 'YouTube → Instagram & TikTok',
    description: 'Auto-post your new YouTube video to Instagram and TikTok with platform-optimized captions and hashtags.',
    usage: 'Most popular',
  },
  {
    id: 'ai-reply',
    name: 'AI Comment Reply Assistant',
    description: 'Monitor comments across platforms and draft friendly replies using AI, ready for approval or auto-post.',
    usage: 'Saves 5+ hours/week',
  },
  {
    id: 'podcast-social',
    name: 'Podcast → Social Carousel',
    description: 'Transform a podcast episode into a multi-slide Instagram carousel and Twitter thread with highlights.',
    usage: 'Great for creators',
  },
];

export default function Templates() {
  useEffect(() => {
    setPageMetadata({
      title: 'Workflow Templates | N8n AI Studio',
      description: 'Launch-ready automation templates for content creators. Deploy in minutes and customize to your brand.',
      keywords: ['n8n templates','creator workflows','automation templates'],
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100">
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <HexagonIcon className="w-10 h-10" color="chrome" glow>
              <Cpu className="text-white" />
            </HexagonIcon>
            <h1 className="text-xl font-bold chrome-text">Templates</h1>
          </div>
          <Link href="/builder"><ChromeButton variant="primary">Open Builder</ChromeButton></Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold chrome-text mb-4">Launch Faster with Proven Workflows</h2>
          <p className="text-gray-300">Pick a template, customize, and deploy to your N8n in minutes.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {templates.map((tpl, idx) => (
            <motion.div key={tpl.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * idx }}>
              <PolygonCard className="h-full p-6" shimmer animate>
                <div className="flex items-center space-x-3 mb-4">
                  <HexagonIcon className="w-10 h-10" color="blue" glow>
                    <Sparkles className="text-white" />
                  </HexagonIcon>
                  <div>
                    <h3 className="text-white font-semibold">{tpl.name}</h3>
                    <div className="text-xs text-green-400">{tpl.usage}</div>
                  </div>
                </div>
                <p className="text-gray-300 mb-6">{tpl.description}</p>
                <div className="flex justify-between items-center">
                  <Link href={`/builder`}>
                    <ChromeButton variant="accent" className="text-sm">
                      <Rocket className="w-4 h-4 mr-2" /> Use Template
                    </ChromeButton>
                  </Link>
                  <Link href={`/automation-guide`} className="text-blue-300 text-sm">See how it works</Link>
                </div>
              </PolygonCard>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}


