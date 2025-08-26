import OpenAI from "openai";

// Require a valid API key in production to avoid unintended external calls
const resolvedOpenAIKey = process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR;
if (!resolvedOpenAIKey && process.env.NODE_ENV === 'production') {
  throw new Error('OPENAI_API_KEY must be set in production');
}
const openai = new OpenAI({ 
  apiKey: resolvedOpenAIKey
});

export interface N8nWorkflowNode {
  id: string;
  name: string;
  type: string;
  position: { x: number; y: number };
  parameters?: Record<string, any>;
  credentials?: Record<string, string>;
}

export interface N8nWorkflowConnection {
  source: string;
  target: string;
  sourceIndex?: number;
  targetIndex?: number;
}

export interface GeneratedWorkflow {
  name: string;
  description: string;
  nodes: N8nWorkflowNode[];
  connections: N8nWorkflowConnection[];
  tags: string[];
}

export async function generateWorkflowFromPrompt(prompt: string): Promise<GeneratedWorkflow> {
  try {
    const systemPrompt = `You are an expert N8n workflow automation assistant. Generate a complete N8n workflow configuration from natural language descriptions.

Rules:
1. Always respond with valid JSON in the specified format
2. Use realistic N8n node types (e.g., "n8n-nodes-base.httpRequest", "n8n-nodes-base.webhook", "n8n-nodes-base.openAi", "n8n-nodes-base.slack", "n8n-nodes-base.github")
3. Position nodes in a logical left-to-right flow (start at x:100, increment by 300)
4. Include appropriate parameters for each node type
5. Create meaningful connections between nodes
6. Add relevant tags for categorization

Common N8n node types:
- Triggers: webhook, cron, manual, githubTrigger, slackTrigger
- AI: openAi, anthropic, huggingFace
- Communication: slack, discord, email, whatsapp
- Data: httpRequest, json, xml, csv
- Logic: if, switch, merge, split
- Storage: googleSheets, airtable, notion, database

Format your response as JSON with this structure:
{
  "name": "Workflow Name",
  "description": "Brief description",
  "nodes": [
    {
      "id": "unique-node-id",
      "name": "Display Name",
      "type": "n8n-nodes-base.nodeType",
      "position": {"x": 100, "y": 200},
      "parameters": {},
      "credentials": {}
    }
  ],
  "connections": [
    {
      "source": "source-node-id",
      "target": "target-node-id"
    }
  ],
  "tags": ["tag1", "tag2"]
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Generate an N8n workflow for: ${prompt}` }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const workflowData = JSON.parse(response.choices[0].message.content!);
    return workflowData as GeneratedWorkflow;
  } catch (error) {
    throw new Error(`Failed to generate workflow: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function generateChatResponse(
  userMessage: string, 
  context: { 
    workflowName?: string; 
    currentNodes?: any[]; 
    chatHistory?: Array<{role: string, content: string}> 
  }
): Promise<string> {
  try {
    const systemPrompt = `You are an expert N8n workflow automation assistant. Help users configure, troubleshoot, and optimize their workflows.

Guidelines:
1. Provide clear, actionable guidance
2. Reference specific N8n nodes and configurations when relevant
3. Ask clarifying questions when needed
4. Suggest best practices for workflow design
5. Help with credential setup, API configurations, and testing
6. Be concise but thorough in explanations

Current workflow context: ${context.workflowName || 'No workflow selected'}
Current nodes: ${context.currentNodes?.length || 0} nodes configured`;

    const messages = [
      { role: "system", content: systemPrompt },
      ...(context.chatHistory || []).slice(-10), // Last 10 messages for context
      { role: "user", content: userMessage }
    ];

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages,
      temperature: 0.8,
      max_tokens: 500,
    });

    return response.choices[0].message.content || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    throw new Error(`Failed to generate chat response: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function validateWorkflowConfiguration(workflow: any): Promise<{
  isValid: boolean;
  errors: string[];
  suggestions: string[];
}> {
  try {
    const systemPrompt = `You are an N8n workflow validation expert. Analyze the provided workflow configuration and identify potential issues.

Respond with JSON in this format:
{
  "isValid": boolean,
  "errors": ["critical error messages"],
  "suggestions": ["optimization suggestions"]
}

Check for:
1. Missing required parameters
2. Invalid node connections
3. Authentication/credential issues
4. Performance concerns
5. Best practice violations`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Validate this N8n workflow: ${JSON.stringify(workflow)}` }
      ],
      response_format: { type: "json_object" },
    });

    return JSON.parse(response.choices[0].message.content!);
  } catch (error) {
    throw new Error(`Failed to validate workflow: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
