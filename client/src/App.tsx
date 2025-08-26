import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Landing from "@/pages/landing";
import WorkflowBuilder from "@/pages/workflow-builder";
import Dashboard from "@/pages/dashboard";
import Onboarding from "@/pages/onboarding";
import Templates from "@/pages/templates";
import WhatIsN8n from "@/pages/what-is-n8n";
import AutomationGuide from "@/pages/automation-guide";
import BlogAutomationContent from "@/pages/blog-automation-content";
import BlogAppleShortcuts from "@/pages/blog-apple-shortcuts";
import NotFound from "@/pages/not-found";
import Templates from "@/pages/templates";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/templates" component={Templates} />
      <Route path="/builder" component={WorkflowBuilder} />
      <Route path="/workflow/:id" component={WorkflowBuilder} />
      <Route path="/what-is-n8n" component={WhatIsN8n} />
      <Route path="/automation-guide" component={AutomationGuide} />
      <Route path="/templates" component={Templates} />
      <Route path="/blog/maximize-content-minimize-complacency" component={BlogAutomationContent} />
      <Route path="/blog/apple-shortcuts-automation" component={BlogAppleShortcuts} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
