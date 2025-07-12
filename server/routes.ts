import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { generateSocialMediaWorkflow, generateChatResponse, validateWorkflowConfiguration } from "./services/openrouter";
import { n8nService } from "./services/n8n";
import { insertWorkflowSchema, insertChatMessageSchema, insertWorkflowNodeSchema, insertDeploymentSchema, insertTestResultSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  // WebSocket server for real-time chat
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });
  
  const connectedClients = new Map<string, WebSocket>();

  wss.on('connection', (ws: WebSocket) => {
    const clientId = `client_${Date.now()}_${Math.random()}`;
    connectedClients.set(clientId, ws);

    ws.on('message', async (data) => {
      try {
        const message = JSON.parse(data.toString());
        
        if (message.type === 'chat_message') {
          // Save user message
          await storage.createChatMessage({
            workflowId: message.workflowId,
            role: 'user',
            content: message.content
          });

          // Get chat history for context
          const chatHistory = await storage.getChatMessages(message.workflowId);
          const workflow = await storage.getWorkflow(message.workflowId);
          const nodes = await storage.getWorkflowNodes(message.workflowId);

          // Generate AI response
          const aiResponse = await generateChatResponse(message.content, 
            chatHistory.map(msg => ({ role: msg.role, content: msg.content }))
          );

          // Save AI response
          const assistantMessage = await storage.createChatMessage({
            workflowId: message.workflowId,
            role: 'assistant',
            content: aiResponse
          });

          // Send response to client
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({
              type: 'chat_response',
              message: assistantMessage
            }));
          }
        }
      } catch (error) {
        console.error('WebSocket message error:', error);
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({
            type: 'error',
            message: 'Failed to process message'
          }));
        }
      }
    });

    ws.on('close', () => {
      connectedClients.delete(clientId);
    });
  });

  // Workflow endpoints
  app.post('/api/workflows', async (req, res) => {
    try {
      const workflowData = insertWorkflowSchema.parse(req.body);
      const workflow = await storage.createWorkflow(workflowData);
      res.json(workflow);
    } catch (error) {
      res.status(400).json({ message: error instanceof Error ? error.message : 'Invalid workflow data' });
    }
  });

  app.get('/api/workflows', async (req, res) => {
    try {
      const workflows = await storage.getAllWorkflows();
      res.json(workflows);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch workflows' });
    }
  });

  app.get('/api/workflows/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const workflow = await storage.getWorkflow(id);
      if (!workflow) {
        return res.status(404).json({ message: 'Workflow not found' });
      }
      res.json(workflow);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch workflow' });
    }
  });

  app.patch('/api/workflows/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = req.body;
      const workflow = await storage.updateWorkflow(id, updates);
      res.json(workflow);
    } catch (error) {
      res.status(400).json({ message: error instanceof Error ? error.message : 'Failed to update workflow' });
    }
  });

  // Generate workflow from prompt
  app.post('/api/workflows/generate', async (req, res) => {
    try {
      console.log('Generating workflow with prompt:', req.body.prompt);
      const { prompt, name } = req.body;
      
      if (!prompt) {
        return res.status(400).json({ message: 'Prompt is required' });
      }

      console.log('Calling generateSocialMediaWorkflow...');
      // Generate workflow using OpenRouter DeepSeek
      const generatedWorkflow = await generateSocialMediaWorkflow(prompt, 'anonymous');
      console.log('Generated workflow successfully:', generatedWorkflow.name);
      
      // Create workflow in storage
      const workflow = await storage.createWorkflow({
        name: name || generatedWorkflow.name,
        description: generatedWorkflow.description,
        prompt,
        n8nWorkflow: generatedWorkflow,
        status: 'draft'
      });

      // Create workflow nodes
      for (const node of generatedWorkflow.nodes) {
        await storage.createWorkflowNode({
          workflowId: workflow.id,
          nodeId: node.id,
          nodeType: node.type,
          name: node.name,
          position: node.position,
          configuration: node.parameters || {},
          status: 'pending'
        });
      }

      console.log('Workflow created with ID:', workflow.id);
      res.json(workflow);
    } catch (error) {
      console.error('Error generating workflow:', error);
      res.status(500).json({ message: error instanceof Error ? error.message : 'Failed to generate workflow' });
    }
  });

  // Chat endpoints
  app.get('/api/workflows/:id/chat', async (req, res) => {
    try {
      const workflowId = parseInt(req.params.id);
      const messages = await storage.getChatMessages(workflowId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch chat messages' });
    }
  });

  // Workflow nodes endpoints
  app.get('/api/workflows/:id/nodes', async (req, res) => {
    try {
      const workflowId = parseInt(req.params.id);
      const nodes = await storage.getWorkflowNodes(workflowId);
      res.json(nodes);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch workflow nodes' });
    }
  });

  app.patch('/api/nodes/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = req.body;
      const node = await storage.updateWorkflowNode(id, updates);
      res.json(node);
    } catch (error) {
      res.status(400).json({ message: error instanceof Error ? error.message : 'Failed to update node' });
    }
  });

  // Testing endpoints
  app.post('/api/workflows/:id/test', async (req, res) => {
    try {
      const workflowId = parseInt(req.params.id);
      const workflow = await storage.getWorkflow(workflowId);
      
      if (!workflow) {
        return res.status(404).json({ message: 'Workflow not found' });
      }

      // Test workflow using N8n service
      const testResults = await n8nService.testWorkflow(workflowId.toString(), workflow.n8nWorkflow);
      
      // Save test results
      for (const result of testResults) {
        await storage.createTestResult({
          workflowId,
          nodeId: result.nodeId,
          status: result.status,
          executionTime: result.executionTime,
          output: result.output,
          errorMessage: result.errorMessage
        });
      }

      res.json(testResults);
    } catch (error) {
      res.status(500).json({ message: error instanceof Error ? error.message : 'Failed to test workflow' });
    }
  });

  app.get('/api/workflows/:id/test-results', async (req, res) => {
    try {
      const workflowId = parseInt(req.params.id);
      const testResults = await storage.getTestResults(workflowId);
      res.json(testResults);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch test results' });
    }
  });

  // Deployment endpoints
  app.post('/api/workflows/:id/deploy', async (req, res) => {
    try {
      const workflowId = parseInt(req.params.id);
      const workflow = await storage.getWorkflow(workflowId);
      
      if (!workflow) {
        return res.status(404).json({ message: 'Workflow not found' });
      }

      // Create deployment record
      const deployment = await storage.createDeployment({
        workflowId,
        status: 'validating',
        environment: req.body.environment || 'production',
        region: req.body.region || 'us-east-1'
      });

      // Start deployment process
      try {
        // Validate workflow
        await storage.updateDeployment(deployment.id, { status: 'testing' });
        
        // Test workflow
        await n8nService.testWorkflow(workflowId.toString(), workflow.n8nWorkflow);
        await storage.updateDeployment(deployment.id, { status: 'building' });
        
        // Deploy to N8n
        const deployResult = await n8nService.deployWorkflow(workflowId.toString());
        await storage.updateDeployment(deployment.id, { 
          status: 'deployed',
          buildTime: Math.floor(Math.random() * 180) + 60, // Mock build time
          healthScore: Math.floor(Math.random() * 20) + 80  // Mock health score
        });
        
        // Update workflow status
        await storage.updateWorkflow(workflowId, { status: 'deployed' });
        
        res.json({ deployment, deployResult });
      } catch (error) {
        await storage.updateDeployment(deployment.id, { 
          status: 'failed',
          logs: error instanceof Error ? error.message : 'Deployment failed'
        });
        throw error;
      }
    } catch (error) {
      res.status(500).json({ message: error instanceof Error ? error.message : 'Failed to deploy workflow' });
    }
  });

  app.get('/api/workflows/:id/deployment', async (req, res) => {
    try {
      const workflowId = parseInt(req.params.id);
      const deployment = await storage.getDeployment(workflowId);
      res.json(deployment);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch deployment' });
    }
  });

  // Validation endpoint
  app.post('/api/workflows/:id/validate', async (req, res) => {
    try {
      const workflowId = parseInt(req.params.id);
      const workflow = await storage.getWorkflow(workflowId);
      
      if (!workflow) {
        return res.status(404).json({ message: 'Workflow not found' });
      }

      const validation = await validateWorkflowConfiguration(workflow.n8nWorkflow);
      res.json(validation);
    } catch (error) {
      res.status(500).json({ message: error instanceof Error ? error.message : 'Failed to validate workflow' });
    }
  });

  return httpServer;
}
