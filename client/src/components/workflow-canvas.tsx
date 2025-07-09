import { useState, useRef } from 'react';
import { PolygonCard, HexagonIcon } from './polygon-card';
import { FlowingConnection } from './flowing-connection';
import { Button } from '@/components/ui/button';
import { Plus, Github, Brain, MessageSquare, Save, Play } from 'lucide-react';
import type { WorkflowNode } from '@shared/schema';

interface WorkflowCanvasProps {
  workflowId: number;
  nodes: WorkflowNode[];
  onNodeSelect: (node: WorkflowNode) => void;
  onSave: () => void;
  onTest: () => void;
}

const nodeTypeIcons = {
  'github': Github,
  'openai': Brain,
  'slack': MessageSquare,
  'webhook': Plus,
  'default': Plus,
};

const nodeTypeColors = {
  'github': 'purple' as const,
  'openai': 'emerald' as const,
  'slack': 'blue' as const,
  'webhook': 'teal' as const,
  'default': 'teal' as const,
};

export function WorkflowCanvas({ workflowId, nodes, onNodeSelect, onSave, onTest }: WorkflowCanvasProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const getNodeIcon = (nodeType: string) => {
    const type = nodeType.split('.').pop()?.toLowerCase() || 'default';
    return nodeTypeIcons[type as keyof typeof nodeTypeIcons] || nodeTypeIcons.default;
  };

  const getNodeColor = (nodeType: string) => {
    const type = nodeType.split('.').pop()?.toLowerCase() || 'default';
    return nodeTypeColors[type as keyof typeof nodeTypeColors] || nodeTypeColors.default;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'configured': return 'text-green-400';
      case 'pending': return 'text-yellow-400';
      case 'error': return 'text-red-400';
      default: return 'text-metal-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'configured': return '● Configured';
      case 'pending': return '● Pending Config';
      case 'error': return '● Error';
      default: return '● Unknown';
    }
  };

  const handleNodeClick = (node: WorkflowNode) => {
    setSelectedNodeId(node.nodeId);
    onNodeSelect(node);
  };

  return (
    <PolygonCard>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold metal-text">Visual Workflow Builder</h3>
        <div className="flex items-center space-x-2">
          <Button 
            onClick={onSave}
            className="polygon-clip bg-chrome-gradient text-metal-800 hover:shadow-lg"
            size="sm"
          >
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          <Button 
            onClick={onTest}
            className="polygon-clip bg-green-600 text-white hover:shadow-lg"
            size="sm"
          >
            <Play className="w-4 h-4 mr-2" />
            Test
          </Button>
        </div>
      </div>
      
      <div 
        ref={canvasRef}
        className="bg-metal-800 rounded-lg p-6 min-h-96 relative overflow-hidden"
        style={{ 
          backgroundImage: 'radial-gradient(circle, #64748b 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          backgroundOpacity: 0.2
        }}
      >
        {nodes.length === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-metal-400">
              <Plus className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">No workflow nodes yet</p>
              <p className="text-sm">Generate a workflow from a prompt to get started</p>
            </div>
          </div>
        ) : (
          <>
            {/* Render connections between nodes */}
            {nodes.map((node, index) => {
              if (index === 0) return null;
              const prevNode = nodes[index - 1];
              const currentPos = node.position as { x: number; y: number } || { x: 100 + index * 300, y: 200 };
              const prevPos = prevNode.position as { x: number; y: number } || { x: 100 + (index - 1) * 300, y: 200 };
              
              return (
                <FlowingConnection
                  key={`${prevNode.nodeId}-${node.nodeId}`}
                  startX={prevPos.x + 192} // 192 = node width (48 * 4)
                  startY={prevPos.y + 32}  // 32 = half node height
                  endX={currentPos.x}
                  endY={currentPos.y + 32}
                />
              );
            })}

            {/* Render nodes */}
            {nodes.map((node, index) => {
              const position = node.position as { x: number; y: number } || { x: 100 + index * 300, y: 200 };
              const Icon = getNodeIcon(node.nodeType);
              const color = getNodeColor(node.nodeType);
              const isSelected = selectedNodeId === node.nodeId;
              
              return (
                <div
                  key={node.nodeId}
                  className={`absolute polygon-card w-48 cursor-pointer transition-all duration-300 ${
                    isSelected ? 'ring-2 ring-teal-400 scale-105' : 'hover:scale-105'
                  }`}
                  style={{ 
                    left: position.x, 
                    top: position.y,
                    background: isSelected 
                      ? 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)'
                      : 'linear-gradient(135deg, #475569 0%, #334155 100%)'
                  }}
                  onClick={() => handleNodeClick(node)}
                >
                  <div className="p-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <HexagonIcon className="w-8 h-8" color={color}>
                        <Icon className="text-white text-sm" />
                      </HexagonIcon>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-white truncate">{node.name}</h4>
                        <p className="text-xs text-metal-200 truncate">{node.nodeType.split('.').pop()}</p>
                      </div>
                    </div>
                    <div className="text-xs">
                      <div className="flex justify-between items-center">
                        <span className="text-metal-300">Status:</span>
                        <span className={getStatusColor(node.status || 'pending')}>
                          {getStatusText(node.status || 'pending')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        )}

        {/* Add Node Button */}
        <Button 
          className="absolute bottom-4 right-4 w-12 h-12 bg-teal-metal rounded-full hover:scale-105 transition-transform animate-pulse-glow"
          size="icon"
          onClick={() => {
            // TODO: Implement add node functionality
            console.log('Add new node');
          }}
        >
          <Plus className="w-6 h-6 text-white" />
        </Button>
      </div>
    </PolygonCard>
  );
}
