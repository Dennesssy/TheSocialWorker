import { useState, useEffect } from 'react';
import { useParams } from 'wouter';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { PolygonCard, HexagonIcon } from '@/components/polygon-card';
import { ChatAssistant } from '@/components/chat-assistant';
import { WorkflowCanvas } from '@/components/workflow-canvas';
import { ConfigurationPanel } from '@/components/configuration-panel';
import { TestingPanel } from '@/components/testing-panel';
import { DeploymentPipeline } from '@/components/deployment-pipeline';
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
  Rocket
} from 'lucide-react';
import type { Workflow, WorkflowNode } from '@shared/schema';

export default function WorkflowBuilder() {
  const { id } = useParams<{ id?: string }>();
  const [prompt, setPrompt] = useState('');
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null);
  const [currentWorkflowId, setCurrentWorkflowId] = useState<number | null>(
    id ? parseInt(id) : null
  );
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Get random prompt suggestion
  const [promptSuggestion] = useState(() => {
    const suggestions = generatePromptSuggestions();
    return suggestions[Math.floor(Math.random() * suggestions.length)];
  });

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
      const response = await apiRequest('POST', '/api/workflows/generate', data);
      return response.json();
    },
    onSuccess: (newWorkflow: Workflow) => {
      setCurrentWorkflowId(newWorkflow.id);
      queryClient.invalidateQueries({ queryKey: [`/api/workflows/${newWorkflow.id}/nodes`] });
      toast({
        title: "Workflow generated",
        description: "Your N8n workflow has been created successfully!",
      });
    },
    onError: (error) => {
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

  return (
    <div className="min-h-screen bg-metal-900 text-metal-100">
      {/* Header */}
      <header className="relative">
        <div className="absolute inset-0 bg-metal-gradient opacity-80"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-6">
          <nav className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <HexagonIcon className="w-10 h-10" color="teal">
                <Box className="text-white text-lg" />
              </HexagonIcon>
              <h1 className="text-2xl font-bold metal-text">N8n AI Builder</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button className="polygon-clip bg-chrome-gradient text-metal-800 hover:shadow-lg transition-all duration-300 shimmer-effect">
                <LogIn className="w-4 h-4 mr-2" />
                Login
              </Button>
              <Button className="polygon-clip bg-teal-metal text-white hover:shadow-lg transition-all duration-300 animate-pulse-glow">
                <Rocket className="w-4 h-4 mr-2" />
                Get Started
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-6 metal-text">Build AI Workflows with Natural Language</h2>
          <p className="text-xl text-metal-300 mb-8 max-w-3xl mx-auto">
            Transform your ideas into powerful N8n workflows using AI-powered natural language processing. 
            From prompt to production in minutes.
          </p>
          
          {/* Prompt Input Area */}
          <PolygonCard className="max-w-4xl mx-auto mb-8" shimmer>
            <div className="flex items-start space-x-4">
              <HexagonIcon className="w-12 h-12 flex-shrink-0" color="teal">
                <Wand2 className="text-white" />
              </HexagonIcon>
              <div className="flex-1">
                <Textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full bg-metal-700 text-metal-100 border-2 border-metal-600 rounded-lg p-4 min-h-32 placeholder-metal-400 focus:border-teal-500 focus:outline-none transition-colors"
                  placeholder={`Describe your workflow in natural language... 

Example: ${promptSuggestion}`}
                />
                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center space-x-2 text-metal-400">
                    <Lightbulb className="w-4 h-4" />
                    <span className="text-sm">AI will analyze and suggest optimal workflow structure</span>
                  </div>
                  <Button 
                    onClick={handleGenerateWorkflow}
                    disabled={generateWorkflowMutation.isPending || !prompt.trim()}
                    className="polygon-clip bg-teal-metal text-white hover:bg-teal-600 transition-all duration-300 shimmer-effect"
                  >
                    <Wand2 className="w-4 h-4 mr-2" />
                    {generateWorkflowMutation.isPending ? 'Generating...' : 'Generate Workflow'}
                  </Button>
                </div>
              </div>
            </div>
          </PolygonCard>
        </section>

        {/* Workflow Builder Interface */}
        {currentWorkflowId && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Chat Assistant Panel */}
            <div className="lg:col-span-1">
              <ChatAssistant workflowId={currentWorkflowId} />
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

            {/* Testing & Validation */}
            <TestingPanel workflowId={currentWorkflowId} />
          </section>
        )}

        {/* Deployment Pipeline */}
        {currentWorkflowId && workflow?.status !== 'draft' && (
          <DeploymentPipeline workflowId={currentWorkflowId} />
        )}

        {/* Popular Templates Section */}
        <section className="mb-12">
          <h3 className="text-2xl font-semibold metal-text mb-8 text-center">Popular N8n AI Templates</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularTemplates.slice(0, 3).map((template) => (
              <PolygonCard 
                key={template.id}
                className="hover:scale-105 transition-transform cursor-pointer"
                shimmer
                onClick={() => handleTemplateSelect(template.id)}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <HexagonIcon className="w-10 h-10" color="purple">
                    {template.icon === 'video' && <Video className="text-white" />}
                    {template.icon === 'chart-line' && <TrendingUp className="text-white" />}
                    {template.icon === 'comments' && <MessageSquare className="text-white" />}
                  </HexagonIcon>
                  <div>
                    <h4 className="font-semibold text-white">{template.name}</h4>
                    <p className="text-xs text-metal-300">{template.category}</p>
                  </div>
                </div>
                <p className="text-sm text-metal-300 mb-4">{template.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-teal-400">{template.usage}</span>
                  <Button 
                    size="sm"
                    className="polygon-clip bg-teal-metal text-white hover:bg-teal-600 transition-colors"
                  >
                    Use Template
                  </Button>
                </div>
              </PolygonCard>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-metal-gradient py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <HexagonIcon className="w-8 h-8" color="teal">
                  <Box className="text-white" />
                </HexagonIcon>
                <h4 className="text-lg font-semibold metal-text">N8n AI Builder</h4>
              </div>
              <p className="text-sm text-metal-300">
                Transform natural language into powerful automation workflows with AI assistance.
              </p>
            </div>
            
            <div>
              <h5 className="font-semibold text-white mb-4">Features</h5>
              <ul className="space-y-2 text-sm text-metal-300">
                <li><a href="#" className="hover:text-teal-400 transition-colors">AI Workflow Generation</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Visual Builder</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Real-time Testing</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">One-click Deployment</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold text-white mb-4">Resources</h5>
              <ul className="space-y-2 text-sm text-metal-300">
                <li><a href="https://docs.n8n.io/" className="hover:text-teal-400 transition-colors">Documentation</a></li>
                <li><a href="https://n8n.io/workflows/" className="hover:text-teal-400 transition-colors">Templates</a></li>
                <li><a href="https://community.n8n.io/" className="hover:text-teal-400 transition-colors">Community</a></li>
                <li><a href="https://blog.n8n.io/" className="hover:text-teal-400 transition-colors">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold text-white mb-4">Connect</h5>
              <div className="flex space-x-4">
                <a href="#" className="w-8 h-8 bg-metal-600 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors">
                  <Twitter className="w-4 h-4 text-white" />
                </a>
                <a href="#" className="w-8 h-8 bg-metal-600 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors">
                  <Github className="w-4 h-4 text-white" />
                </a>
                <a href="#" className="w-8 h-8 bg-metal-600 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors">
                  <MessageCircle className="w-4 h-4 text-white" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-metal-600 mt-8 pt-8 text-center">
            <p className="text-sm text-metal-400">
              © 2025 N8n AI Builder. Built with cutting-edge AI technology and metallic design principles.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
