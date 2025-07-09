import { useState } from 'react';
import { PolygonCard, HexagonIcon } from './polygon-card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  CheckCircle, 
  FlaskConical, 
  Settings, 
  Rocket, 
  Globe, 
  Pause, 
  X, 
  Eye,
  Server,
  BarChart3
} from 'lucide-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import type { Deployment } from '@shared/schema';

interface DeploymentPipelineProps {
  workflowId: number;
}

const deploymentSteps = [
  { id: 'validation', name: 'Validation', icon: CheckCircle },
  { id: 'testing', name: 'Testing', icon: FlaskConical },
  { id: 'building', name: 'Building', icon: Settings },
  { id: 'deploying', name: 'Deploy', icon: Rocket },
  { id: 'deployed', name: 'Live', icon: Globe },
];

export function DeploymentPipeline({ workflowId }: DeploymentPipelineProps) {
  const [deploymentInProgress, setDeploymentInProgress] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: deployment } = useQuery({
    queryKey: [`/api/workflows/${workflowId}/deployment`],
    enabled: !!workflowId,
  });

  const deployMutation = useMutation({
    mutationFn: async (config: { environment: string; region: string }) => {
      setDeploymentInProgress(true);
      return apiRequest('POST', `/api/workflows/${workflowId}/deploy`, config);
    },
    onSuccess: () => {
      toast({
        title: "Deployment started",
        description: "Your workflow is being deployed.",
      });
      queryClient.invalidateQueries({ queryKey: [`/api/workflows/${workflowId}/deployment`] });
    },
    onError: (error) => {
      toast({
        title: "Deployment failed",
        description: error.message,
        variant: "destructive",
      });
      setDeploymentInProgress(false);
    },
  });

  const getStepStatus = (stepId: string, currentStatus: string) => {
    const stepIndex = deploymentSteps.findIndex(step => step.id === stepId);
    const currentIndex = deploymentSteps.findIndex(step => step.id === currentStatus);
    
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'pending';
  };

  const getStepIcon = (step: any, status: string) => {
    if (status === 'completed') {
      return <CheckCircle className="w-6 h-6 text-white" />;
    }
    if (status === 'active') {
      return <step.icon className="w-6 h-6 text-white animate-spin" />;
    }
    return <step.icon className="w-6 h-6 text-metal-400" />;
  };

  const getProgressPercentage = (status: string) => {
    const stepIndex = deploymentSteps.findIndex(step => step.id === status);
    return ((stepIndex + 1) / deploymentSteps.length) * 100;
  };

  const currentStatus = deployment?.status || 'validation';
  const progressPercentage = getProgressPercentage(currentStatus);

  return (
    <PolygonCard className="mb-12">
      <h3 className="text-2xl font-semibold metal-text mb-8 text-center">Deployment Pipeline</h3>
      
      <div className="max-w-4xl mx-auto">
        {/* Progress Indicator */}
        <div className="flex items-center justify-between mb-8 relative">
          {/* Progress Line */}
          <div className="absolute top-6 left-8 right-8 h-0.5 bg-metal-600">
            <div 
              className="h-full bg-teal-500 transition-all duration-1000" 
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          
          {deploymentSteps.map((step) => {
            const status = getStepStatus(step.id, currentStatus);
            const StepIcon = step.icon;
            
            return (
              <div key={step.id} className="relative flex flex-col items-center">
                <HexagonIcon 
                  className={`w-12 h-12 z-10 ${
                    status === 'completed' ? 'bg-green-500 animate-pulse-glow' :
                    status === 'active' ? 'bg-teal-500 animate-pulse' :
                    'bg-metal-600'
                  }`}
                >
                  {getStepIcon(step, status)}
                </HexagonIcon>
                <span className="text-sm text-metal-300 mt-2">{step.name}</span>
                <span className={`text-xs ${
                  status === 'completed' ? 'text-green-400' :
                  status === 'active' ? 'text-teal-400' :
                  'text-metal-400'
                }`}>
                  {status === 'completed' ? 'Complete' :
                   status === 'active' ? 'In Progress' :
                   'Pending'}
                </span>
              </div>
            );
          })}
        </div>
        
        {/* Deployment Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-metal-800 rounded-lg p-6 polygon-clip">
            <h4 className="font-semibold text-white mb-4 flex items-center">
              <Server className="w-4 h-4 mr-2" />
              Environment Settings
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-metal-300">Environment:</span>
                <span className="text-teal-400">{deployment?.environment || 'Production'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-metal-300">Region:</span>
                <span className="text-teal-400">{deployment?.region || 'US-East-1'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-metal-300">Scaling:</span>
                <span className="text-teal-400">Auto</span>
              </div>
              <div className="flex justify-between">
                <span className="text-metal-300">Monitoring:</span>
                <span className="text-green-400">Enabled</span>
              </div>
            </div>
          </div>
          
          <div className="bg-metal-800 rounded-lg p-6 polygon-clip">
            <h4 className="font-semibold text-white mb-4 flex items-center">
              <BarChart3 className="w-4 h-4 mr-2" />
              Deployment Stats
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-metal-300">Build Time:</span>
                <span className="text-teal-400">{deployment?.buildTime ? `${deployment.buildTime}s` : '0s'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-metal-300">Bundle Size:</span>
                <span className="text-teal-400">247 KB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-metal-300">Dependencies:</span>
                <span className="text-teal-400">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-metal-300">Health Score:</span>
                <span className="text-green-400">{deployment?.healthScore || 0}%</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          {!deployment || deployment.status === 'failed' ? (
            <Button 
              onClick={() => deployMutation.mutate({ environment: 'production', region: 'us-east-1' })}
              disabled={deployMutation.isPending}
              className="polygon-clip bg-teal-metal text-white hover:bg-teal-600 transition-colors shimmer-effect"
            >
              <Rocket className="w-4 h-4 mr-2" />
              {deployMutation.isPending ? 'Starting Deployment...' : 'Deploy Workflow'}
            </Button>
          ) : (
            <>
              {deployment.status !== 'deployed' && (
                <>
                  <Button 
                    className="polygon-clip bg-yellow-600 text-white hover:bg-yellow-700 transition-colors"
                    disabled
                  >
                    <Pause className="w-4 h-4 mr-2" />
                    Pause Build
                  </Button>
                  <Button 
                    className="polygon-clip bg-red-600 text-white hover:bg-red-700 transition-colors"
                    disabled
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </>
              )}
              <Button 
                className="polygon-clip bg-teal-metal text-white hover:bg-teal-600 transition-colors shimmer-effect"
              >
                <Eye className="w-4 h-4 mr-2" />
                View Logs
              </Button>
            </>
          )}
        </div>
      </div>
    </PolygonCard>
  );
}
