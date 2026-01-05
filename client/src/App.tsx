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

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/adventures" component={Adventures} />
      <Route path="/virtual-tours" component={VirtualTours} />
      <Route path="/booking/experience/:id" component={ExperienceBooking} />
      <Route path="/booking-success" component={BookingSuccess} />
      <Route path="/contact" component={Contact} />
      <Route path="/login" component={Login} />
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
