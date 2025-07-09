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
    <PolygonCard className="glass-panel">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-semibold chrome-text">Visual Workflow Builder</h3>
        <div className="flex items-center space-x-3">
          <Button 
            onClick={onSave}
            className="chrome-button polygon-clip text-gray-800 hover:shadow-xl"
            size="sm"
          >
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          <Button 
            onClick={onTest}
            className="chrome-button polygon-clip bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-xl"
            size="sm"
          >
            <Play className="w-4 h-4 mr-2" />
            Test
          </Button>
        </div>
      </div>
      
      <div 
        ref={canvasRef}
        className="bg-gray-850/50 rounded-xl p-8 min-h-96 relative overflow-hidden backdrop-blur-sm border border-gray-700"
        style={{ 
          backgroundImage: 'radial-gradient(circle, rgba(96, 165, 250, 0.1) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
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
                  className={`absolute w-56 cursor-pointer transition-all duration-300 ${
                    isSelected ? 'ring-2 ring-blue-400 scale-105 shadow-2xl' : 'hover:scale-105 hover:shadow-xl'
                  }`}
                  style={{ 
                    left: position.x, 
                    top: position.y
                  }}
                  onClick={() => handleNodeClick(node)}
                >
                  <div className={`polygon-card ${
                    isSelected 
                      ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20' 
                      : 'glass-panel'
                  }`}>
                    <div className="p-5">
                      <div className="flex items-center space-x-4 mb-3">
                        <HexagonIcon className="w-10 h-10" color={color} glow={isSelected}>
                          <Icon className="text-white" />
                        </HexagonIcon>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-white truncate text-lg">{node.name}</h4>
                          <p className="text-sm text-gray-300 truncate">{node.nodeType.split('.').pop()}</p>
                        </div>
                      </div>
                      <div className="text-sm">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Status:</span>
                          <span className={getStatusColor(node.status || 'pending')}>
                            {getStatusText(node.status || 'pending')}
                          </span>
                        </div>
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
          className="absolute bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full hover:scale-110 transition-all duration-300 animate-pulse-glow shadow-2xl"
          size="icon"
          onClick={() => {
            // TODO: Implement add node functionality
            console.log('Add new node');
          }}
        >
          <Plus className="w-7 h-7 text-white" />
        </Button>
      </div>
    </PolygonCard>
  );
}
