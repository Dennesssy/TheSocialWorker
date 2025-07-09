import { useState } from 'react';
import { PolygonCard, HexagonIcon } from './polygon-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Settings, Eye, EyeOff, Check } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import type { WorkflowNode } from '@shared/schema';

interface ConfigurationPanelProps {
  selectedNode: WorkflowNode | null;
  workflowId: number;
}

export function ConfigurationPanel({ selectedNode, workflowId }: ConfigurationPanelProps) {
  const [showApiKey, setShowApiKey] = useState(false);
  const [configuration, setConfiguration] = useState<Record<string, any>>(
    selectedNode?.configuration || {}
  );
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateNodeMutation = useMutation({
    mutationFn: async (data: { configuration: Record<string, any> }) => {
      if (!selectedNode) throw new Error('No node selected');
      return apiRequest('PATCH', `/api/nodes/${selectedNode.id}`, data);
    },
    onSuccess: () => {
      toast({
        title: "Configuration saved",
        description: "Node configuration has been updated successfully.",
      });
      queryClient.invalidateQueries({ queryKey: [`/api/workflows/${workflowId}/nodes`] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSaveConfiguration = () => {
    updateNodeMutation.mutate({ configuration });
  };

  const handleInputChange = (key: string, value: any) => {
    setConfiguration(prev => ({ ...prev, [key]: value }));
  };

  if (!selectedNode) {
    return (
      <PolygonCard className="glass-panel">
        <div className="text-center py-16">
          <Settings className="w-20 h-20 mx-auto mb-6 text-gray-400 opacity-50" />
          <h3 className="text-2xl font-semibold chrome-text mb-4">Node Configuration</h3>
          <p className="text-gray-400 text-lg">Select a node from the workflow canvas to configure its parameters.</p>
        </div>
      </PolygonCard>
    );
  }

  const getNodeIcon = (nodeType: string) => {
    const type = nodeType.split('.').pop()?.toLowerCase();
    switch (type) {
      case 'openai': return '🧠';
      case 'github': return '📦';
      case 'slack': return '💬';
      default: return '⚙️';
    }
  };

  const renderNodeSpecificFields = () => {
    const nodeType = selectedNode.nodeType.split('.').pop()?.toLowerCase();
    
    switch (nodeType) {
      case 'openai':
        return (
          <>
            <div className="space-y-2">
              <Label className="text-gray-300">API Key</Label>
              <div className="relative">
                <Input
                  type={showApiKey ? 'text' : 'password'}
                  value={configuration.apiKey || ''}
                  onChange={(e) => handleInputChange('apiKey', e.target.value)}
                  placeholder="sk-..."
                  className="bg-gray-800/50 text-gray-100 border-gray-600 focus:border-blue-500 rounded-lg backdrop-blur-sm"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-400"
                  onClick={() => setShowApiKey(!showApiKey)}
                >
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label className="text-gray-300">Model</Label>
              <Select 
                value={configuration.model || 'gpt-4o'} 
                onValueChange={(value) => handleInputChange('model', value)}
              >
                <SelectTrigger className="bg-gray-800/50 text-gray-100 border-gray-600 focus:border-blue-500 rounded-lg backdrop-blur-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gpt-4o">GPT-4o</SelectItem>
                  <SelectItem value="gpt-4-turbo">GPT-4 Turbo</SelectItem>
                  <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label className="text-gray-300">Prompt Template</Label>
              <Textarea
                value={configuration.prompt || ''}
                onChange={(e) => handleInputChange('prompt', e.target.value)}
                placeholder="Analyze the sentiment of this GitHub issue..."
                className="bg-gray-800/50 text-gray-100 border-gray-600 focus:border-blue-500 h-24 rounded-lg backdrop-blur-sm"
              />
            </div>
          </>
        );
        
      case 'github':
        return (
          <>
            <div className="space-y-2">
              <Label className="text-gray-300">Repository</Label>
              <Input
                value={configuration.repository || ''}
                onChange={(e) => handleInputChange('repository', e.target.value)}
                placeholder="owner/repository"
                className="bg-gray-800/50 text-gray-100 border-gray-600 focus:border-blue-500 rounded-lg backdrop-blur-sm"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-gray-300">Event Type</Label>
              <Select 
                value={configuration.eventType || 'issues'} 
                onValueChange={(value) => handleInputChange('eventType', value)}
              >
                <SelectTrigger className="bg-gray-800/50 text-gray-100 border-gray-600 focus:border-blue-500 rounded-lg backdrop-blur-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="issues">Issues</SelectItem>
                  <SelectItem value="push">Push</SelectItem>
                  <SelectItem value="pull_request">Pull Request</SelectItem>
                  <SelectItem value="release">Release</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        );
        
      case 'slack':
        return (
          <>
            <div className="space-y-2">
              <Label className="text-gray-300">Webhook URL</Label>
              <Input
                value={configuration.webhookUrl || ''}
                onChange={(e) => handleInputChange('webhookUrl', e.target.value)}
                placeholder="https://hooks.slack.com/services/..."
                className="bg-gray-800/50 text-gray-100 border-gray-600 focus:border-blue-500 rounded-lg backdrop-blur-sm"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-gray-300">Channel</Label>
              <Input
                value={configuration.channel || ''}
                onChange={(e) => handleInputChange('channel', e.target.value)}
                placeholder="#general"
                className="bg-gray-800/50 text-gray-100 border-gray-600 focus:border-blue-500 rounded-lg backdrop-blur-sm"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-gray-300">Message Template</Label>
              <Textarea
                value={configuration.messageTemplate || ''}
                onChange={(e) => handleInputChange('messageTemplate', e.target.value)}
                placeholder="New issue: {{title}} - Sentiment: {{sentiment}}"
                className="bg-gray-800/50 text-gray-100 border-gray-600 focus:border-blue-500 h-20 rounded-lg backdrop-blur-sm"
              />
            </div>
          </>
        );
        
      default:
        return (
          <div className="text-center py-8">
            <p className="text-gray-400">No specific configuration available for this node type.</p>
          </div>
        );
    }
  };

  return (
    <PolygonCard className="glass-panel">
      <h3 className="text-2xl font-semibold chrome-text mb-8 flex items-center">
        <Settings className="mr-4" />
        Node Configuration
      </h3>
      
      <div className="bg-gray-800/50 rounded-xl p-6 mb-6 backdrop-blur-sm border border-gray-600">
        <div className="flex items-center space-x-4 mb-6">
          <HexagonIcon className="w-12 h-12" color="chrome" glow>
            <span className="text-white text-2xl">{getNodeIcon(selectedNode.nodeType)}</span>
          </HexagonIcon>
          <div>
            <h4 className="font-semibold text-white text-xl">{selectedNode.name}</h4>
            <p className="text-gray-300">Configure parameters and credentials</p>
          </div>
        </div>
        
        <div className="space-y-6">
          {renderNodeSpecificFields()}
          
          <Button 
            onClick={handleSaveConfiguration}
            disabled={updateNodeMutation.isPending}
            className="w-full chrome-button polygon-clip bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-xl transition-all shimmer-effect text-lg py-3"
          >
            {updateNodeMutation.isPending ? (
              'Saving...'
            ) : (
              <>
                <Check className="w-5 h-5 mr-3" />
                Save Configuration
              </>
            )}
          </Button>
        </div>
      </div>
    </PolygonCard>
  );
}
