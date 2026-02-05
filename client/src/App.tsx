import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import Home from "@/pages/home";
import NotFound from "@/pages/not-found";
import Adventures from "@/pages/adventures/index";
import VirtualTours from "@/pages/adventures/virtual";
import BookingSuccess from "@/pages/booking/success";
import Contact from "@/pages/contact";
import Login from "@/pages/auth/login";
import ExperienceBooking from "@/pages/booking/experience";
import SafarisPage from "@/pages/safaris/index";
import SafariDetails from "@/pages/safaris/details";
import TransfersPage from "@/pages/transfers/index";
import AboutPage from "@/pages/about/index";
import SafariCMS from "@/pages/admin/safari-cms";
import FleetAdmin from "@/pages/admin/fleet";
import CommissionsAdmin from "@/pages/admin/commissions";
import ExperiencesCMS from "@/pages/admin/experiences-cms";
import TransfersCMS from "@/pages/admin/transfers-cms";
import SMSManagement from "@/pages/admin/sms-management";
import DriverVerification from "@/pages/admin/driver-verification";
import AdminDashboard from "@/pages/dashboard/admin/index";
import DriverDashboard from "@/pages/dashboard/driver/index";
import HostDashboard from "@/pages/dashboard/host/index";
import ClientDashboard from "@/pages/dashboard/client/index";
import PartnerDashboard from "@/pages/dashboard/partner/index";
import PricingPage from "@/pages/pricing";
import SubscriptionSuccess from "@/pages/subscription/success";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/adventures" component={Adventures} />
      <Route path="/adventures/virtual" component={VirtualTours} />
      <Route path="/virtual-tours" component={VirtualTours} />
      <Route path="/safaris" component={SafarisPage} />
      <Route path="/safaris/:slug" component={SafariDetails} />
      <Route path="/transfers" component={TransfersPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/booking/experience/:id" component={ExperienceBooking} />
      <Route path="/booking-success" component={BookingSuccess} />
      <Route path="/contact" component={Contact} />
      <Route path="/login" component={Login} />
      <Route path="/admin-dashboard" component={AdminDashboard} />
      <Route path="/admin/safari-cms" component={SafariCMS} />
      <Route path="/admin/fleet" component={FleetAdmin} />
      <Route path="/admin/commissions" component={CommissionsAdmin} />
      <Route path="/admin/experiences-cms" component={ExperiencesCMS} />
      <Route path="/admin/transfers-cms" component={TransfersCMS} />
      <Route path="/admin/sms-management" component={SMSManagement} />
      <Route path="/admin/driver-verification" component={DriverVerification} />
      <Route path="/driver-dashboard" component={DriverDashboard} />
      <Route path="/host-dashboard" component={HostDashboard} />
      <Route path="/client-dashboard" component={ClientDashboard} />
      <Route path="/partner-dashboard" component={PartnerDashboard} />
      <Route path="/pricing" component={PricingPage} />
      <Route path="/subscription/success" component={SubscriptionSuccess} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark" storageKey="jambo-ui-theme">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
