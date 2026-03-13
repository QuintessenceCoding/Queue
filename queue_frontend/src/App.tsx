import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueueProvider, useQueue } from "@/context/QueueContext";
import { BottomNav } from "@/components/BottomNav";

// Pages
import Onboarding from "./pages/Onboarding";
import QueueHome from "./pages/QueueHome";
import ModesPage from "./pages/Modes";
import DecisionPage from "./pages/Decision";
import HistoryPage from "./pages/History";
import SettingsPage from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Router wrapper that handles first-time redirect
function AppRoutes() {
  const { isFirstTime } = useQueue();

  return (
    <>
      <Routes>
        <Route 
          path="/" 
          element={isFirstTime ? <Navigate to="/onboarding" replace /> : <QueueHome />} 
        />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/modes" element={<ModesPage />} />
        <Route path="/decision" element={<DecisionPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <BottomNav />
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <QueueProvider>
          <AppRoutes />
        </QueueProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
