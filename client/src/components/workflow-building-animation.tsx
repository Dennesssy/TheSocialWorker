import { motion, AnimatePresence } from "framer-motion";
import { Bot, Zap, Share2, Target, BarChart3, MessageSquare } from "lucide-react";

interface WorkflowBuildingAnimationProps {
  isBuilding: boolean;
  currentStep: string;
  progress: number;
}

export function WorkflowBuildingAnimation({ 
  isBuilding, 
  currentStep, 
  progress 
}: WorkflowBuildingAnimationProps) {
  const buildingSteps = [
    { icon: Bot, text: "Analyzing your automation needs", color: "text-blue-400" },
    { icon: Target, text: "Selecting optimal N8n nodes", color: "text-purple-400" },
    { icon: Share2, text: "Connecting social media APIs", color: "text-green-400" },
    { icon: MessageSquare, text: "Configuring AI content generation", color: "text-cyan-400" },
    { icon: BarChart3, text: "Setting up analytics tracking", color: "text-orange-400" },
    { icon: Zap, text: "Optimizing workflow efficiency", color: "text-yellow-400" }
  ];

  const currentStepIndex = buildingSteps.findIndex(step => 
    step.text.toLowerCase().includes(currentStep.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isBuilding && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-gray-900/90 border border-gray-700 rounded-2xl p-8 max-w-md w-full mx-4"
          >
            {/* Header */}
            <div className="text-center mb-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center"
              >
                <Bot className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Building Your Workflow
              </h3>
              <p className="text-gray-400 text-sm">
                AI is crafting your social media automation
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-400">Progress</span>
                <span className="text-sm text-blue-400">{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                />
              </div>
            </div>

            {/* Building Steps */}
            <div className="space-y-4">
              {buildingSteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === currentStepIndex;
                const isCompleted = index < currentStepIndex;
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ 
                      opacity: isActive || isCompleted ? 1 : 0.5,
                      x: 0 
                    }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 ${
                      isActive ? 'bg-gray-800/50 border border-gray-700' : ''
                    }`}
                  >
                    <motion.div
                      animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 1, repeat: Infinity }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isCompleted 
                          ? 'bg-green-500/20 text-green-400' 
                          : isActive 
                            ? 'bg-blue-500/20 text-blue-400' 
                            : 'bg-gray-800 text-gray-500'
                      }`}
                    >
                      {isCompleted ? (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-3 h-3 bg-green-400 rounded-full"
                        />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </motion.div>
                    
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${
                        isCompleted 
                          ? 'text-green-400' 
                          : isActive 
                            ? 'text-white' 
                            : 'text-gray-400'
                      }`}>
                        {step.text}
                      </p>
                    </div>

                    {isActive && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full"
                      />
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Floating bits animation */}
            <div className="absolute inset-0 pointer-events-none">
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ 
                    opacity: 0,
                    scale: 0,
                    x: Math.random() * 400,
                    y: Math.random() * 400
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    x: Math.random() * 400,
                    y: Math.random() * 400
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "easeInOut"
                  }}
                  className="absolute w-1 h-1 bg-blue-400 rounded-full"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function WorkflowGenerationIndicator({ 
  isGenerating, 
  currentPhase = "Initializing" 
}: { 
  isGenerating: boolean; 
  currentPhase?: string; 
}) {
  return (
    <AnimatePresence>
      {isGenerating && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="flex items-center space-x-3 p-4 bg-gray-900/80 border border-gray-700 rounded-lg"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center"
          >
            <Bot className="w-3 h-3 text-white" />
          </motion.div>
          
          <div className="flex-1">
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-sm text-gray-300 font-medium"
            >
              {currentPhase}...
            </motion.p>
          </div>
          
          <div className="flex space-x-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ 
                  opacity: [0.3, 1, 0.3],
                  scale: [0.8, 1.2, 0.8]
                }}
                transition={{ 
                  duration: 1, 
                  repeat: Infinity,
                  delay: i * 0.2
                }}
                className="w-2 h-2 bg-blue-400 rounded-full"
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}