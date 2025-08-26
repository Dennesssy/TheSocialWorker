import { N8nWorkflowSchema } from '../../../shared/schema';

export interface PopularTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  usage: string;
  tags: string[];
}

export const popularTemplates: PopularTemplate[] = [
  {
    id: 'tiktok-clip-generator',
    name: 'TikTok Clip Generator',
    description: 'Generate viral TikTok clips from podcasts using AI highlights and automated editing.',
    category: 'Content Creation',
    icon: 'video',
    usage: '1.2k uses',
    tags: ['video', 'ai', 'social-media']
  },
  {
    id: 'seo-blog-generator',
    name: 'SEO Blog Generator',
    description: 'Auto-generate SEO-optimized blog posts and publish directly to WordPress with AI analysis.',
    category: 'Content Creation',
    icon: 'chart-line',
    usage: '856 uses',
    tags: ['seo', 'wordpress', 'ai']
  },
  {
    id: 'whatsapp-ai-bot',
    name: 'WhatsApp AI Bot',
    description: 'Intelligent WhatsApp bot with Google Docs knowledge base for automated customer support.',
    category: 'Customer Support',
    icon: 'comments',
    usage: '743 uses',
    tags: ['whatsapp', 'ai', 'support']
  },
  {
    id: 'lead-analysis-automation',
    name: 'Lead Analysis & Outreach',
    description: 'Analyze incoming leads with AI and send personalized email outreach campaigns.',
    category: 'Sales',
    icon: 'users',
    usage: '612 uses',
    tags: ['crm', 'email', 'ai']
  },
  {
    id: 'document-parsing-mistral',
    name: 'Document Parser with Mistral',
    description: 'Parse documents and extract key information using Mistral OCR and AI processing.',
    category: 'Document Processing',
    icon: 'file-text',
    usage: '489 uses',
    tags: ['ocr', 'documents', 'ai']
  },
  {
    id: 'social-media-automation',
    name: 'Multi-Platform Social Media',
    description: 'Post content across multiple social platforms with AI-generated captions and hashtags.',
    category: 'Social Media',
    icon: 'share-2',
    usage: '934 uses',
    tags: ['social', 'automation', 'ai']
  }
];

export function getTemplatesByCategory(category?: string): PopularTemplate[] {
  if (!category) return popularTemplates;
  return popularTemplates.filter(template => template.category === category);
}

export function searchTemplates(query: string): PopularTemplate[] {
  const lowercaseQuery = query.toLowerCase();
  return popularTemplates.filter(template => 
    template.name.toLowerCase().includes(lowercaseQuery) ||
    template.description.toLowerCase().includes(lowercaseQuery) ||
    template.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
}

export function getNodeTypeColor(nodeType: string): string {
  const type = nodeType.split('.').pop()?.toLowerCase();
  switch (type) {
    case 'github': return 'from-purple-600 to-purple-700';
    case 'openai': return 'from-emerald-600 to-emerald-700';
    case 'slack': return 'from-blue-600 to-blue-700';
    case 'webhook': return 'from-orange-600 to-orange-700';
    case 'email': return 'from-red-600 to-red-700';
    case 'database': return 'from-indigo-600 to-indigo-700';
    default: return 'from-gray-600 to-gray-700';
  }
}

export function formatExecutionTime(milliseconds: number): string {
  if (milliseconds < 1000) {
    return `${milliseconds}ms`;
  }
  return `${(milliseconds / 1000).toFixed(1)}s`;
}

export function generatePromptSuggestions(): string[] {
  return [
    "Create a workflow that monitors my GitHub repo for new issues, analyzes the sentiment using OpenAI, and posts a summary to Slack with different reactions based on priority level.",
    "Build an automation that takes podcast episodes, generates TikTok-style clips using AI, adds captions, and posts them to social media platforms.",
    "Set up a workflow that scrapes job listings from multiple websites, filters them based on my criteria, and sends me a daily digest via email.",
    "Create a customer support bot that monitors WhatsApp messages, uses AI to understand queries, searches our knowledge base, and provides automated responses.",
    "Build a content creation pipeline that takes blog topics, generates SEO-optimized articles using AI, creates social media posts, and schedules them across platforms.",
    "Set up lead qualification automation that analyzes new form submissions, scores them using AI, and routes high-priority leads to sales team with personalized outreach."
  ];
}

export function validateWorkflow(workflow: any) {
  return N8nWorkflowSchema.safeParse(workflow);
}
