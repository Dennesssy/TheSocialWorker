# Workflow Automation Platform

## Overview

This is a full-stack web application that enables users to create, configure, test, and deploy automated workflows using n8n integration. The platform provides an AI-powered chat assistant, visual workflow builder, real-time testing capabilities, and automated deployment pipeline.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **UI Components**: Radix UI primitives with custom shadcn/ui components
- **Styling**: Tailwind CSS with custom dark theme and metallic color palette
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **WebSocket**: Real-time communication for chat functionality using 'ws' library
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Cloud Database**: Neon serverless PostgreSQL for production hosting

### Development Setup
- **Monorepo Structure**: Shared TypeScript schemas between client and server
- **Hot Reload**: Vite middleware integrated with Express for seamless development
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)

## Key Components

### Chat Assistant
- Real-time WebSocket communication for AI-powered assistance
- Contextual help based on current workflow state and chat history
- Integration with OpenAI for intelligent responses about workflow automation

### Workflow Builder
- Visual canvas for drag-and-drop workflow creation
- Node-based interface with support for various automation types (GitHub, OpenAI, Slack, webhooks)
- Real-time updates and configuration management
- Popular template system with predefined automation patterns

### Configuration Management
- Dynamic node configuration panels with form validation
- Support for API keys, credentials, and parameter management
- Real-time configuration persistence and validation

### Testing System
- Comprehensive workflow testing with node-level results
- Mock n8n service integration for simulation
- Real-time test result reporting and error handling

### Deployment Pipeline
- Multi-stage deployment process (validation → testing → building → deploying → live)
- Environment and region selection capabilities
- Health monitoring and build time tracking
- Automated rollback capabilities

## Data Flow

1. **Workflow Creation**: User creates workflow via natural language prompt or template selection
2. **AI Processing**: OpenAI generates structured n8n workflow configuration from prompt
3. **Visual Editing**: User refines workflow using visual canvas with real-time updates
4. **Configuration**: Individual nodes are configured with required parameters and credentials
5. **Testing**: Workflow is validated and tested with mock or real data
6. **Deployment**: Multi-stage pipeline deploys workflow to production environment
7. **Monitoring**: Real-time health monitoring and performance tracking

## External Dependencies

### AI Services
- **OpenAI API**: For workflow generation and chat assistance
- **Model**: Uses GPT-4o for advanced reasoning capabilities

### Database
- **Neon PostgreSQL**: Serverless PostgreSQL for production workloads
- **Drizzle ORM**: Type-safe database operations with schema management

### Workflow Engine
- **n8n Integration**: External workflow automation service
- **Mock Service**: Development-time simulation of n8n API

### UI Components
- **Radix UI**: Accessible, unstyled React components
- **Tailwind CSS**: Utility-first CSS framework with dark gray theme
- **Framer Motion**: React animation library for enhanced interactions
- **Custom Components**: Chrome-styled polygon cards, hexagon icons with glow effects, flowing connections with gradients

## Deployment Strategy

### Development
- Local development with Vite dev server
- Hot module replacement for fast iteration
- Integrated Express server with WebSocket support

### Production
- Static build generation with Vite
- Express server bundled with esbuild
- PostgreSQL database migrations via Drizzle
- Environment-based configuration management

### Database Management
- Schema definitions in shared TypeScript files
- Automated migrations with `drizzle-kit push`
- Type-safe database operations with Drizzle ORM

## Changelog

```
Changelog:
- July 09, 2025. Theme redesign with dark grays and chrome-like bezels, enhanced React animations
- July 02, 2025. Initial setup
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```