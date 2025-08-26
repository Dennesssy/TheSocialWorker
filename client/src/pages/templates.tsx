import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CentralNavigation } from '@/components/central-navigation';
import { WorkflowTemplates } from '@/components/workflow-templates';
import { HexagonIcon } from '@/components/polygon-card';
import { setPageMetadata } from '@/lib/seo';
import { 
  Lightbulb,
  Sparkles,
  Target,
  TrendingUp
} from 'lucide-react';

export default function Templates() {
  useEffect(() => {
    setPageMetadata({
      title: 'N8n Workflow Templates | AI-Powered Automation Templates',
      description: 'Browse hundreds of ready-to-use N8n workflow templates for content creators, social media automation, analytics, and more. Start automating in minutes.',
      keywords: [
        'n8n templates',
        'workflow templates',
        'automation templates',
        'content creator workflows',
        'social media automation'
      ],
    });
  }, []);

  const stats = [
    { icon: Lightbulb, label: 'Templates', value: '50+', color: 'blue' },
    { icon: Target, label: 'Categories', value: '5', color: 'green' },
    { icon: TrendingUp, label: 'Success Rate', value: '98%', color: 'purple' },
    { icon: Sparkles, label: 'AI-Generated', value: '100%', color: 'cyan' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100">
      <CentralNavigation />
      
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl font-bold text-white mb-4"
            >
              Workflow Templates
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-gray-300 max-w-3xl mx-auto"
            >
              Ready-to-use N8n workflows designed by AI for content creators, music producers, 
              and digital professionals. Get started in minutes, not hours.
            </motion.p>
          </div>

          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-2">
                  <HexagonIcon className="w-12 h-12" color={stat.color as any} glow>
                    <stat.icon className="text-white" />
                  </HexagonIcon>
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <WorkflowTemplates 
          showAllTemplates={true}
          onSelectTemplate={(template) => {
            // Navigate to workflow builder with template pre-selected
            window.location.href = `/builder?template=${template.id}`;
          }}
        />
      </main>
    </div>
  );
}