import { useState, useEffect } from 'react';
import { setPageMetadata } from '@/lib/seo';
import { useParams } from 'wouter';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { PolygonCard, HexagonIcon, ChromeButton } from '@/components/polygon-card';
import { CentralNavigation } from '@/components/central-navigation';
import { SocialAuth } from '@/components/social-auth';
import { WorkflowTemplates } from '@/components/workflow-templates';
import { ModernChatAssistant } from '@/components/modern-chat-assistant';
import { WorkflowCanvas } from '@/components/workflow-canvas';
import { ConfigurationPanel } from '@/components/configuration-panel';
import { TestingPanel } from '@/components/testing-panel';
import { DeploymentPipeline } from '@/components/deployment-pipeline';
import { WorkflowBuildingAnimation } from '@/components/workflow-building-animation';
import { N8nExport } from '@/components/n8n-export';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { popularTemplates, generatePromptSuggestions } from '@/lib/workflow-utils';
import { 
  Box, 
  Wand2, 
  Lightbulb, 
  Video, 
  TrendingUp, 
  MessageSquare, 
  Twitter, 
  Github, 
  MessageCircle,
  LogIn,
  Rocket,
  Sparkles,
  Cpu,
  Zap,
  Shield
} from 'lucide-react';
import type { Workflow, WorkflowNode } from '@shared/schema';

export default function WorkflowBuilder() {
  useEffect(() => {
    setPageMetadata({
      title: 'AI Workflow Builder | N8n AI Studio',
      description: 'Describe what you want to automate and generate a complete N8n workflow with AI. Build, test, and deploy in minutes.',
      keywords: ['n8n workflow builder','ai automation','generate workflow'],
    });
  }, []);
  const { id } = useParams<{ id?: string }>();
  const [prompt, setPrompt] = useState('');
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null);
  const [typewriterText, setTypewriterText] = useState('');
  const [isBuilding, setIsBuilding] = useState(false);
  const [buildingStep, setBuildingStep] = useState('');
  const [buildingProgress, setBuildingProgress] = useState(0);
  const [currentWorkflowId, setCurrentWorkflowId] = useState<number | null>(
    id ? parseInt(id) : null
  );
  const [showSocialAuth, setShowSocialAuth] = useState(false);
  const [socialCredentials, setSocialCredentials] = useState([]);
  const [activeTab, setActiveTab] = useState('build'); // build, config, test, deploy, auth
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Get random prompt suggestion
  const [promptSuggestion] = useState(() => {
    const suggestions = generatePromptSuggestions();
    return suggestions[Math.floor(Math.random() * suggestions.length)];
  });

  // Typewriter animation effect
  useEffect(() => {
    const targetText = "What would you like to automate daily";
    let currentIndex = 0;
    
    const typewriterInterval = setInterval(() => {
      if (currentIndex <= targetText.length) {
        setTypewriterText(targetText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typewriterInterval);
        // Reset and restart after a pause
        setTimeout(() => {
          currentIndex = 0;
          setTypewriterText('');
        }, 3000);
      }
    }, 100);

    return () => clearInterval(typewriterInterval);
  }, []);

  const { data: workflow } = useQuery({
    queryKey: [`/api/workflows/${currentWorkflowId}`],
    enabled: !!currentWorkflowId,
  });

  const { data: workflowNodes } = useQuery({
    queryKey: [`/api/workflows/${currentWorkflowId}/nodes`],
    enabled: !!currentWorkflowId,
  });

  const generateWorkflowMutation = useMutation({
    mutationFn: async (data: { prompt: string; name?: string }) => {
      setIsBuilding(true);
      setBuildingProgress(0);
      setBuildingStep('Analyzing your automation needs');
      
      // Simulate progress updates
      const progressSteps = [
        { step: 'Analyzing your automation needs', progress: 20 },
        { step: 'Selecting optimal N8n nodes', progress: 40 },
        { step: 'Connecting social media APIs', progress: 60 },
        { step: 'Configuring AI content generation', progress: 80 },
        { step: 'Optimizing workflow efficiency', progress: 100 }
      ];
      
      let currentStep = 0;
      const progressInterval = setInterval(() => {
        if (currentStep < progressSteps.length) {
          setBuildingStep(progressSteps[currentStep].step);
          setBuildingProgress(progressSteps[currentStep].progress);
          currentStep++;
        } else {
          clearInterval(progressInterval);
        }
      }, 1000);
      
      const response = await apiRequest('POST', '/api/workflows/generate', data);
      return response.json();
    },
    onSuccess: (newWorkflow: Workflow) => {
      setCurrentWorkflowId(newWorkflow.id);
      queryClient.invalidateQueries({ queryKey: [`/api/workflows/${newWorkflow.id}/nodes`] });
      
      // Complete the building animation
      setTimeout(() => {
        setIsBuilding(false);
        setBuildingProgress(0);
        setBuildingStep('');
        toast({
          title: "Workflow generated",
          description: "Your N8n workflow has been created successfully!",
        });
      }, 1500);
    },
    onError: (error) => {
      setIsBuilding(false);
      setBuildingProgress(0);
      setBuildingStep('');
      toast({
        title: "Generation failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleGenerateWorkflow = () => {
    if (!prompt.trim()) {
      toast({
        title: "Prompt required",
        description: "Please describe your workflow before generating.",
        variant: "destructive",
      });
      return;
    }

    generateWorkflowMutation.mutate({ 
      prompt: prompt.trim(),
      name: `Generated Workflow ${Date.now()}` 
    });
  };

  const handleSaveWorkflow = () => {
    toast({
      title: "Workflow saved",
      description: "Your workflow has been saved successfully.",
    });
  };

  const handleTestWorkflow = () => {
    // Testing is handled by the TestingPanel component
    console.log('Test workflow triggered');
  };

  const handleTemplateSelect = (templateId: string) => {
    const template = popularTemplates.find(t => t.id === templateId);
    if (template) {
      setPrompt(template.description);
    }
  };

  const handleCredentialsStored = (credentials: any[]) => {
    setSocialCredentials(credentials);
    setShowSocialAuth(false);
    toast({
      title: "Credentials Secured",
      description: `Connected ${credentials.length} social media account(s) successfully.`,
    });
  };

  const testWorkflowWithPromo = useMutation({
    mutationFn: async (workflowId: number) => {
      const response = await apiRequest('POST', `/api/workflows/${workflowId}/test-with-promo`, {
        userId: 'demo-user-123' // In real app, get from authentication
      });
      return response.json();
    },
    onSuccess: (result) => {
      toast({
        title: result.isFirstTest ? "First Test Complete!" : "Test Complete",
        description: result.message,
      });
    },
    onError: (error) => {
      toast({
        title: "Test Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 via-gray-800/30 to-gray-900/50 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(96,165,250,0.1),transparent_70%)]"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-6">
          <nav className="flex justify-between items-center">
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
            >
              <HexagonIcon className="w-12 h-12" color="chrome" glow>
                <Cpu className="text-white text-xl" />
              </HexagonIcon>
              <h1 className="text-3xl font-bold chrome-text">N8n AI Studio</h1>
            </motion.div>
            <div className="flex items-center space-x-4">
              <ChromeButton variant="secondary" className="shimmer-effect">
                <LogIn className="w-4 h-4 mr-2" />
                Login
              </ChromeButton>
              <ChromeButton variant="accent" className="animate-pulse-glow">
                <Zap className="w-4 h-4 mr-2" />
                Get Started
              </ChromeButton>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-6xl font-bold mb-8 text-gradient-chrome"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Build AI Workflows with Natural Language
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Transform your ideas into powerful N8n workflows using AI-powered natural language processing. 
            From prompt to production in minutes with chrome-enhanced automation tools.
          </motion.p>
          
          {/* Prompt Input Area */}
          <PolygonCard className="max-w-5xl mx-auto mb-12 glass-panel" shimmer animate>
            <div className="flex items-start space-x-6">
              <motion.div
                whileHover={{ rotate: 15, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <HexagonIcon className="w-16 h-16 flex-shrink-0" color="chrome" glow>
                  <Sparkles className="text-white text-xl" />
                </HexagonIcon>
              </motion.div>
              <div className="flex-1">
                <div className="relative">
                  <Textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        // Redirect to login
                        window.location.href = '/api/login';
                      }
                    }}
                    className="w-full bg-black text-gray-100 border-2 border-gray-600 rounded-xl p-6 min-h-40 placeholder-gray-400 focus:border-blue-500 focus:outline-none transition-all duration-300"
                    placeholder="Describe your workflow in natural language..."
                  />
                  {!prompt && (
                    <div className="absolute top-6 left-6 pointer-events-none">
                      <motion.span 
                        className="text-blue-400 text-lg font-medium"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        {typewriterText}
                        <motion.span
                          animate={{ opacity: [1, 0] }}
                          transition={{ duration: 0.8, repeat: Infinity }}
                          className="ml-1"
                        >
                          |
                        </motion.span>
                      </motion.span>
                    </div>
                  )}
                </div>
                <div className="flex justify-between items-center mt-6">
                  <motion.div 
                    className="flex items-center space-x-3 text-gray-400"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <Lightbulb className="w-5 h-5 text-yellow-400" />
                    <span className="text-sm">AI will analyze and suggest optimal workflow structure</span>
                  </motion.div>
                  <ChromeButton 
                    onClick={handleGenerateWorkflow}
                    disabled={generateWorkflowMutation.isPending || !prompt.trim()}
                    variant="accent"
                    className="px-8 py-4 text-lg shimmer-effect"
                  >
                    <Wand2 className="w-5 h-5 mr-3" />
                    {generateWorkflowMutation.isPending ? 'Generating...' : 'Generate Workflow'}
                  </ChromeButton>
                </div>
              </div>
            </div>
          </PolygonCard>
        </motion.section>

        {/* Workflow Builder Interface */}
        {currentWorkflowId && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Chat Assistant Panel */}
            <div className="lg:col-span-1">
              <ModernChatAssistant workflowId={currentWorkflowId} />
            </div>

            {/* Visual Workflow Builder */}
            <div className="lg:col-span-2">
              <WorkflowCanvas 
                workflowId={currentWorkflowId}
                nodes={workflowNodes || []}
                onNodeSelect={setSelectedNode}
                onSave={handleSaveWorkflow}
                onTest={handleTestWorkflow}
              />
            </div>
          </section>
        )}

        {/* Configuration & Testing Panel */}
        {currentWorkflowId && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Configuration Panel */}
            <ConfigurationPanel 
              selectedNode={selectedNode} 
              workflowId={currentWorkflowId}
            />

            {/* Testing & Social Auth Panel */}
            <PolygonCard className="glass-panel" shimmer>
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Secure Testing & Authentication
                </h3>
                
                <div className="flex space-x-2 mb-6">
                  <Button
                    variant={activeTab === 'test' ? 'default' : 'outline'}
                    onClick={() => setActiveTab('test')}
                    size="sm"
                  >
                    Test Workflow
                  </Button>
                  <Button
                    variant={activeTab === 'auth' ? 'default' : 'outline'}
                    onClick={() => setActiveTab('auth')}
                    size="sm"
                  >
                    Connect Social Media
                  </Button>
                </div>

                {activeTab === 'test' && (
                  <div className="space-y-4">
                    <TestingPanel workflowId={currentWorkflowId} />
                    
                    {socialCredentials.length > 0 && (
                      <div className="mt-6 p-4 bg-green-950/20 border border-green-500/30 rounded-lg">
                        <h4 className="text-green-400 font-medium mb-2">Promotional First Test</h4>
                        <p className="text-sm text-green-300 mb-3">
                          Your first successful test will automatically post: "🤖 I hired my first AI agent to automate this for me - try it FREE today!"
                        </p>
                        <Button
                          onClick={() => currentWorkflowId && testWorkflowWithPromo.mutate(currentWorkflowId)}
                          disabled={testWorkflowWithPromo.isPending}
                          className="w-full"
                        >
                          {testWorkflowWithPromo.isPending ? 'Testing & Posting...' : 'Test with Promo Post'}
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'auth' && (
                  <div className="space-y-4">
                    {socialCredentials.length === 0 ? (
                      <div className="space-y-4">
                        <p className="text-gray-300 text-sm">
                          Connect your social media accounts to enable automated posting during workflow tests.
                        </p>
                        <SocialAuth 
                          userId="demo-user-123" 
                          onCredentialsStored={handleCredentialsStored}
                        />
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2 text-green-400">
                          <Shield className="w-4 h-4" />
                          <span className="text-sm font-medium">
                            {socialCredentials.length} account(s) connected securely
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {socialCredentials.map((cred: any, index) => (
                            <div key={index} className="p-2 bg-gray-800 rounded text-sm">
                              {cred.platform}: {cred.accountName || cred.accountId}
                            </div>
                          ))}
                        </div>
                        <Button
                          onClick={() => setShowSocialAuth(true)}
                          variant="outline"
                          size="sm"
                        >
                          Add More Accounts
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </PolygonCard>
          </section>
        )}

        {/* Export & Deployment Section */}
        {currentWorkflowId && workflow && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* N8n Export */}
            <N8nExport workflow={workflow} />
            
            {/* Deployment Pipeline */}
            {workflow?.status !== 'draft' && (
              <DeploymentPipeline workflowId={currentWorkflowId} />
            )}
          </section>
        )}

        {/* Popular Templates Section */}
        <motion.section 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-semibold chrome-text mb-12 text-center">Popular N8n AI Templates</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularTemplates.slice(0, 3).map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 + index * 0.2 }}
              >
                <PolygonCard 
                  className="h-full cursor-pointer glass-panel hover:shadow-2xl"
                  shimmer
                  onClick={() => handleTemplateSelect(template.id)}
                  animate
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <HexagonIcon className="w-12 h-12" color="chrome" glow>
                      {template.icon === 'video' && <Video className="text-white" />}
                      {template.icon === 'chart-line' && <TrendingUp className="text-white" />}
                      {template.icon === 'comments' && <MessageSquare className="text-white" />}
                    </HexagonIcon>
                    <div>
                      <h4 className="font-semibold text-white text-lg">{template.name}</h4>
                      <p className="text-sm text-gray-400">{template.category}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 mb-6 leading-relaxed">{template.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-400 font-medium">{template.usage}</span>
                    <ChromeButton variant="accent" className="text-sm">
                      Use Template
                    </ChromeButton>
                  </div>
                </PolygonCard>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-16 mt-20"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <HexagonIcon className="w-10 h-10" color="chrome" glow>
                  <Cpu className="text-white" />
                </HexagonIcon>
                <h4 className="text-xl font-semibold chrome-text">N8n AI Studio</h4>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Transform natural language into powerful automation workflows with cutting-edge AI assistance and chrome-enhanced interfaces.
              </p>
            </div>
            
            <div>
              <h5 className="font-semibold text-white mb-6">Features</h5>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center"><Sparkles className="w-4 h-4 mr-2" />AI Workflow Generation</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center"><Box className="w-4 h-4 mr-2" />Visual Builder</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center"><Zap className="w-4 h-4 mr-2" />Real-time Testing</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center"><Rocket className="w-4 h-4 mr-2" />One-click Deployment</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold text-white mb-6">Resources</h5>
              <ul className="space-y-3 text-gray-300">
                <li><a href="https://docs.n8n.io/" className="hover:text-blue-400 transition-colors">Documentation</a></li>
                <li><a href="https://n8n.io/workflows/" className="hover:text-blue-400 transition-colors">Templates</a></li>
                <li><a href="https://community.n8n.io/" className="hover:text-blue-400 transition-colors">Community</a></li>
                <li><a href="https://blog.n8n.io/" className="hover:text-blue-400 transition-colors">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold text-white mb-6">Connect</h5>
              <div className="flex space-x-4">
                <motion.a 
                  href="#" 
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 chrome-bezel rounded-full flex items-center justify-center hover:shadow-lg transition-all"
                >
                  <Twitter className="w-5 h-5 text-white" />
                </motion.a>
                <motion.a 
                  href="#" 
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 chrome-bezel rounded-full flex items-center justify-center hover:shadow-lg transition-all"
                >
                  <Github className="w-5 h-5 text-white" />
                </motion.a>
                <motion.a 
                  href="#" 
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 chrome-bezel rounded-full flex items-center justify-center hover:shadow-lg transition-all"
                >
                  <MessageCircle className="w-5 h-5 text-white" />
                </motion.a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 N8n AI Studio. Built with cutting-edge AI technology and chrome design principles.
            </p>
          </div>
        </div>
      </motion.footer>
      
      {/* Building Animation Overlay */}
      <WorkflowBuildingAnimation 
        isBuilding={isBuilding}
        currentStep={buildingStep}
        progress={buildingProgress}
      />
    </div>
  );
}
