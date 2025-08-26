import { pgTable, text, serial, integer, boolean, timestamp, jsonb, varchar, decimal, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for authentication
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for authentication and billing
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: text("role").default("user"), // user, admin
  promptCount: integer("prompt_count").default(0),
  monthlySpend: decimal("monthly_spend", { precision: 10, scale: 2 }).default("0.00"),
  lastResetDate: timestamp("last_reset_date").defaultNow(),
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  apiCredentials: jsonb("api_credentials"), // encrypted storage for user's own API keys
  hasCompletedFirstTest: boolean("has_completed_first_test").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const workflows = pgTable("workflows", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id),
  name: text("name").notNull(),
  description: text("description"),
  prompt: text("prompt").notNull(),
  n8nWorkflow: jsonb("n8n_workflow"),
  status: text("status").notNull().default("draft"), // draft, testing, deploying, deployed, failed
  cost: decimal("cost", { precision: 10, scale: 4 }).default("0.0000"), // API cost tracking
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  workflowId: integer("workflow_id").references(() => workflows.id),
  role: text("role").notNull(), // user, assistant
  content: text("content").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const workflowNodes = pgTable("workflow_nodes", {
  id: serial("id").primaryKey(),
  workflowId: integer("workflow_id").references(() => workflows.id),
  nodeId: text("node_id").notNull(),
  nodeType: text("node_type").notNull(),
  name: text("name").notNull(),
  position: jsonb("position"), // { x: number, y: number }
  configuration: jsonb("configuration"),
  status: text("status").default("pending"), // pending, configured, error
});

export const deployments = pgTable("deployments", {
  id: serial("id").primaryKey(),
  workflowId: integer("workflow_id").references(() => workflows.id),
  status: text("status").notNull(), // validating, testing, building, deploying, deployed, failed
  environment: text("environment").default("production"),
  region: text("region").default("us-east-1"),
  buildTime: integer("build_time"), // in seconds
  healthScore: integer("health_score"), // percentage
  logs: text("logs"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const testResults = pgTable("test_results", {
  id: serial("id").primaryKey(),
  workflowId: integer("workflow_id").references(() => workflows.id),
  nodeId: text("node_id").notNull(),
  status: text("status").notNull(), // success, error, warning
  executionTime: integer("execution_time"), // in ms
  output: jsonb("output"),
  errorMessage: text("error_message"),
  timestamp: timestamp("timestamp").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  createdAt: true,
  updatedAt: true,
});

export const insertWorkflowSchema = createInsertSchema(workflows).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  timestamp: true,
});

export const insertWorkflowNodeSchema = createInsertSchema(workflowNodes).omit({
  id: true,
});

export const insertDeploymentSchema = createInsertSchema(deployments).omit({
  id: true,
  createdAt: true,
});

export const insertTestResultSchema = createInsertSchema(testResults).omit({
  id: true,
  timestamp: true,
});

// Types
export type User = typeof users.$inferSelect;
export type UpsertUser = typeof users.$inferInsert;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Workflow = typeof workflows.$inferSelect;
export type InsertWorkflow = z.infer<typeof insertWorkflowSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type WorkflowNode = typeof workflowNodes.$inferSelect;
export type InsertWorkflowNode = z.infer<typeof insertWorkflowNodeSchema>;
export type Deployment = typeof deployments.$inferSelect;
export type InsertDeployment = z.infer<typeof insertDeploymentSchema>;
export type TestResult = typeof testResults.$inferSelect;
export type InsertTestResult = z.infer<typeof insertTestResultSchema>;

// N8n Node Schema
export const N8nNodeSchema = z.object({
  type: z.string().regex(/^n8n\.nodes\./, 'Node type must start with "n8n.nodes."'),
  parameters: z.object({
    // Example parameters (customize based on actual node parameters)
    webhookUrl: z.string().url().optional(),
    // Add other parameters as needed
  }),
});

export const N8nWorkflowSchema = z.object({
  nodes: z.array(N8nNodeSchema),
  // Add other workflow-level validations
});

export type N8nNode = z.infer<typeof N8nNodeSchema>;
export type N8nWorkflow = z.infer<typeof N8nWorkflowSchema>;
