import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ChatProvider } from "./contexts/ChatContext";
import { AppProvider } from "./contexts/AppContext";
import Login from "./pages/Login";
import Chat from "./pages/Chat";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import { useEffect, useState } from "react";

function Router() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<"dashboard" | "chat">("dashboard");
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("acolhimento_user");
    if (user) {
      setIsAuthenticated(true);
      setUserName(JSON.parse(user).name);
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando Acolhimento...</p>
        </div>
      </div>
    );
  }

  return (
    <Switch>
      {!isAuthenticated ? (
        <>
          <Route path={"/"} component={() => <Login setIsAuthenticated={setIsAuthenticated} />} />
          <Route path={"/login"} component={() => <Login setIsAuthenticated={setIsAuthenticated} />} />
          <Route path="/:rest*" component={NotFound} />
        </>
      ) : (
        <>
          <Route path={"/"} component={() => (
            currentPage === "dashboard" ? (
              <Dashboard 
                setIsAuthenticated={setIsAuthenticated} 
                userName={userName}
                onNavigateToChat={() => setCurrentPage("chat")}
              />
            ) : (
              <Chat 
                setIsAuthenticated={setIsAuthenticated}
                onNavigateToDashboard={() => setCurrentPage("dashboard")}
              />
            )
          )} />
          <Route path={"/dashboard"} component={() => (
            <Dashboard 
              setIsAuthenticated={setIsAuthenticated} 
              userName={userName}
              onNavigateToChat={() => setCurrentPage("chat")}
            />
          )} />
          <Route path={"/chat"} component={() => (
            <Chat 
              setIsAuthenticated={setIsAuthenticated}
              onNavigateToDashboard={() => setCurrentPage("dashboard")}
            />
          )} />
          <Route path="/:rest*" component={NotFound} />
        </>
      )}
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <ChatProvider>
          <AppProvider>
            <TooltipProvider>
              <Toaster />
              <Router />
            </TooltipProvider>
          </AppProvider>
        </ChatProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
