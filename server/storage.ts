import { 
  workflows, 
  chatMessages, 
  workflowNodes, 
  deployments, 
  testResults,
  type Workflow, 
  type InsertWorkflow,
  type ChatMessage,
  type InsertChatMessage,
  type WorkflowNode,
  type InsertWorkflowNode,
  type Deployment,
  type InsertDeployment,
  type TestResult,
  type InsertTestResult
} from "@shared/schema";

export interface IStorage {
  // Workflows
  createWorkflow(workflow: InsertWorkflow): Promise<Workflow>;
  getWorkflow(id: number): Promise<Workflow | undefined>;
  getAllWorkflows(): Promise<Workflow[]>;
  updateWorkflow(id: number, updates: Partial<InsertWorkflow>): Promise<Workflow>;
  
  // Chat Messages
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatMessages(workflowId: number): Promise<ChatMessage[]>;
  
  // Workflow Nodes
  createWorkflowNode(node: InsertWorkflowNode): Promise<WorkflowNode>;
  getWorkflowNodes(workflowId: number): Promise<WorkflowNode[]>;
  updateWorkflowNode(id: number, updates: Partial<InsertWorkflowNode>): Promise<WorkflowNode>;
  
  // Deployments
  createDeployment(deployment: InsertDeployment): Promise<Deployment>;
  getDeployment(workflowId: number): Promise<Deployment | undefined>;
  updateDeployment(id: number, updates: Partial<InsertDeployment>): Promise<Deployment>;
  
  // Test Results
  createTestResult(result: InsertTestResult): Promise<TestResult>;
  getTestResults(workflowId: number): Promise<TestResult[]>;
}

export class MemStorage implements IStorage {
  private workflows: Map<number, Workflow>;
  private chatMessages: Map<number, ChatMessage>;
  private workflowNodes: Map<number, WorkflowNode>;
  private deployments: Map<number, Deployment>;
  private testResults: Map<number, TestResult>;
  private currentWorkflowId: number;
  private currentMessageId: number;
  private currentNodeId: number;
  private currentDeploymentId: number;
  private currentTestResultId: number;

  constructor() {
    this.workflows = new Map();
    this.chatMessages = new Map();
    this.workflowNodes = new Map();
    this.deployments = new Map();
    this.testResults = new Map();
    this.currentWorkflowId = 1;
    this.currentMessageId = 1;
    this.currentNodeId = 1;
    this.currentDeploymentId = 1;
    this.currentTestResultId = 1;
  }

  // Workflows
  async createWorkflow(insertWorkflow: InsertWorkflow): Promise<Workflow> {
    const id = this.currentWorkflowId++;
    const now = new Date();
    const workflow: Workflow = { 
      ...insertWorkflow, 
      id, 
      createdAt: now,
      updatedAt: now
    };
    this.workflows.set(id, workflow);
    return workflow;
  }

  async getWorkflow(id: number): Promise<Workflow | undefined> {
    return this.workflows.get(id);
  }

  async getAllWorkflows(): Promise<Workflow[]> {
    return Array.from(this.workflows.values());
  }

  async updateWorkflow(id: number, updates: Partial<InsertWorkflow>): Promise<Workflow> {
    const workflow = this.workflows.get(id);
    if (!workflow) {
      throw new Error(`Workflow with id ${id} not found`);
    }
    const updatedWorkflow = { 
      ...workflow, 
      ...updates, 
      updatedAt: new Date() 
    };
    this.workflows.set(id, updatedWorkflow);
    return updatedWorkflow;
  }

  // Chat Messages
  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = this.currentMessageId++;
    const message: ChatMessage = { 
      ...insertMessage, 
      id, 
      timestamp: new Date()
    };
    this.chatMessages.set(id, message);
    return message;
  }

  async getChatMessages(workflowId: number): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(msg => msg.workflowId === workflowId)
      .sort((a, b) => a.timestamp!.getTime() - b.timestamp!.getTime());
  }

  // Workflow Nodes
  async createWorkflowNode(insertNode: InsertWorkflowNode): Promise<WorkflowNode> {
    const id = this.currentNodeId++;
    const node: WorkflowNode = { ...insertNode, id };
    this.workflowNodes.set(id, node);
    return node;
  }

  async getWorkflowNodes(workflowId: number): Promise<WorkflowNode[]> {
    return Array.from(this.workflowNodes.values())
      .filter(node => node.workflowId === workflowId);
  }

  async updateWorkflowNode(id: number, updates: Partial<InsertWorkflowNode>): Promise<WorkflowNode> {
    const node = this.workflowNodes.get(id);
    if (!node) {
      throw new Error(`WorkflowNode with id ${id} not found`);
    }
    const updatedNode = { ...node, ...updates };
    this.workflowNodes.set(id, updatedNode);
    return updatedNode;
  }

  // Deployments
  async createDeployment(insertDeployment: InsertDeployment): Promise<Deployment> {
    const id = this.currentDeploymentId++;
    const deployment: Deployment = { 
      ...insertDeployment, 
      id, 
      createdAt: new Date()
    };
    this.deployments.set(id, deployment);
    return deployment;
  }

  async getDeployment(workflowId: number): Promise<Deployment | undefined> {
    return Array.from(this.deployments.values())
      .find(deployment => deployment.workflowId === workflowId);
  }

  async updateDeployment(id: number, updates: Partial<InsertDeployment>): Promise<Deployment> {
    const deployment = this.deployments.get(id);
    if (!deployment) {
      throw new Error(`Deployment with id ${id} not found`);
    }
    const updatedDeployment = { ...deployment, ...updates };
    this.deployments.set(id, updatedDeployment);
    return updatedDeployment;
  }

  // Test Results
  async createTestResult(insertResult: InsertTestResult): Promise<TestResult> {
    const id = this.currentTestResultId++;
    const result: TestResult = { 
      ...insertResult, 
      id, 
      timestamp: new Date()
    };
    this.testResults.set(id, result);
    return result;
  }

  async getTestResults(workflowId: number): Promise<TestResult[]> {
    return Array.from(this.testResults.values())
      .filter(result => result.workflowId === workflowId)
      .sort((a, b) => a.timestamp!.getTime() - b.timestamp!.getTime());
  }
}

export const storage = new MemStorage();
