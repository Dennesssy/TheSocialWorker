import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { HexagonIcon, PolygonCard } from '@/components/polygon-card';
import { useToast } from '@/hooks/use-toast';
import { useMutation } from '@tanstack/react-query';
import { useEffect } from 'react';
import { setPageMetadata } from '@/lib/seo';
import { apiRequest } from '@/lib/queryClient';
import { 
  User, 
  Briefcase, 
  Target, 
  Zap, 
  ArrowRight,
  Sparkles,
  Trophy,
  Clock
} from 'lucide-react';

interface OnboardingQuestion {
  id: string;
  question: string;
  type: 'select' | 'multiselect' | 'text' | 'range';
  options?: string[];
  category: 'demographics' | 'expectations' | 'goals';
}

const questionPool: OnboardingQuestion[] = [
  // Demographics
  {
    id: 'role',
    question: 'What best describes your primary role?',
    type: 'select',
    options: [
      'YouTuber/Content Creator',
      'Music Producer/Artist',
      'Social Media Manager',
      'Small Business Owner',
      'Marketing Professional',
      'Freelancer',
      'Developer/Tech Professional',
      'Other'
    ],
    category: 'demographics'
  },
  {
    id: 'audience_size',
    question: 'What\'s your current audience size across all platforms?',
    type: 'select',
    options: [
      'Just starting (0-1K)',
      'Growing (1K-10K)',
      'Established (10K-100K)',
      'Large following (100K-1M)',
      'Influencer (1M+)'
    ],
    category: 'demographics'
  },
  {
    id: 'platforms',
    question: 'Which platforms do you primarily use? (Select all that apply)',
    type: 'multiselect',
    options: [
      'YouTube',
      'Instagram',
      'TikTok',
      'Twitter/X',
      'LinkedIn',
      'Facebook',
      'Twitch',
      'Discord',
      'Other'
    ],
    category: 'demographics'
  },
  {
    id: 'experience_level',
    question: 'How would you rate your automation experience?',
    type: 'select',
    options: [
      'Complete beginner',
      'Some basic knowledge',
      'Intermediate user',
      'Advanced user',
      'Expert/Professional'
    ],
    category: 'demographics'
  },
  
  // Expectations
  {
    id: 'time_to_value',
    question: 'How quickly do you expect to see results from automation?',
    type: 'select',
    options: [
      'Immediately',
      'Within a few days',
      'Within a week',
      'Within a month',
      'I\'m patient, quality over speed'
    ],
    category: 'expectations'
  },
  {
    id: 'complexity_preference',
    question: 'What\'s your preference for automation complexity?',
    type: 'select',
    options: [
      'Simple, one-click solutions',
      'Some customization options',
      'Moderate complexity is fine',
      'I love complex, powerful workflows',
      'Maximum control and customization'
    ],
    category: 'expectations'
  },
  {
    id: 'budget_range',
    question: 'What\'s your monthly budget for automation tools?',
    type: 'select',
    options: [
      'Free only',
      '$1-25/month',
      '$25-100/month',
      '$100-500/month',
      '$500+/month'
    ],
    category: 'expectations'
  },
  
  // Goals
  {
    id: 'top_automation_goal',
    question: 'What\'s your #1 automation goal?',
    type: 'select',
    options: [
      'Save time on repetitive tasks',
      'Increase content consistency',
      'Grow audience faster',
      'Improve content quality',
      'Better analytics and insights',
      'Monetize more effectively',
      'Scale operations'
    ],
    category: 'goals'
  },
  {
    id: 'content_type',
    question: 'What type of content do you create most?',
    type: 'select',
    options: [
      'Educational/Tutorial videos',
      'Entertainment content',
      'Music/Audio content',
      'Business/Professional content',
      'Gaming content',
      'Lifestyle/Vlog content',
      'News/Commentary',
      'Mixed content'
    ],
    category: 'goals'
  },
  {
    id: 'pain_points',
    question: 'What\'s your biggest content creation challenge?',
    type: 'select',
    options: [
      'Coming up with ideas consistently',
      'Managing multiple platforms',
      'Scheduling and timing posts',
      'Engaging with audience',
      'Analyzing performance',
      'Creating thumbnails/graphics',
      'Writing captions/descriptions',
      'Technical setup and editing'
    ],
    category: 'goals'
  }
];

export default function Onboarding() {
  useEffect(() => {
    setPageMetadata({
      title: 'Onboarding — Personalize Your Automation | N8n AI Studio',
      description: 'Answer a few questions so we can tailor workflow templates, tips, and recommendations to your content goals.',
    });
  }, []);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [selectedQuestions, setSelectedQuestions] = useState<OnboardingQuestion[]>([]);
  const { toast } = useToast();

  // Select random questions on component mount
  useState(() => {
    const demographics = questionPool.filter(q => q.category === 'demographics');
    const expectations = questionPool.filter(q => q.category === 'expectations');
    const goals = questionPool.filter(q => q.category === 'goals');
    
    const selected = [
      demographics[Math.floor(Math.random() * demographics.length)],
      demographics[Math.floor(Math.random() * demographics.length)],
      expectations[Math.floor(Math.random() * expectations.length)],
      goals[Math.floor(Math.random() * goals.length)],
      goals[Math.floor(Math.random() * goals.length)]
    ].filter((q, index, arr) => arr.findIndex(item => item.id === q.id) === index);
    
    setSelectedQuestions(selected.slice(0, 4)); // Ensure exactly 4 questions
  });

  const submitOnboarding = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest('POST', '/api/onboarding', data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Welcome aboard!",
        description: "Your preferences have been saved. Redirecting to your dashboard...",
      });
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 2000);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to save your preferences. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleAnswer = (questionId: string, answer: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleNext = () => {
    if (currentStep < selectedQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Submit onboarding data
      submitOnboarding.mutate({
        answers,
        completedAt: new Date().toISOString(),
        sessionId: `onboarding_${Date.now()}`
      });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentQuestion = selectedQuestions[currentStep];
  const isLastStep = currentStep === selectedQuestions.length - 1;
  const canProceed = currentQuestion && answers[currentQuestion.id];

  if (selectedQuestions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-300">Preparing your personalized experience...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm"
      >
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <HexagonIcon color="chrome" glow>
                <Sparkles className="text-white" />
              </HexagonIcon>
              <h1 className="text-2xl font-bold text-white">Get Started</h1>
            </div>
            
            {/* Progress */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">
                {currentStep + 1} of {selectedQuestions.length}
              </span>
              <div className="w-32 bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${((currentStep + 1) / selectedQuestions.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <PolygonCard className="glass-panel max-w-2xl mx-auto" shimmer>
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                {currentQuestion?.category === 'demographics' && (
                  <HexagonIcon color="blue" glow className="w-16 h-16">
                    <User className="text-white text-xl" />
                  </HexagonIcon>
                )}
                {currentQuestion?.category === 'expectations' && (
                  <HexagonIcon color="purple" glow className="w-16 h-16">
                    <Clock className="text-white text-xl" />
                  </HexagonIcon>
                )}
                {currentQuestion?.category === 'goals' && (
                  <HexagonIcon color="green" glow className="w-16 h-16">
                    <Target className="text-white text-xl" />
                  </HexagonIcon>
                )}
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-2">
                {currentQuestion?.question}
              </h2>
              
              <p className="text-gray-400">
                Help us personalize your N8n automation experience
              </p>
            </div>

            {/* Question Content */}
            <div className="space-y-4 mb-8">
              {currentQuestion?.type === 'select' && (
                <div className="grid gap-3">
                  {currentQuestion.options?.map((option, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => handleAnswer(currentQuestion.id, option)}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        answers[currentQuestion.id] === option
                          ? 'border-blue-500 bg-blue-500/20'
                          : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                      }`}
                    >
                      <span className="text-white">{option}</span>
                    </motion.button>
                  ))}
                </div>
              )}

              {currentQuestion?.type === 'multiselect' && (
                <div className="grid gap-3">
                  {currentQuestion.options?.map((option, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => {
                        const current = answers[currentQuestion.id] || [];
                        const updated = current.includes(option)
                          ? current.filter((item: string) => item !== option)
                          : [...current, option];
                        handleAnswer(currentQuestion.id, updated);
                      }}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        (answers[currentQuestion.id] || []).includes(option)
                          ? 'border-blue-500 bg-blue-500/20'
                          : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                      }`}
                    >
                      <span className="text-white">{option}</span>
                    </motion.button>
                  ))}
                </div>
              )}

              {currentQuestion?.type === 'text' && (
                <div>
                  <Input
                    placeholder="Type your answer here..."
                    value={answers[currentQuestion.id] || ''}
                    onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 0}
              >
                Previous
              </Button>
              
              <Button
                onClick={handleNext}
                disabled={!canProceed || submitOnboarding.isPending}
                className="min-w-[120px]"
              >
                {submitOnboarding.isPending ? (
                  'Saving...'
                ) : isLastStep ? (
                  'Complete Setup'
                ) : (
                  <>
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </PolygonCard>
        </motion.div>

        {/* Benefits Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <h3 className="text-xl font-semibold text-white mb-8">
            What you'll get after setup:
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gray-900/30 rounded-lg border border-gray-700">
              <Zap className="w-8 h-8 text-blue-400 mx-auto mb-3" />
              <h4 className="font-semibold text-white mb-2">Personalized Workflows</h4>
              <p className="text-sm text-gray-400">
                Custom N8n templates based on your specific needs and goals
              </p>
            </div>
            
            <div className="p-6 bg-gray-900/30 rounded-lg border border-gray-700">
              <Trophy className="w-8 h-8 text-green-400 mx-auto mb-3" />
              <h4 className="font-semibold text-white mb-2">Smart Recommendations</h4>
              <p className="text-sm text-gray-400">
                AI-powered suggestions for optimizing your automation strategy
              </p>
            </div>
            
            <div className="p-6 bg-gray-900/30 rounded-lg border border-gray-700">
              <Target className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              <h4 className="font-semibold text-white mb-2">Priority Support</h4>
              <p className="text-sm text-gray-400">
                Get help tailored to your experience level and use case
              </p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}