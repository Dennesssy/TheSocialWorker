import { N8nWorkflowSchema } from '../../shared/schema';

export interface N8nExecutionResult {
  success: boolean;
  executionId?: string;
  data?: any;
  error?: string;
  executionTime?: number;
}

export interface N8nTestResult {
  nodeId: string;
  nodeName: string;
  status: 'success' | 'error' | 'warning';
  executionTime: number;
  output?: any;
  errorMessage?: string;
}

export class N8nService {
  private apiUrl: string;
  private apiKey: string;

  constructor() {
    // In a real implementation, these would come from environment variables
    this.apiUrl = process.env.N8N_API_URL || 'http://localhost:5678/api/v1';
    this.apiKey = process.env.N8N_API_KEY || 'mock-api-key';
  }

  async createWorkflow(workflowData: any): Promise<{ id: string; url: string }> {
    try {
      // Validate the workflow data against the schema
      const validatedData = N8nWorkflowSchema.parse(workflowData);

      // Make real API call to N8n
      const response = await fetch(`${this.apiUrl}/workflows`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify(validatedData)
      });

      if (!response.ok) {
        throw new Error(`N8n API error: ${response.statusText}`);
      }

      const result = await response.json();
      return {
        id: result.id,
        url: `${this.apiUrl}/workflows/${result.id}`
      };
    } catch (error) {
      throw new Error(`Failed to create N8n workflow: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async testWorkflow(workflowId: string, workflowData: any): Promise<N8nTestResult[]> {
    try {
      // Mock implementation - simulate testing each node
      const nodes = workflowData.nodes || [];
      const results: N8nTestResult[] = [];
      
      for (const node of nodes) {
        // Simulate variable execution times and results
        const executionTime = Math.floor(Math.random() * 2000) + 200;
        const success = Math.random() > 0.1; // 90% success rate
        
        await new Promise(resolve => setTimeout(resolve, executionTime));
        
        const result: N8nTestResult = {
          nodeId: node.id,
          nodeName: node.name,
          status: success ? 'success' : (Math.random() > 0.5 ? 'error' : 'warning'),
          executionTime,
        };

        if (success) {
          result.output = { processed: true, itemCount: Math.floor(Math.random() * 10) + 1 };
        } else {
          result.errorMessage = 'Simulated test error - configuration may need adjustment';
        }

        results.push(result);
      }
      
      return results;
    } catch (error) {
      throw new Error(`Failed to test workflow: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async deployWorkflow(workflowId: string): Promise<{
    deploymentId: string;
    status: string;
    url: string;
  }> {
    try {
      const deploymentId = `dep_${Date.now()}`;
      
      // Simulate deployment process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      return {
        deploymentId,
        status: 'deployed',
        url: `${this.apiUrl}/executions/${deploymentId}`
      };
    } catch (error) {
      throw new Error(`Failed to deploy workflow: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async getExecutionLogs(executionId: string): Promise<string[]> {
    try {
      // Mock logs
      return [
        `[${new Date().toISOString()}] Workflow execution started`,
        `[${new Date().toISOString()}] Node 'GitHub Trigger' executed successfully`,
        `[${new Date().toISOString()}] Node 'OpenAI Analysis' processing...`,
        `[${new Date().toISOString()}] Node 'Slack Notification' completed`,
        `[${new Date().toISOString()}] Workflow execution finished successfully`
      ];
    } catch (error) {
      throw new Error(`Failed to get execution logs: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async validateCredentials(nodeType: string, credentials: any): Promise<boolean> {
    try {
      // Mock credential validation
      await new Promise(resolve => setTimeout(resolve, 500));
      return Math.random() > 0.2; // 80% success rate
    } catch (error) {
      throw new Error(`Failed to validate credentials: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export const n8nService = new N8nService();
