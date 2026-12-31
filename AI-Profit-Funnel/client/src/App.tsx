import { Switch, Route } from "wouter";
import { lazy, Suspense } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import QuizLandingPage from "@/pages/quiz-landing";
import VSLPage from "@/pages/vsl";
import AdminStatsPage from "@/pages/admin-stats";
import ImpressumPage from "@/pages/impressum";
import DatenschutzPage from "@/pages/datenschutz";
import AgbKiKlickPage from "@/pages/agb-ki-klick";
import ErfolgsgarantieKiKlickPage from "@/pages/erfolgsgarantie-ki-klick";
import DankePage from "@/pages/danke";
import VertriebsbewerbungDguPage from "@/pages/vertriebsbewerbung-dgu";

const AnlageAgbPage = lazy(() => import("@/pages/anlage-agb"));

function Router() {
  return (
    <Switch>
      <Route path="/" component={QuizLandingPage} />
      <Route path="/varianteA">
        <QuizLandingPage variant="A" />
      </Route>
      <Route path="/varianteB">
        <QuizLandingPage variant="B" />
      </Route>
      <Route path="/vsl" component={VSLPage} />
      <Route path="/danke" component={DankePage} />
      <Route path="/impressum" component={ImpressumPage} />
      <Route path="/datenschutz" component={DatenschutzPage} />
      <Route path="/garantie" component={ErfolgsgarantieKiKlickPage} />
      <Route path="/agbkiklick" component={AgbKiKlickPage} />
      <Route path="/erfolgsgarantiekiklick" component={ErfolgsgarantieKiKlickPage} />
      <Route path="/vertriebsbewerbung-dgu" component={VertriebsbewerbungDguPage} />
      <Route path="/anlage-agb">
        <Suspense fallback={<p className="p-8">Dokument wird geladen …</p>}>
          <AnlageAgbPage />
        </Suspense>
      </Route>
      <Route path="/admin/stats" component={AdminStatsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
