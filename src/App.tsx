import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import NameEntry from "./pages/NameEntry";
import Quiz from "./pages/Quiz";
import Congratulations from "./pages/Congratulations";
import Withdrawal from "./pages/Withdrawal";
import Activation from "./pages/Activation";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/nome" element={<NameEntry />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/parabens" element={<Congratulations />} />
          <Route path="/retirada" element={<Withdrawal />} />
          <Route path="/ativacao" element={<Activation />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
