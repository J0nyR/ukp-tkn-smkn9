import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import MaterialsPage from "./pages/Materials";
import PracticePage from "./pages/practice/Index";
import EngineeringWatchPage from "./pages/practice/EngineeringWatch";
import AuxiliaryMachineryPage from "./pages/practice/AuxiliaryMachinery";
import AssessmentPage from "./pages/Assessment";
import NotFound from "./pages/NotFound";
import { Layout } from "./components/Layout";
import EngineeringWatchMaterialPage from "./pages/materials/EngineeringWatchMaterial";
import AuxiliaryMachineryMaterialPage from "./pages/materials/AuxiliaryMachineryMaterial";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/materi" element={<MaterialsPage />} />
            <Route path="/materi/engineering-watch" element={<EngineeringWatchMaterialPage />} />
            <Route path="/materi/auxiliary-machinery" element={<AuxiliaryMachineryMaterialPage />} />
            <Route path="/latihan" element={<PracticePage />} />
            <Route path="/latihan/engineering-watch" element={<EngineeringWatchPage />} />
            <Route path="/latihan/auxiliary-machinery" element={<AuxiliaryMachineryPage />} />
            <Route path="/asesmen" element={<AssessmentPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;