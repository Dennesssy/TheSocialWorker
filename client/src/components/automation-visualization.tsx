import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { 
  Music, 
  Twitter, 
  Calendar, 
  Zap, 
  ArrowRight, 
  DollarSign,
  Clock,
  Sparkles
} from 'lucide-react';
import { HexagonIcon, PolygonCard } from './polygon-card';

interface Bubble {
  id: string;
  x: number;
  y: number;
  size: number;
  color: string;
  icon: React.ComponentType;
  label: string;
  delay: number;
}

export function AutomationVisualization() {
  const [activeStep, setActiveStep] = useState(0);
  const [tracePaths, setTracePaths] = useState<string[]>([]);

  const bubbles: Bubble[] = [
    { 
      id: 'audio', 
      x: 10, 
      y: 50, 
      size: 80, 
      color: 'from-purple-500 to-pink-500', 
      icon: Music, 
      label: 'New Audio',
      delay: 0
    },
    { 
      id: 'ai', 
      x: 35, 
      y: 30, 
      size: 60, 
      color: 'from-blue-500 to-cyan-500', 
      icon: Sparkles, 
      label: 'GPT-4.1 Nano',
      delay: 1
    },
    { 
      id: 'schedule', 
      x: 60, 
      y: 60, 
      size: 70, 
      color: 'from-green-500 to-emerald-500', 
      icon: Calendar, 
      label: 'Schedule',
      delay: 2
    },
    { 
      id: 'twitter1', 
      x: 85, 
      y: 20, 
      size: 65, 
      color: 'from-cyan-500 to-blue-600', 
      icon: Twitter, 
      label: 'Tweet 1',
      delay: 3
    },
    { 
      id: 'twitter2', 
      x: 85, 
      y: 80, 
      size: 65, 
      color: 'from-cyan-500 to-blue-600', 
      icon: Twitter, 
      label: 'Tweet 2',
      delay: 4
    }
  ];

  const connections = [
    { from: 'audio', to: 'ai', path: 'M 15 50 Q 25 40 35 35' },
    { from: 'ai', to: 'schedule', path: 'M 40 35 Q 50 45 55 60' },
    { from: 'schedule', to: 'twitter1', path: 'M 65 55 Q 75 35 80 25' },
    { from: 'schedule', to: 'twitter2', path: 'M 65 65 Q 75 75 80 80' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % (bubbles.length + 1));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const newPaths: string[] = [];
    connections.forEach((conn, index) => {
      if (index < activeStep) {
        newPaths.push(conn.path);
      }
    });
    setTracePaths(newPaths);
  }, [activeStep]);

  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden border border-gray-700">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* SVG for connection paths */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="traceGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(96, 165, 250, 0.8)" />
            <stop offset="100%" stopColor="rgba(167, 243, 208, 0.8)" />
          </linearGradient>
        </defs>
        
        {tracePaths.map((path, index) => (
          <motion.path
            key={index}
            d={path}
            stroke="url(#traceGradient)"
            strokeWidth="0.5"
            strokeDasharray="2 1"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1, delay: index * 0.5 }}
          />
        ))}
      </svg>

      {/* Floating Bubbles */}
      {bubbles.map((bubble, index) => {
        const isActive = index <= activeStep;
        const IconComponent = bubble.icon;
        
        return (
          <motion.div
            key={bubble.id}
            className="absolute"
            style={{
              left: `${bubble.x}%`,
              top: `${bubble.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
            initial={{ scale: 0, opacity: 0, rotateY: 180 }}
            animate={{ 
              scale: isActive ? 1 : 0.3, 
              opacity: isActive ? 1 : 0.4,
              rotateY: isActive ? 0 : 180,
              y: isActive ? [0, -10, 0] : 0
            }}
            transition={{ 
              duration: 0.8, 
              delay: bubble.delay * 0.5,
              y: { repeat: Infinity, duration: 3, ease: "easeInOut" }
            }}
          >
            <div 
              className={`
                relative rounded-full bg-gradient-to-br ${bubble.color} 
                shadow-2xl backdrop-blur-sm border border-white/20
                flex items-center justify-center
              `}
              style={{ width: bubble.size, height: bubble.size }}
            >
              {/* Glass effect */}
              <div className="absolute inset-2 rounded-full bg-white/10 backdrop-blur-sm" />
              
              {/* Icon */}
              <IconComponent className="relative z-10 text-white" size={bubble.size * 0.3} />
              
              {/* Glow effect */}
              <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${bubble.color} blur-lg opacity-50 -z-10`} />
            </div>
            
            {/* Label */}
            <motion.div
              className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 text-xs text-white text-center whitespace-nowrap bg-gray-900/80 px-2 py-1 rounded backdrop-blur-sm"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: isActive ? 1 : 0.6, y: 0 }}
              transition={{ delay: bubble.delay * 0.5 + 0.3 }}
            >
              {bubble.label}
            </motion.div>
          </motion.div>
        );
      })}

      {/* Data Particles */}
      {tracePaths.map((_, pathIndex) => (
        <motion.div
          key={`particle-${pathIndex}`}
          className="absolute w-2 h-2 bg-blue-400 rounded-full"
          initial={{ scale: 0 }}
          animate={{ 
            scale: [0, 1, 0],
            x: [0, 100, 200],
            y: [0, -20, 40]
          }}
          transition={{ 
            duration: 2, 
            delay: pathIndex * 0.5 + 1,
            repeat: Infinity,
            repeatDelay: 3
          }}
          style={{
            left: `${bubbles[pathIndex]?.x || 0}%`,
            top: `${bubbles[pathIndex]?.y || 0}%`
          }}
        />
      ))}

      {/* Step Indicator */}
      <div className="absolute bottom-4 left-4 text-xs text-gray-300">
        Step {Math.min(activeStep + 1, bubbles.length)} of {bubbles.length}
      </div>
    </div>
  );
}

export function AutomationCostCalculator() {
  const [duration, setDuration] = useState(7); // days
  const [postsPerDay, setPostsPerDay] = useState(2);
  
  // GPT-4.1 Nano pricing: $0.0003 per 1K input tokens, $0.0012 per 1K output tokens
  const inputTokensPerPost = 150; // tokens to process audio metadata and generate tweet
  const outputTokensPerPost = 50; // tokens for generated tweet text
  
  const totalPosts = duration * postsPerDay;
  const totalInputTokens = totalPosts * inputTokensPerPost;
  const totalOutputTokens = totalPosts * outputTokensPerPost;
  
  const inputCost = (totalInputTokens / 1000) * 0.0003;
  const outputCost = (totalOutputTokens / 1000) * 0.0012;
  const totalAICost = inputCost + outputCost;
  
  // Platform costs (estimated)
  const platformCost = 0.01; // minimal platform usage
  const totalCost = totalAICost + platformCost;

  return (
    <PolygonCard className="p-6">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center">
        <DollarSign className="w-5 h-5 mr-2 text-green-400" />
        Automation Cost Calculator
      </h3>
      
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm text-gray-300 mb-2">Duration (days)</label>
          <input
            type="range"
            min="1"
            max="30"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-blue-400">{duration} days</span>
        </div>
        
        <div>
          <label className="block text-sm text-gray-300 mb-2">Posts per day</label>
          <input
            type="range"
            min="1"
            max="10"
            value={postsPerDay}
            onChange={(e) => setPostsPerDay(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm text-blue-400">{postsPerDay} posts/day</span>
        </div>
      </div>

      <div className="bg-gray-800/50 rounded-lg p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-300">Total Posts:</span>
          <span className="text-white">{totalPosts}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-300">GPT-4.1 Nano Cost:</span>
          <span className="text-green-400">${totalAICost.toFixed(4)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-300">Platform Cost:</span>
          <span className="text-blue-400">${platformCost.toFixed(3)}</span>
        </div>
        <div className="border-t border-gray-600 pt-2 flex justify-between font-bold">
          <span className="text-white">Total Cost:</span>
          <span className="text-cyan-400">${totalCost.toFixed(3)}</span>
        </div>
        
        <div className="text-xs text-gray-400 mt-2">
          💡 Using GPT-4.1 Nano keeps costs ultra-low while maintaining quality
        </div>
      </div>
    </PolygonCard>
  );
}