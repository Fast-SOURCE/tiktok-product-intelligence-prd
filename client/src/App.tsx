import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import TrendMonitor from "./pages/TrendMonitor";
import CompetitorTracker from "./pages/CompetitorTracker";
import PricingStrategy from "./pages/PricingStrategy";
import RoiPredictor from "./pages/RoiPredictor";
import NotFound from "./pages/NotFound";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/trends" component={TrendMonitor} />
        <Route path="/competitors" component={CompetitorTracker} />
        <Route path="/pricing" component={PricingStrategy} />
        <Route path="/roi" component={RoiPredictor} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
