import { useState } from 'react';
import { PolygonCard } from './polygon-card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { FlaskConical, Play, Bug, CheckCircle, AlertTriangle, XCircle, Clock, Activity } from 'lucide-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import type { TestResult } from '@shared/schema';

interface TestingPanelProps {
  workflowId: number;
}

export function TestingPanel({ workflowId }: TestingPanelProps) {
  const [isTestingInProgress, setIsTestingInProgress] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: testResults, isLoading } = useQuery({
    queryKey: [`/api/workflows/${workflowId}/test-results`],
    enabled: !!workflowId,
  });

  const testWorkflowMutation = useMutation({
    mutationFn: async () => {
      setIsTestingInProgress(true);
      return apiRequest('POST', `/api/workflows/${workflowId}/test`);
    },
    onSuccess: () => {
      toast({
        title: "Test completed",
        description: "Workflow test has been completed successfully.",
      });
      queryClient.invalidateQueries({ queryKey: [`/api/workflows/${workflowId}/test-results`] });
      setIsTestingInProgress(false);
    },
    onError: (error) => {
      toast({
        title: "Test failed",
        description: error.message,
        variant: "destructive",
      });
      setIsTestingInProgress(false);
    },
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      case 'error': return <XCircle className="w-4 h-4 text-red-400" />;
      default: return <Clock className="w-4 h-4 text-metal-400" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'success': return 'Success';
      case 'warning': return 'Warning';
      case 'error': return 'Error';
      default: return 'Pending';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'error': return 'text-red-400';
      default: return 'text-metal-400';
    }
  };

  const calculateMetrics = () => {
    if (!testResults || testResults.length === 0) {
      return {
        totalTime: '0s',
        successRate: '0%',
        nodeCount: 0,
        estimatedCost: '$0.00'
      };
    }

    const totalTime = testResults.reduce((sum: number, result: TestResult) => sum + (result.executionTime || 0), 0);
    const successCount = testResults.filter((result: TestResult) => result.status === 'success').length;
    const successRate = Math.round((successCount / testResults.length) * 100);
    const estimatedCost = (totalTime / 1000) * 0.01; // Mock calculation

    return {
      totalTime: totalTime > 1000 ? `${(totalTime / 1000).toFixed(1)}s` : `${totalTime}ms`,
      successRate: `${successRate}%`,
      nodeCount: testResults.length,
      estimatedCost: `$${estimatedCost.toFixed(2)}`
    };
  };

  const metrics = calculateMetrics();

  return (
    <PolygonCard>
      <h3 className="text-xl font-semibold metal-text mb-6 flex items-center">
        <FlaskConical className="mr-3" />
        Test & Validate
      </h3>
      
      {/* Test Controls */}
      <div className="bg-metal-800 rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-white">Workflow Testing</h4>
          <div className="flex space-x-2">
            <Button 
              onClick={() => testWorkflowMutation.mutate()}
              disabled={testWorkflowMutation.isPending || isTestingInProgress}
              className="polygon-clip bg-green-600 text-white hover:bg-green-700 transition-colors"
              size="sm"
            >
              <Play className="w-4 h-4 mr-2" />
              {isTestingInProgress ? 'Testing...' : 'Run Test'}
            </Button>
            <Button 
              className="polygon-clip bg-yellow-600 text-white hover:bg-yellow-700 transition-colors"
              size="sm"
            >
              <Bug className="w-4 h-4 mr-2" />
              Debug
            </Button>
          </div>
        </div>
        
        {isTestingInProgress && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-metal-300">Testing in progress...</span>
              <span className="text-sm text-teal-400">Running</span>
            </div>
            <Progress value={65} className="h-2" />
          </div>
        )}
        
        {/* Test Results */}
        <div className="space-y-3">
          {isLoading ? (
            <div className="text-center py-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-400 mx-auto"></div>
              <p className="text-metal-400 mt-2">Loading test results...</p>
            </div>
          ) : !testResults || testResults.length === 0 ? (
            <div className="text-center py-8">
              <FlaskConical className="w-12 h-12 mx-auto mb-4 text-metal-400 opacity-50" />
              <p className="text-metal-400">No test results yet</p>
              <p className="text-sm text-metal-500">Run a test to see results here</p>
            </div>
          ) : (
            testResults.map((result: TestResult) => (
              <div key={result.id} className="bg-metal-700 rounded-lg p-3 polygon-clip">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-white">{result.nodeId}</span>
                  <span className={`text-xs flex items-center space-x-1 ${getStatusColor(result.status)}`}>
                    {getStatusIcon(result.status)}
                    <span>{getStatusText(result.status)}</span>
                  </span>
                </div>
                <div className="text-xs text-metal-300">
                  <span>Execution time: {result.executionTime}ms</span>
                  {result.output && (
                    <>
                      <span className="mx-2">•</span>
                      <span>Output: {JSON.stringify(result.output).slice(0, 50)}...</span>
                    </>
                  )}
                  {result.errorMessage && (
                    <>
                      <span className="mx-2">•</span>
                      <span className="text-red-400">{result.errorMessage}</span>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      
      {/* Performance Metrics */}
      <div className="bg-metal-800 rounded-lg p-4">
        <h4 className="font-semibold text-white mb-3 flex items-center">
          <Activity className="w-4 h-4 mr-2" />
          Performance Metrics
        </h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-teal-400">{metrics.totalTime}</div>
            <div className="text-metal-400">Total Time</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">{metrics.successRate}</div>
            <div className="text-metal-400">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">{metrics.nodeCount}</div>
            <div className="text-metal-400">Nodes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400">{metrics.estimatedCost}</div>
            <div className="text-metal-400">Est. Cost</div>
          </div>
        </div>
      </div>
    </PolygonCard>
  );
}
