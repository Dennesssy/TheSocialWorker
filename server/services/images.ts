// Free image generation service using SVG and CSS gradients
export interface GeneratedImage {
  url: string;
  format: 'svg' | 'data-url';
  width: number;
  height: number;
  description: string;
}

export function generatePromotionalImage(message: string): GeneratedImage {
  const gradients = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  ];

  const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
  
  const svgContent = `
    <svg width="1080" height="1080" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Background -->
      <rect width="100%" height="100%" fill="url(#bg)"/>
      
      <!-- Geometric shapes -->
      <polygon points="200,200 400,300 300,500 100,400" fill="rgba(255,255,255,0.1)" />
      <circle cx="800" cy="300" r="120" fill="rgba(255,255,255,0.05)" />
      <polygon points="700,700 900,800 800,1000 600,900" fill="rgba(255,255,255,0.08)" />
      
      <!-- Main text -->
      <text x="540" y="400" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="white" filter="url(#glow)">
        🤖 AI AUTOMATION
      </text>
      
      <text x="540" y="480" text-anchor="middle" font-family="Arial, sans-serif" font-size="36" fill="rgba(255,255,255,0.9)">
        ${message.substring(0, 50)}${message.length > 50 ? '...' : ''}
      </text>
      
      <text x="540" y="650" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="rgba(255,255,255,0.8)">
        Try N8n AI Studio FREE
      </text>
      
      <!-- Decorative elements -->
      <circle cx="150" cy="150" r="5" fill="white" opacity="0.8">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="900" cy="900" r="8" fill="white" opacity="0.6">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite"/>
      </circle>
      <circle cx="950" cy="150" r="6" fill="white" opacity="0.7">
        <animate attributeName="opacity" values="0.2;1;0.2" dur="2.5s" repeatCount="indefinite"/>
      </circle>
    </svg>
  `;

  const dataUrl = `data:image/svg+xml;base64,${Buffer.from(svgContent).toString('base64')}`;

  return {
    url: dataUrl,
    format: 'data-url',
    width: 1080,
    height: 1080,
    description: `Promotional image for: ${message}`
  };
}

export function generateWorkflowPreviewImage(workflowName: string, nodeCount: number): GeneratedImage {
  const svgContent = `
    <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="techBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#1e293b;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#0f172a;stop-opacity:1" />
        </linearGradient>
      </defs>
      
      <!-- Background -->
      <rect width="100%" height="100%" fill="url(#techBg)"/>
      
      <!-- Grid pattern -->
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
      
      <!-- Workflow nodes -->
      ${Array.from({length: Math.min(nodeCount, 6)}, (_, i) => {
        const x = 150 + (i % 3) * 200;
        const y = 200 + Math.floor(i / 3) * 150;
        return `
          <circle cx="${x}" cy="${y}" r="25" fill="#3b82f6" stroke="#60a5fa" stroke-width="2"/>
          <text x="${x}" y="${y + 5}" text-anchor="middle" font-family="Arial" font-size="12" fill="white">${i + 1}</text>
        `;
      }).join('')}
      
      <!-- Connections -->
      ${Array.from({length: Math.min(nodeCount - 1, 5)}, (_, i) => {
        const x1 = 150 + (i % 3) * 200;
        const y1 = 200 + Math.floor(i / 3) * 150;
        const x2 = 150 + ((i + 1) % 3) * 200;
        const y2 = 200 + Math.floor((i + 1) / 3) * 150;
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5,5"/>`;
      }).join('')}
      
      <!-- Title -->
      <text x="400" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="white">
        ${workflowName}
      </text>
      
      <text x="400" y="110" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="rgba(255,255,255,0.7)">
        ${nodeCount} nodes • AI Generated
      </text>
    </svg>
  `;

  const dataUrl = `data:image/svg+xml;base64,${Buffer.from(svgContent).toString('base64')}`;

  return {
    url: dataUrl,
    format: 'data-url',
    width: 800,
    height: 600,
    description: `Preview image for workflow: ${workflowName}`
  };
}