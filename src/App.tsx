import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Games from "./pages/Games";
import GamePage from "./pages/games/[gameId]";
import Playground from "./pages/Playground";
import ChallengePage from "./pages/playground/[challengeId]";
import AI from "./pages/AI";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import BackgroundAnimation from "./components/BackgroundAnimation";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Layout>
            {/* Background gradient effects */}
            <div className="absolute inset-0 -z-10">
              <BackgroundAnimation />
            </div>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/games" element={<Games />} />
              <Route path="/games/:gameId" element={<GamePage />} />
              <Route path="/playground" element={<Playground />} />
              <Route
                path="/playground/:challengeId"
                element={<ChallengePage />}
              />
              <Route path="/ai" element={<AI />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
