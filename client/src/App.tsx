/*
 * App.tsx — Neo-Singularity Holdings Limited
 * Design: Swiss Modernism 2.0 + Professional Enterprise
 * VI: Deep Navy #0A1628 | Silver Grey #A0AEC0 | Teal #00C4A7
 */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import Home from "./pages/Home";
import About from "./pages/About";
import HKLabor from "./pages/HKLabor";
import CrossBorder from "./pages/CrossBorder";
import Consulting from "./pages/Consulting";
import NewsDetail from "./pages/NewsDetail";
import AdminNews from "./pages/AdminNews";
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/about"} component={About} />
      <Route path={"/services/hk-labor"} component={HKLabor} />
      <Route path={"/services/cross-border"} component={CrossBorder} />
      <Route path={"/services/consulting"} component={Consulting} />
      <Route path={"/news/:id"} component={NewsDetail} />
      <Route path={"/404"} component={NotFound} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
