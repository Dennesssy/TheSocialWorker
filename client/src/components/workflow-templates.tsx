import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HexagonIcon, PolygonCard } from '@/components/polygon-card';
import { workflowTemplates, getTemplatesByCategory, searchTemplates, type WorkflowTemplate } from '@shared/workflow-templates';
import { 
  Search, 
  Play, 
  Clock, 
  Users, 
  Zap, 
  TrendingUp,
  BarChart3,
  MessageSquare,
  Lightbulb,
  Music,
  Target,
  Youtube,
  Instagram,
  Twitter,
  Music4,
  Smartphone,
  Star,
  CheckCircle,
  ArrowRight,
  Download,
  Copy
} from 'lucide-react';

interface WorkflowTemplatesProps {
  onSelectTemplate?: (template: WorkflowTemplate) => void;
  showAllTemplates?: boolean;
}

const categoryIcons = {
  'content-creation': Lightbulb,
  'social-media': Smartphone,
  'analytics': BarChart3,
  'engagement': MessageSquare,
  'productivity': Target
};

const difficultyColors = {
  'beginner': 'text-green-400 border-green-400',
  'intermediate': 'text-yellow-400 border-yellow-400',
  'advanced': 'text-red-400 border-red-400'
};

const platformIcons = {
  'YouTube': Youtube,
  'Instagram': Instagram,
  'Twitter': Twitter,
  'Spotify': Music4,
  'TikTok': Smartphone,
  'LinkedIn': Users,
  'Discord': MessageSquare
};

export function WorkflowTemplates({ onSelectTemplate, showAllTemplates = false }: WorkflowTemplatesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTemplate, setSelectedTemplate] = useState<WorkflowTemplate | null>(null);

  const categories = [
    { id: 'all', name: 'All Templates', icon: Star },
    { id: 'content-creation', name: 'Content Creation', icon: Lightbulb },
    { id: 'social-media', name: 'Social Media', icon: Smartphone },
    { id: 'analytics', name: 'Analytics', icon: BarChart3 },
    { id: 'engagement', name: 'Engagement', icon: MessageSquare },
    { id: 'productivity', name: 'Productivity', icon: Target }
  ];

  const filteredTemplates = searchQuery 
    ? searchTemplates(searchQuery)
    : selectedCategory === 'all' 
      ? workflowTemplates 
      : getTemplatesByCategory(selectedCategory);

  const displayTemplates = showAllTemplates ? filteredTemplates : filteredTemplates.slice(0, 6);

  const handleTemplateSelect = (template: WorkflowTemplate) => {
    setSelectedTemplate(template);
    onSelectTemplate?.(template);
  };

  const handleUseTemplate = (template: WorkflowTemplate) => {
    // Copy the n8n workflow to clipboard
    navigator.clipboard.writeText(JSON.stringify(template.n8nWorkflow, null, 2));
    // Navigate to workflow builder with template
    window.location.href = `/builder?template=${template.id}`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Workflow Templates
        </h2>
        <p className="text-gray-300 text-lg">
          Start with proven automation workflows designed for content creators
        </p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-600 text-white"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="flex items-center space-x-2"
            >
              <category.icon className="w-4 h-4" />
              <span>{category.name}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayTemplates.map((template, index) => {
          const CategoryIcon = categoryIcons[template.category];
          
          return (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <PolygonCard 
                className="h-full cursor-pointer hover:scale-105 transition-transform"
                onClick={() => handleTemplateSelect(template)}
              >
                <div className="p-6 space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <HexagonIcon color="blue" glow className="w-12 h-12">
                        <CategoryIcon className="text-white" />
                      </HexagonIcon>
                      <div>
                        <h3 className="font-semibold text-white text-lg">
                          {template.name}
                        </h3>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${difficultyColors[template.difficulty]}`}
                        >
                          {template.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {template.description}
                  </p>

                  {/* Platforms */}
                  <div className="flex flex-wrap gap-2">
                    {template.platforms.slice(0, 4).map((platform) => {
                      const PlatformIcon = platformIcons[platform as keyof typeof platformIcons] || Smartphone;
                      return (
                        <div
                          key={platform}
                          className="flex items-center space-x-1 bg-gray-700/50 rounded-full px-2 py-1"
                        >
                          <PlatformIcon className="w-3 h-3 text-gray-400" />
                          <span className="text-xs text-gray-400">{platform}</span>
                        </div>
                      );
                    })}
                    {template.platforms.length > 4 && (
                      <span className="text-xs text-gray-400 px-2 py-1">
                        +{template.platforms.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Benefits */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-white">Key Benefits:</h4>
                    <ul className="space-y-1">
                      {template.benefits.slice(0, 3).map((benefit, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-xs text-gray-300">
                          <CheckCircle className="w-3 h-3 text-green-400" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                    <div className="flex items-center space-x-4 text-xs text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{template.estimatedTime}</span>
                      </div>
                    </div>
                    
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleUseTemplate(template);
                      }}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Use Template
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </div>
              </PolygonCard>
            </motion.div>
          );
        })}
      </div>

      {/* Show More Button */}
      {!showAllTemplates && filteredTemplates.length > 6 && (
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => window.location.href = '/templates'}
          >
            View All {filteredTemplates.length} Templates
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      )}

      {/* Template Detail Modal */}
      {selectedTemplate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedTemplate(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gray-900 rounded-lg border border-gray-700 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <HexagonIcon color="blue" glow className="w-16 h-16">
                    {React.createElement(categoryIcons[selectedTemplate.category], {
                      className: "text-white text-xl"
                    })}
                  </HexagonIcon>
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {selectedTemplate.name}
                    </h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge 
                        variant="outline" 
                        className={difficultyColors[selectedTemplate.difficulty]}
                      >
                        {selectedTemplate.difficulty}
                      </Badge>
                      <span className="text-sm text-gray-400">
                        • {selectedTemplate.estimatedTime} setup
                      </span>
                    </div>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedTemplate(null)}
                >
                  ✕
                </Button>
              </div>

              {/* Description */}
              <div>
                <h4 className="font-semibold text-white mb-2">Description</h4>
                <p className="text-gray-300">{selectedTemplate.description}</p>
              </div>

              {/* Use Case */}
              <div>
                <h4 className="font-semibold text-white mb-2">Perfect For</h4>
                <p className="text-gray-300">{selectedTemplate.useCase}</p>
              </div>

              {/* Benefits */}
              <div>
                <h4 className="font-semibold text-white mb-2">Benefits</h4>
                <ul className="space-y-2">
                  {selectedTemplate.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-gray-300">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Requirements */}
              <div>
                <h4 className="font-semibold text-white mb-2">Requirements</h4>
                <ul className="space-y-2">
                  {selectedTemplate.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-gray-300">
                      <div className="w-2 h-2 bg-blue-400 rounded-full" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Platforms */}
              <div>
                <h4 className="font-semibold text-white mb-2">Supported Platforms</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTemplate.platforms.map((platform) => {
                    const PlatformIcon = platformIcons[platform as keyof typeof platformIcons] || Smartphone;
                    return (
                      <div
                        key={platform}
                        className="flex items-center space-x-2 bg-gray-700/50 rounded-lg px-3 py-2"
                      >
                        <PlatformIcon className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-300">{platform}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-3 pt-4 border-t border-gray-700">
                <Button
                  onClick={() => handleUseTemplate(selectedTemplate)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Use This Template
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => {
                    navigator.clipboard.writeText(JSON.stringify(selectedTemplate.n8nWorkflow, null, 2));
                    // Could add a toast notification here
                  }}
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy JSON
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}