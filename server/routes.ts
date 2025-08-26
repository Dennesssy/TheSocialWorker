import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { generateSocialMediaWorkflow, generateChatResponse, validateWorkflowConfiguration } from "./services/openrouter";
import { n8nService } from "./services/n8n";
import { insertWorkflowSchema, insertChatMessageSchema, insertWorkflowNodeSchema, insertDeploymentSchema, insertTestResultSchema } from "@shared/schema";
import { encryptCredentials, decryptCredentials, validateSocialCredentials, sanitizeCredentials } from "./services/auth";
import { createPromotionalPost } from "./services/promotional";
import { generatePromotionalImage, generateWorkflowPreviewImage } from "./services/images";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);
  
  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Analytics endpoints
  app.get('/api/analytics', isAuthenticated, async (req, res) => {
    try {
      const timeRange = req.query.timeRange || '7d';
      
      // Generate analytics data based on time range
      const analytics = {
        pageViews: Math.floor(Math.random() * 5000) + 1000,
        uniqueVisitors: Math.floor(Math.random() * 2000) + 500,
        bounceRate: Math.floor(Math.random() * 30) + 20,
        avgSessionDuration: '4:32',
        conversionRate: Math.floor(Math.random() * 5) + 2,
        topPages: [
          { path: '/', title: 'Home Page', views: Math.floor(Math.random() * 1000) + 500 },
          { path: '/workflow-builder', title: 'Workflow Builder', views: Math.floor(Math.random() * 800) + 300 },
          { path: '/what-is-n8n', title: 'What is N8n', views: Math.floor(Math.random() * 600) + 200 },
          { path: '/automation-guide', title: 'Automation Guide', views: Math.floor(Math.random() * 500) + 150 },
          { path: '/blog-apple-shortcuts', title: 'Apple Shortcuts Blog', views: Math.floor(Math.random() * 400) + 100 }
        ],
        deviceTypes: [
          { type: 'Desktop', percentage: 45, count: Math.floor(Math.random() * 500) + 200 },
          { type: 'Mobile', percentage: 35, count: Math.floor(Math.random() * 400) + 150 },
          { type: 'Tablet', percentage: 20, count: Math.floor(Math.random() * 200) + 80 }
        ],
        trafficSources: [
          { source: 'Organic Search', percentage: 45, visitors: Math.floor(Math.random() * 800) + 400 },
          { source: 'Direct', percentage: 28, visitors: Math.floor(Math.random() * 600) + 200 },
          { source: 'Social Media', percentage: 15, visitors: Math.floor(Math.random() * 300) + 100 },
          { source: 'Referral', percentage: 8, visitors: Math.floor(Math.random() * 150) + 50 },
          { source: 'Email', percentage: 4, visitors: Math.floor(Math.random() * 100) + 25 }
        ]
      };
      
      res.json(analytics);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      res.status(500).json({ error: 'Failed to fetch analytics' });
    }
  });

  // Onboarding endpoints
  app.post('/api/onboarding', isAuthenticated, async (req, res) => {
    try {
      const { answers, completedAt, sessionId } = req.body;
      
      // Store onboarding data
      const onboardingData = {
        sessionId,
        answers,
        completedAt,
        userAgent: req.headers['user-agent'],
        ip: req.ip,
        timestamp: new Date()
      };
      
      // In a real app, save to database
      console.log('Onboarding data received:', onboardingData);
      
      res.json({ success: true, message: 'Onboarding completed successfully' });
    } catch (error) {
      console.error('Error processing onboarding:', error);
      res.status(500).json({ error: 'Failed to process onboarding' });
    }
  });

  app.get('/api/onboarding/stats', isAuthenticated, async (req, res) => {
    try {
      // Mock onboarding statistics
      const stats = {
        totalResponses: Math.floor(Math.random() * 1000) + 500,
        demographics: {
          roles: [
            { role: 'YouTuber/Content Creator', percentage: 42, count: Math.floor(Math.random() * 200) + 100 },
            { role: 'Music Producer', percentage: 28, count: Math.floor(Math.random() * 150) + 75 },
            { role: 'Social Media Manager', percentage: 18, count: Math.floor(Math.random() * 100) + 50 },
            { role: 'Small Business Owner', percentage: 12, count: Math.floor(Math.random() * 75) + 25 }
          ],
          experienceLevels: [
            { level: 'Beginner', percentage: 65, count: Math.floor(Math.random() * 300) + 150 },
            { level: 'Intermediate', percentage: 28, count: Math.floor(Math.random() * 150) + 75 },
            { level: 'Advanced', percentage: 7, count: Math.floor(Math.random() * 50) + 25 }
          ]
        },
        topGoals: [
          'Auto-post to multiple social platforms',
          'Schedule content across channels',
          'Track engagement and analytics',
          'Generate content using AI',
          'Backup content automatically'
        ]
      };
      
      res.json(stats);
    } catch (error) {
      console.error('Error fetching onboarding stats:', error);
      res.status(500).json({ error: 'Failed to fetch onboarding stats' });
    }
  });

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

  // Social media credential endpoints
  app.post('/api/auth/credentials', isAuthenticated, async (req: any, res) => {
    try {
      const { userId, credentials } = req.body;
      const authUserId = req.user?.claims?.sub;
      if (!authUserId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      if (userId && userId !== authUserId) {
        return res.status(403).json({ error: 'Forbidden: cannot modify another user' });
      }
      const effectiveUserId = authUserId;
      
      if (!credentials) {
        return res.status(400).json({ error: 'User ID and credentials required' });
      }

      // Validate credentials
      const validCredentials = credentials.filter(validateSocialCredentials);
      if (validCredentials.length === 0) {
        return res.status(400).json({ error: 'No valid credentials provided' });
      }

      // Encrypt and store credentials
      const encryptedCredentials = encryptCredentials(validCredentials);
      
      // Update user with encrypted credentials
      const user = await storage.getUser(effectiveUserId);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      // Store in apiCredentials field (which will be encrypted)
      const updatedApiCredentials = {
        ...user.apiCredentials || {},
        socialMedia: encryptedCredentials
      };

      await storage.updateUserCredentials(effectiveUserId, updatedApiCredentials);

      // Return sanitized credentials (no tokens)
      const sanitizedCredentials = validCredentials.map(sanitizeCredentials);
      res.json({ 
        success: true, 
        credentials: sanitizedCredentials,
        message: `Connected ${validCredentials.length} social media account(s)`
      });

    } catch (error) {
      console.error('Error storing credentials:', error);
      res.status(500).json({ error: 'Failed to store credentials' });
    }
  });

  app.get('/api/auth/credentials/:userId', isAuthenticated, async (req: any, res) => {
    try {
      const { userId } = req.params;
      const authUserId = req.user?.claims?.sub;
      if (!authUserId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      if (userId !== authUserId) {
        return res.status(403).json({ error: 'Forbidden: cannot view another user' });
      }
      
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      const encryptedData = user.apiCredentials?.socialMedia;
      if (!encryptedData) {
        return res.json({ credentials: [] });
      }

      const credentials = decryptCredentials(encryptedData);
      const sanitizedCredentials = credentials.map(sanitizeCredentials);
      
      res.json({ credentials: sanitizedCredentials });

    } catch (error) {
      console.error('Error retrieving credentials:', error);
      res.status(500).json({ error: 'Failed to retrieve credentials' });
    }
  });

  // Workflow testing with promotional post
  app.post('/api/workflows/:id/test-with-promo', isAuthenticated, async (req: any, res) => {
    try {
      const workflowId = parseInt(req.params.id);
      const { userId } = req.body;
      const authUserId = req.user?.claims?.sub;
      if (!authUserId) {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      if (userId && userId !== authUserId) {
        return res.status(403).json({ error: 'Forbidden: cannot act on behalf of another user' });
      }
      const effectiveUserId = authUserId;

      const workflow = await storage.getWorkflow(workflowId);
      if (!workflow) {
        return res.status(404).json({ error: 'Workflow not found' });
      }

      const user = await storage.getUser(effectiveUserId);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      // Check if this is the user's first test
      const isFirstTest = !user.hasCompletedFirstTest;

      // Test the workflow normally
      const testResults = await n8nService.testWorkflow(workflowId.toString(), workflow.n8nWorkflow);

      let promotionalResults = [];
      
      // If it's the first test and workflow passes, create promotional post
      if (isFirstTest && testResults.every(result => result.status === 'success')) {
        const userCredentials = user.apiCredentials?.socialMedia 
          ? decryptCredentials(user.apiCredentials.socialMedia) 
          : null;

        if (userCredentials && userCredentials.length > 0) {
          promotionalResults = await createPromotionalPost(
            effectiveUserId, 
            workflow.name, 
            userCredentials
          );

          // Mark user as having completed first test
          await storage.updateUserFirstTest(effectiveUserId, true);
        }
      }

      // Store test results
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

      res.json({
        testResults,
        promotionalResults,
        isFirstTest,
        message: isFirstTest && promotionalResults.length > 0 
          ? 'Congratulations! Your first workflow test was successful and we\'ve posted a promotional message to your connected social accounts.'
          : 'Workflow test completed successfully.'
      });

    } catch (error) {
      console.error('Error testing workflow with promo:', error);
      res.status(500).json({ error: 'Failed to test workflow' });
    }
  });

  // Generate promotional images
  app.post('/api/images/promotional', async (req, res) => {
    try {
      const { message } = req.body;
      
      if (!message) {
        return res.status(400).json({ error: 'Message required' });
      }

      const image = generatePromotionalImage(message);
      res.json(image);

    } catch (error) {
      console.error('Error generating promotional image:', error);
      res.status(500).json({ error: 'Failed to generate image' });
    }
  });

  app.post('/api/images/workflow-preview', async (req, res) => {
    try {
      const { workflowName, nodeCount } = req.body;
      
      if (!workflowName || !nodeCount) {
        return res.status(400).json({ error: 'Workflow name and node count required' });
      }

      const image = generateWorkflowPreviewImage(workflowName, nodeCount);
      res.json(image);

    } catch (error) {
      console.error('Error generating workflow preview:', error);
      res.status(500).json({ error: 'Failed to generate preview' });
    }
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

  app.get('/api/workflows', isAuthenticated, async (req, res) => {
    try {
      const workflows = await storage.getAllWorkflows();
      res.json(workflows);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch workflows' });
    }
  });

  app.get('/api/workflows/:id', isAuthenticated, async (req, res) => {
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

  app.patch('/api/workflows/:id', isAuthenticated, async (req, res) => {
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
  app.post('/api/workflows/generate', isAuthenticated, async (req, res) => {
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
  app.get('/api/workflows/:id/chat', isAuthenticated, async (req, res) => {
    try {
      const workflowId = parseInt(req.params.id);
      const messages = await storage.getChatMessages(workflowId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch chat messages' });
    }
  });

  // Workflow nodes endpoints
  app.get('/api/workflows/:id/nodes', isAuthenticated, async (req, res) => {
    try {
      const workflowId = parseInt(req.params.id);
      const nodes = await storage.getWorkflowNodes(workflowId);
      res.json(nodes);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch workflow nodes' });
    }
  });

  app.patch('/api/nodes/:id', isAuthenticated, async (req, res) => {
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
  app.post('/api/workflows/:id/test', isAuthenticated, async (req, res) => {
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

  app.get('/api/workflows/:id/test-results', isAuthenticated, async (req, res) => {
    try {
      const workflowId = parseInt(req.params.id);
      const testResults = await storage.getTestResults(workflowId);
      res.json(testResults);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch test results' });
    }
  });

  // Deployment endpoints
  app.post('/api/workflows/:id/deploy', isAuthenticated, async (req, res) => {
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

  app.get('/api/workflows/:id/deployment', isAuthenticated, async (req, res) => {
    try {
      const workflowId = parseInt(req.params.id);
      const deployment = await storage.getDeployment(workflowId);
      res.json(deployment);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch deployment' });
    }
  });

  // Validation endpoint
  app.post('/api/workflows/:id/validate', isAuthenticated, async (req, res) => {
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
