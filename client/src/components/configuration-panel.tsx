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
      <PolygonCard>
        <div className="text-center py-12">
          <Settings className="w-16 h-16 mx-auto mb-4 text-metal-400 opacity-50" />
          <h3 className="text-xl font-semibold metal-text mb-2">Node Configuration</h3>
          <p className="text-metal-400">Select a node from the workflow canvas to configure its parameters.</p>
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
              <Label className="text-metal-300">API Key</Label>
              <div className="relative">
                <Input
                  type={showApiKey ? 'text' : 'password'}
                  value={configuration.apiKey || ''}
                  onChange={(e) => handleInputChange('apiKey', e.target.value)}
                  placeholder="sk-..."
                  className="bg-metal-700 text-metal-100 border-metal-600 focus:border-teal-500"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-metal-400 hover:text-teal-400"
                  onClick={() => setShowApiKey(!showApiKey)}
                >
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label className="text-metal-300">Model</Label>
              <Select 
                value={configuration.model || 'gpt-4o'} 
                onValueChange={(value) => handleInputChange('model', value)}
              >
                <SelectTrigger className="bg-metal-700 text-metal-100 border-metal-600 focus:border-teal-500">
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
              <Label className="text-metal-300">Prompt Template</Label>
              <Textarea
                value={configuration.prompt || ''}
                onChange={(e) => handleInputChange('prompt', e.target.value)}
                placeholder="Analyze the sentiment of this GitHub issue..."
                className="bg-metal-700 text-metal-100 border-metal-600 focus:border-teal-500 h-24"
              />
            </div>
          </>
        );
        
      case 'github':
        return (
          <>
            <div className="space-y-2">
              <Label className="text-metal-300">Repository</Label>
              <Input
                value={configuration.repository || ''}
                onChange={(e) => handleInputChange('repository', e.target.value)}
                placeholder="owner/repository"
                className="bg-metal-700 text-metal-100 border-metal-600 focus:border-teal-500"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-metal-300">Event Type</Label>
              <Select 
                value={configuration.eventType || 'issues'} 
                onValueChange={(value) => handleInputChange('eventType', value)}
              >
                <SelectTrigger className="bg-metal-700 text-metal-100 border-metal-600 focus:border-teal-500">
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
              <Label className="text-metal-300">Webhook URL</Label>
              <Input
                value={configuration.webhookUrl || ''}
                onChange={(e) => handleInputChange('webhookUrl', e.target.value)}
                placeholder="https://hooks.slack.com/services/..."
                className="bg-metal-700 text-metal-100 border-metal-600 focus:border-teal-500"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-metal-300">Channel</Label>
              <Input
                value={configuration.channel || ''}
                onChange={(e) => handleInputChange('channel', e.target.value)}
                placeholder="#general"
                className="bg-metal-700 text-metal-100 border-metal-600 focus:border-teal-500"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-metal-300">Message Template</Label>
              <Textarea
                value={configuration.messageTemplate || ''}
                onChange={(e) => handleInputChange('messageTemplate', e.target.value)}
                placeholder="New issue: {{title}} - Sentiment: {{sentiment}}"
                className="bg-metal-700 text-metal-100 border-metal-600 focus:border-teal-500 h-20"
              />
            </div>
          </>
        );
        
      default:
        return (
          <div className="text-center py-8">
            <p className="text-metal-400">No specific configuration available for this node type.</p>
          </div>
        );
    }
  };

  return (
    <PolygonCard>
      <h3 className="text-xl font-semibold metal-text mb-6 flex items-center">
        <Settings className="mr-3" />
        Node Configuration
      </h3>
      
      <div className="bg-metal-800 rounded-lg p-4 mb-4">
        <div className="flex items-center space-x-3 mb-4">
          <HexagonIcon className="w-10 h-10" color="emerald">
            <span className="text-white text-lg">{getNodeIcon(selectedNode.nodeType)}</span>
          </HexagonIcon>
          <div>
            <h4 className="font-semibold text-white">{selectedNode.name}</h4>
            <p className="text-sm text-metal-300">Configure parameters and credentials</p>
          </div>
        </div>
        
        <div className="space-y-4">
          {renderNodeSpecificFields()}
          
          <Button 
            onClick={handleSaveConfiguration}
            disabled={updateNodeMutation.isPending}
            className="w-full polygon-clip bg-teal-metal text-white hover:bg-teal-600 transition-colors shimmer-effect"
          >
            {updateNodeMutation.isPending ? (
              'Saving...'
            ) : (
              <>
                <Check className="w-4 h-4 mr-2" />
                Save Configuration
              </>
            )}
          </Button>
        </div>
      </div>
    </PolygonCard>
  );
}
