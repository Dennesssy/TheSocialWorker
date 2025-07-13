import { 
  workflows, 
  chatMessages, 
  workflowNodes, 
  deployments, 
  testResults,
  users,
  type User,
  type UpsertUser,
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
  // User operations (required for authentication)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserUsage(id: string, promptCount: number, cost: number): Promise<User>;
  resetMonthlyLimits(id: string): Promise<User>;
  updateUserCredentials(id: string, credentials: any): Promise<User>;
  updateUserFirstTest(id: string, completed: boolean): Promise<User>;
  
  // Workflows
  createWorkflow(workflow: InsertWorkflow): Promise<Workflow>;
  getWorkflow(id: number): Promise<Workflow | undefined>;
  getAllWorkflows(): Promise<Workflow[]>;
  getUserWorkflows(userId: string): Promise<Workflow[]>;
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
  private users: Map<string, User>;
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
    this.users = new Map();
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

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existingUser = this.users.get(userData.id);
    const user: User = {
      ...userData,
      createdAt: existingUser?.createdAt || new Date(),
      updatedAt: new Date(),
    } as User;
    
    this.users.set(userData.id, user);
    return user;
  }

  async updateUserUsage(id: string, promptCount: number, cost: number): Promise<User> {
    const user = this.users.get(id);
    if (!user) {
      throw new Error(`User with id ${id} not found`);
    }

    const updatedUser: User = {
      ...user,
      promptCount: (user.promptCount || 0) + promptCount,
      monthlySpend: String(parseFloat(user.monthlySpend || "0") + cost),
      updatedAt: new Date(),
    };
    
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async resetMonthlyLimits(id: string): Promise<User> {
    const user = this.users.get(id);
    if (!user) {
      throw new Error(`User with id ${id} not found`);
    }

    const updatedUser: User = {
      ...user,
      promptCount: 0,
      monthlySpend: "0.00",
      lastResetDate: new Date(),
      updatedAt: new Date(),
    };
    
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async updateUserCredentials(id: string, credentials: any): Promise<User> {
    const user = this.users.get(id);
    if (!user) {
      throw new Error(`User with id ${id} not found`);
    }

    const updatedUser: User = {
      ...user,
      apiCredentials: credentials,
      updatedAt: new Date(),
    };

    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async updateUserFirstTest(id: string, completed: boolean): Promise<User> {
    const user = this.users.get(id);
    if (!user) {
      throw new Error(`User with id ${id} not found`);
    }

    const updatedUser: User = {
      ...user,
      hasCompletedFirstTest: completed,
      updatedAt: new Date(),
    };

    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getUserWorkflows(userId: string): Promise<Workflow[]> {
    return Array.from(this.workflows.values()).filter(w => w.userId === userId);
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
