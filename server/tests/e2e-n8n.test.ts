import { n8nService } from '../services/n8n';
import { N8nWorkflowSchema } from '../../shared/schema';

describe('N8n Service E2E Tests', () => {
  test('Create and test workflow', async () => {
    const workflowData = {
      nodes: [
        {
          type: 'n8n.nodes.GitHubTrigger',
          parameters: {
            webhookUrl: 'https://example.com/webhook'
          }
        }
      ]
    };

    // Validate the workflow data
    const validationResult = N8nWorkflowSchema.safeParse(workflowData);
    expect(validationResult.success).toBe(true);

    // Create workflow
    const createResult = await n8nService.createWorkflow(workflowData);
    expect(createResult.id).toBeDefined();

    // Test workflow
    const testResults = await n8nService.testWorkflow(createResult.id, workflowData);
    expect(testResults.length).toBe(1);
    expect(testResults[0].status).toBe('success');
  });
});
