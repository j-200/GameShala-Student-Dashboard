import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "./components/ui/toaster";
import { TooltipProvider } from "./components/ui/tooltip";
import { ProgressProvider } from "./context/ProgressContext";
import Home from "./pages/Home";
import Classes from "./pages/Classes";
import Subjects from "./pages/Subjects";
import Dashboard from "./pages/Dashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import QuizGame from "./pages/games/QuizGame";
import MatchingGame from "./pages/games/MatchingGame";
import NotFound from "./pages/not-found";
import { useEffect } from "react";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/classes" component={Classes} />
      <Route path="/classes/:board" component={Classes} />
      <Route path="/subjects/:board/:grade" component={Subjects} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/teacher" component={TeacherDashboard} />
      <Route path="/games/quiz/:lessonId" component={QuizGame} />
      <Route path="/games/matching/:lessonId" component={MatchingGame} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then((registration) => {
            console.log('SW registered: ', registration);
          })
          .catch((registrationError) => {
            console.log('SW registration failed: ', registrationError);
          });
      });
    }

    // Add dark theme class to html element
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ProgressProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ProgressProvider>
    </QueryClientProvider>
  );
}

export default App;