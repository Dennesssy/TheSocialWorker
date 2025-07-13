import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Instagram, 
  Twitter, 
  Youtube, 
  Music, 
  Calendar,
  Zap,
  Share2,
  TrendingUp,
  MessageCircle,
  Heart,
  Users
} from 'lucide-react';

interface WorkflowStep {
  id: string;
  title: string;
  icon: React.ComponentType;
  description: string;
  position: { x: number; y: number };
  color: string;
  delay: number;
}

const workflowExamples = [
  {
    name: "Music Distribution Automation",
    description: "Automatically post new tracks across all social platforms",
    steps: [
      {
        id: "upload",
        title: "Upload Track",
        icon: Music,
        description: "New music uploaded to SoundCloud",
        position: { x: 20, y: 50 },
        color: "from-orange-500 to-red-500",
        delay: 0
      },
      {
        id: "ai-generate",
        title: "AI Content",
        icon: Zap,
        description: "Generate captions and hashtags",
        position: { x: 40, y: 30 },
        color: "from-blue-500 to-cyan-500",
        delay: 0.5
      },
      {
        id: "schedule",
        title: "Schedule Posts",
        icon: Calendar,
        description: "Optimal timing for each platform",
        position: { x: 60, y: 50 },
        color: "from-purple-500 to-pink-500",
        delay: 1
      },
      {
        id: "post-instagram",
        title: "Instagram",
        icon: Instagram,
        description: "Post with visual optimization",
        position: { x: 80, y: 20 },
        color: "from-pink-500 to-rose-500",
        delay: 1.5
      },
      {
        id: "post-twitter",
        title: "Twitter",
        icon: Twitter,
        description: "Share with trending hashtags",
        position: { x: 80, y: 50 },
        color: "from-sky-500 to-blue-500",
        delay: 1.7
      },
      {
        id: "post-youtube",
        title: "YouTube",
        icon: Youtube,
        description: "Community post with preview",
        position: { x: 80, y: 80 },
        color: "from-red-500 to-red-600",
        delay: 1.9
      }
    ]
  },
  {
    name: "Engagement Automation",
    description: "Automatically respond to comments and track growth",
    steps: [
      {
        id: "monitor",
        title: "Monitor",
        icon: Users,
        description: "Track mentions and comments",
        position: { x: 20, y: 50 },
        color: "from-green-500 to-emerald-500",
        delay: 0
      },
      {
        id: "analyze",
        title: "AI Analysis",
        icon: TrendingUp,
        description: "Sentiment and response analysis",
        position: { x: 40, y: 30 },
        color: "from-blue-500 to-indigo-500",
        delay: 0.5
      },
      {
        id: "respond",
        title: "Auto Reply",
        icon: MessageCircle,
        description: "Intelligent response generation",
        position: { x: 60, y: 50 },
        color: "from-purple-500 to-violet-500",
        delay: 1
      },
      {
        id: "engage",
        title: "Engage",
        icon: Heart,
        description: "Like and share relevant content",
        position: { x: 80, y: 20 },
        color: "from-pink-500 to-rose-500",
        delay: 1.5
      },
      {
        id: "report",
        title: "Analytics",
        icon: TrendingUp,
        description: "Growth metrics and insights",
        position: { x: 80, y: 80 },
        color: "from-orange-500 to-amber-500",
        delay: 2
      }
    ]
  },
  {
    name: "Content Repurposing",
    description: "Transform one piece of content for multiple platforms",
    steps: [
      {
        id: "source",
        title: "Original Content",
        icon: Youtube,
        description: "YouTube video uploaded",
        position: { x: 20, y: 50 },
        color: "from-red-500 to-red-600",
        delay: 0
      },
      {
        id: "extract",
        title: "AI Extract",
        icon: Zap,
        description: "Key moments and quotes",
        position: { x: 40, y: 30 },
        color: "from-blue-500 to-cyan-500",
        delay: 0.5
      },
      {
        id: "format",
        title: "Format Content",
        icon: Share2,
        description: "Adapt for each platform",
        position: { x: 60, y: 50 },
        color: "from-purple-500 to-pink-500",
        delay: 1
      },
      {
        id: "post-ig",
        title: "Instagram Story",
        icon: Instagram,
        description: "Short clips with captions",
        position: { x: 80, y: 20 },
        color: "from-pink-500 to-rose-500",
        delay: 1.5
      },
      {
        id: "post-twitter",
        title: "Twitter Thread",
        icon: Twitter,
        description: "Key quotes as thread",
        position: { x: 80, y: 50 },
        color: "from-sky-500 to-blue-500",
        delay: 1.7
      },
      {
        id: "post-linkedin",
        title: "LinkedIn Post",
        icon: Users,
        description: "Professional insights",
        position: { x: 80, y: 80 },
        color: "from-blue-600 to-indigo-600",
        delay: 1.9
      }
    ]
  }
];

export function AnimatedWorkflowCanvas() {
  const [currentWorkflow, setCurrentWorkflow] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    
    const timer = setInterval(() => {
      setCurrentWorkflow((prev) => (prev + 1) % workflowExamples.length);
    }, 8000); // Change workflow every 8 seconds

    return () => clearInterval(timer);
  }, [isPlaying]);

  const currentExample = workflowExamples[currentWorkflow];

  return (
    <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(96,165,250,0.15)_1px,transparent_0)] [background-size:50px_50px]" />
      
      {/* Workflow Animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentWorkflow}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.2 }}
          transition={{ duration: 1 }}
          className="relative w-full h-full"
        >
          {/* Workflow Title */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="absolute top-10 left-1/2 transform -translate-x-1/2 text-center z-10"
          >
            <h3 className="text-2xl font-bold text-blue-300 mb-2">
              {currentExample.name}
            </h3>
            <p className="text-gray-400 text-sm max-w-md">
              {currentExample.description}
            </p>
          </motion.div>

          {/* Workflow Steps */}
          {currentExample.steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                delay: step.delay + 0.5, 
                duration: 0.6,
                type: "spring",
                bounce: 0.4 
              }}
              className="absolute"
              style={{
                left: `${step.position.x}%`,
                top: `${step.position.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <div className="group relative">
                {/* Node */}
                <motion.div
                  className={`
                    w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} 
                    flex items-center justify-center shadow-lg
                    border border-white/20 backdrop-blur-sm
                  `}
                  whileHover={{ scale: 1.1 }}
                  animate={{ 
                    y: [0, -10, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    y: { duration: 3, repeat: Infinity, delay: step.delay },
                    scale: { duration: 2, repeat: Infinity, delay: step.delay + 1 }
                  }}
                >
                  <step.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Label */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: step.delay + 1 }}
                  className="absolute top-full mt-3 left-1/2 transform -translate-x-1/2 text-center min-w-max"
                >
                  <div className="text-sm font-medium text-blue-200 mb-1">
                    {step.title}
                  </div>
                  <div className="text-xs text-gray-400 max-w-32">
                    {step.description}
                  </div>
                </motion.div>

                {/* Pulse Animation */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} opacity-30`}
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.1, 0.3]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    delay: step.delay + 0.5 
                  }}
                />
              </div>
            </motion.div>
          ))}

          {/* Connecting Lines */}
          <svg className="absolute inset-0 w-full h-full">
            {currentExample.steps.slice(0, -1).map((step, index) => {
              const nextStep = currentExample.steps[index + 1];
              return (
                <motion.line
                  key={`${step.id}-${nextStep.id}`}
                  x1={`${step.position.x}%`}
                  y1={`${step.position.y}%`}
                  x2={`${nextStep.position.x}%`}
                  y2={`${nextStep.position.y}%`}
                  stroke="url(#gradient)"
                  strokeWidth="2"
                  strokeDasharray="8,4"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.6 }}
                  transition={{ 
                    delay: step.delay + 1.5, 
                    duration: 0.8,
                    ease: "easeInOut"
                  }}
                />
              );
            })}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.4" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      </AnimatePresence>

      {/* Workflow Indicators */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {workflowExamples.map((_, index) => (
          <motion.button
            key={index}
            className={`
              w-3 h-3 rounded-full transition-all duration-300
              ${index === currentWorkflow 
                ? 'bg-blue-400 scale-125' 
                : 'bg-gray-600 hover:bg-gray-500'
              }
            `}
            onClick={() => setCurrentWorkflow(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>

      {/* Pause/Play Button */}
      <motion.button
        className="absolute bottom-10 right-10 w-12 h-12 bg-gray-800/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-300 hover:text-white transition-colors"
        onClick={() => setIsPlaying(!isPlaying)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isPlaying ? (
          <div className="flex space-x-1">
            <div className="w-1 h-4 bg-current rounded" />
            <div className="w-1 h-4 bg-current rounded" />
          </div>
        ) : (
          <div className="w-0 h-0 border-l-4 border-l-current border-y-2 border-y-transparent ml-1" />
        )}
      </motion.button>
    </div>
  );
}