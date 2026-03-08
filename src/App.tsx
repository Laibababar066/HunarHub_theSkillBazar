import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AuthProvider } from "./contexts/AuthContext";
import Index from "./pages/Index";
import BrowseTasks from "./pages/BrowseTasks";
import PostTask from "./pages/PostTask";
import NotesMarket from "./pages/NotesMarket";
import Dashboard from "./pages/Dashboard";
import Guidelines from "./pages/Guidelines";
import Auth from "./pages/Auth";
import EditProfile from "./pages/EditProfile";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Navbar />
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/browse" element={<BrowseTasks />} />
              <Route path="/post-task" element={<PostTask />} />
              <Route path="/notes" element={<NotesMarket />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/guidelines" element={<Guidelines />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/edit-profile" element={<EditProfile />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
          <Footer />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
