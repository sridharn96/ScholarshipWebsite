import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Scholarships from "./pages/Scholarships";
import ScholarshipDetail from "./pages/ScholarshipDetail";
import Apply from "./pages/Apply";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import HowItWorks from "./pages/HowItWorks";
import ForOrganizations from "./pages/ForOrganizations";
import StudentDashboard from "./pages/student/Dashboard";
import StudentApplications from "./pages/student/Applications";
import StudentProfile from "./pages/student/Profile";
import StudentNotifications from "./pages/student/Notifications";
import OrgDashboard from "./pages/org/Dashboard";
import CreateScholarship from "./pages/org/CreateScholarship";
import OrgScholarships from "./pages/org/Scholarships";
import OrgScholarshipDetails from "./pages/org/ScholarshipDetails";
import OrgApplications from "./pages/org/Applications";
import OrgApplicationDetails from "./pages/org/ApplicationDetails";
import OrgSettings from "./pages/org/Settings";
import NotFound from "./pages/NotFound";
const queryClient = new QueryClient();
const App = () => (<QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Index />}/>
          <Route path="/scholarships" element={<Scholarships />}/>
          <Route path="/scholarship/:id" element={<ScholarshipDetail />}/>
          <Route path="/apply/:id" element={<Apply />}/>
          <Route path="/login" element={<Login />}/>
          <Route path="/register" element={<Register />}/>
          <Route path="/forgot-password" element={<ForgotPassword />}/>
          <Route path="/how-it-works" element={<HowItWorks />}/>
          <Route path="/for-organizations" element={<ForOrganizations />}/>
          
          {/* Student Routes */}
          <Route path="/student/dashboard" element={<StudentDashboard />}/>
          <Route path="/student/applications" element={<StudentApplications />}/>
          <Route path="/student/profile" element={<StudentProfile />}/>
          <Route path="/student/notifications" element={<StudentNotifications />}/>
          
          {/* Organization Routes */}
          <Route path="/org/dashboard" element={<OrgDashboard />}/>
          <Route path="/org/create" element={<CreateScholarship />}/>
          <Route path="/org/scholarships" element={<OrgScholarships />}/>
          <Route path="/org/scholarships/:id" element={<OrgScholarshipDetails />}/>
          <Route path="/org/applications" element={<OrgApplications />}/>
          <Route path="/org/applications/:id" element={<OrgApplicationDetails />}/>
          <Route path="/org/settings" element={<OrgSettings />}/>
          <Route path="/org/login" element={<Login />}/>
          <Route path="/org/register" element={<Register />}/>
          
          {/* Catch-all */}
          <Route path="*" element={<NotFound />}/>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>);
export default App;
