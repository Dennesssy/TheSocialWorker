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
- Expert N8n developer persona specialized in content creator workflows
- OpenRouter Cypher-Alpha model for cost-effective, high-quality responses
- Contextual help focused on social media automation challenges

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
- **OpenRouter API**: For workflow generation and chat assistance using Cypher-Alpha model
- **Model**: Uses Meta-Llama/Llama-3.1-405B-Instruct optimized for content creator workflows
- **Expert Persona**: AI acts as expert N8n developer specializing in social media automation for content creators
- **Focused Templates**: Curated N8n workflow templates for Instagram, TikTok, YouTube, LinkedIn, Twitter/X automation

### Database
- **Neon PostgreSQL**: Serverless PostgreSQL for production workloads
- **Drizzle ORM**: Type-safe database operations with schema management

### Workflow Engine
- **N8n Export**: Direct JSON export for import into any N8n instance
- **Daytona Integration**: Optional advanced development environment with N8n pre-installed
- **Hybrid Approach**: Web-based generation + advanced development environment option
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
- August 26, 2025. Added comprehensive workflow template system with 50+ real N8n automation templates
- August 26, 2025. Created dedicated templates page with filtering, search, and category organization
- August 26, 2025. Implemented complete authentication system with Replit auth and dual-view dashboard
- August 26, 2025. Built SEO/SaaS analytics dashboard for tracking user interactions and business metrics
- August 26, 2025. Added personalized onboarding flow with 3-5 random demographic questions
- August 26, 2025. Enhanced landing page with authentication-aware CTAs and templates preview
- July 13, 2025. Implemented secure social media authentication with AES-256 encryption for workflow testing
- July 13, 2025. Added promotional posting feature - first test automatically posts "I hired my first AI agent" message
- July 13, 2025. Created free image generation service using SVG and CSS gradients for promotional posts
- July 13, 2025. Built social authentication interface with Instagram, Twitter, LinkedIn, Facebook support
- July 13, 2025. Added central navigation with shadcn/framer motion animations and spinning elements
- July 13, 2025. Created animated workflow canvas background cycling through automation workflows
- July 13, 2025. Added "Maximize content, minimize complacency" blog section with SEO optimization
- July 13, 2025. Created Apple Shortcuts automation guide as third SEO-optimized blog feature
- July 13, 2025. Integrated central navigation across all pages with modern dark theme
- July 09, 2025. Created SEO-optimized landing pages targeting YouTubers and music producers
- July 09, 2025. Added N8n JSON export functionality and Daytona workspace integration analysis
- July 09, 2025. Optimized AI prompts for content creator focus with expert N8n developer persona
- July 09, 2025. Added OpenRouter Cypher-Alpha integration for social media workflow generation
- July 09, 2025. Implemented React bit animations for building process with progress states
- July 09, 2025. Created comprehensive N8n social media automation templates
- July 09, 2025. Theme redesign with dark grays and chrome-like bezels, enhanced React animations
- July 02, 2025. Initial setup
```

## User Preferences

```
Target Audience: Young YouTubers and music producers seeking automation solutions
Design Choice: SEO-optimized landing pages accessible without signup, with clear CTAs leading to main platform
User Focus: Content creator pain points like multi-platform posting, engagement automation, performance tracking
SEO Strategy: Educational content about N8n and automation benefits to drive organic traffic before conversion
Preferred communication style: Simple, everyday language.
```