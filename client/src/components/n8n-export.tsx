import { motion } from "framer-motion";
import { Download, ExternalLink, Code, Rocket } from "lucide-react";
import { ChromeButton, HexagonIcon } from "@/components/polygon-card";
import { useToast } from "@/hooks/use-toast";
import type { Workflow } from '@shared/schema';

interface N8nExportProps {
  workflow: Workflow;
}

export function N8nExport({ workflow }: N8nExportProps) {
  const { toast } = useToast();

  const exportToN8nJSON = () => {
    if (!workflow.n8nWorkflow) {
      toast({
        title: "Export Failed",
        description: "No workflow data available to export",
        variant: "destructive",
      });
      return;
    }

    const n8nFormat = {
      name: workflow.name,
      nodes: workflow.n8nWorkflow.nodes?.map((node: any, index: number) => ({
        ...node,
        parameters: node.parameters || {},
        credentials: {},
        typeVersion: 1,
        id: node.id || `node-${index}`,
        position: node.position || [100 + index * 300, 200]
      })) || [],
      connections: workflow.n8nWorkflow.connections?.reduce((acc: any, conn: any) => {
        if (!acc[conn.source]) {
          acc[conn.source] = { main: [[]] };
        }
        acc[conn.source].main[0].push({
          node: conn.target,
          type: 'main',
          index: 0
        });
        return acc;
      }, {}) || {},
      settings: {
        executionOrder: 'v1'
      },
      meta: {
        templateCreatedBy: "N8n AI Studio",
        templateId: workflow.id,
        description: workflow.description,
        tags: ["social-media", "automation", "content-creator"]
      },
      pinData: {},
      versionId: "1.0.0"
    };

    const dataStr = JSON.stringify(n8nFormat, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${workflow.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_n8n_workflow.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Workflow Exported",
      description: "N8n workflow file downloaded successfully",
    });
  };

  const openInDaytona = () => {
    // This would create a Daytona workspace with n8n pre-configured
    const daytonaUrl = `https://daytona.io/new?template=n8n-content-creator&workflow=${encodeURIComponent(workflow.name)}`;
    window.open(daytonaUrl, '_blank');
    
    toast({
      title: "Opening Daytona Workspace",
      description: "Creating a development environment with n8n pre-installed",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-900/50 border border-gray-700 rounded-lg p-6"
    >
      <div className="flex items-center space-x-3 mb-6">
        <HexagonIcon className="w-10 h-10" color="green" glow>
          <Download className="text-white" />
        </HexagonIcon>
        <div>
          <h3 className="text-lg font-semibold text-white">Export & Deploy</h3>
          <p className="text-sm text-gray-400">Take your workflow to the next level</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Export to N8n */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gray-800/50 border border-gray-600 rounded-lg p-4"
        >
          <div className="flex items-center space-x-3 mb-3">
            <Code className="w-6 h-6 text-blue-400" />
            <h4 className="font-semibold text-white">Export to N8n</h4>
          </div>
          <p className="text-sm text-gray-300 mb-4">
            Download your workflow as an N8n JSON file that you can import directly into any N8n instance.
          </p>
          <ChromeButton 
            onClick={exportToN8nJSON}
            className="w-full"
            variant="primary"
          >
            <Download className="w-4 h-4 mr-2" />
            Download JSON
          </ChromeButton>
        </motion.div>

        {/* Open in Daytona */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gray-800/50 border border-gray-600 rounded-lg p-4"
        >
          <div className="flex items-center space-x-3 mb-3">
            <Rocket className="w-6 h-6 text-purple-400" />
            <h4 className="font-semibold text-white">Advanced Development</h4>
          </div>
          <p className="text-sm text-gray-300 mb-4">
            Open in Daytona for full N8n development environment with custom node capabilities.
          </p>
          <ChromeButton 
            onClick={openInDaytona}
            className="w-full"
            variant="accent"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Open in Daytona
          </ChromeButton>
        </motion.div>
      </div>

      {/* Instructions */}
      <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
        <h5 className="text-sm font-semibold text-blue-400 mb-2">Quick Start Guide</h5>
        <ul className="text-xs text-gray-300 space-y-1">
          <li>• Download the JSON file and import it into your N8n instance</li>
          <li>• Configure API credentials for each social media platform</li>
          <li>• Test the workflow with sample data before going live</li>
          <li>• Use Daytona for advanced customization and custom nodes</li>
        </ul>
      </div>
    </motion.div>
  );
}