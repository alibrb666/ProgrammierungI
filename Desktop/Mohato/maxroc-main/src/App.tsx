import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AppLayout } from "@/components/layout/AppLayout";
import Home from "./pages/Home.tsx";
import Login from "./pages/auth/Login.tsx";
import Register from "./pages/auth/Register.tsx";
import Leads from "./pages/Leads.tsx";
import Orders from "./pages/Orders.tsx";
import Placeholder from "./pages/Placeholder.tsx";
import ConfirmedRate from "./pages/ConfirmedRate.tsx";
import DeliveredRate from "./pages/DeliveredRate.tsx";
import Support from "./pages/Support.tsx";
import MyProducts from "./pages/products/MyProducts.tsx";
import ProductsCodDrop from "./pages/products/ProductsCodDrop.tsx";
import Stocks from "./pages/products/Stocks.tsx";
import NewRequest from "./pages/sourcing/NewRequest.tsx";
import MyRequests from "./pages/sourcing/MyRequests.tsx";
import MyPurchases from "./pages/sourcing/MyPurchases.tsx";
import Chat from "./pages/sourcing/Chat.tsx";
import SourcingTracking from "./pages/sourcing/SourcingTracking.tsx";
import Statistics from "./pages/sales/Statistics.tsx";
import Stores from "./pages/sales/Stores.tsx";
import Simulator from "./pages/accounting/Simulator.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route element={<AppLayout />}>
              <Route path="/sales/leads" element={<Leads />} />
              <Route path="/dashboard" element={<Navigate to="/dashboard/confirmed-rate" replace />} />
              <Route path="/dashboard/confirmed-rate" element={<ConfirmedRate />} />
              <Route path="/dashboard/delivered-rate" element={<DeliveredRate />} />
              <Route path="/sourcing" element={<Navigate to="/sourcing/new-request" replace />} />
              <Route path="/sourcing/new-request" element={<NewRequest />} />
              <Route path="/sourcing/my-requests" element={<MyRequests />} />
              <Route path="/sourcing/my-purchases" element={<MyPurchases />} />
              <Route path="/sourcing/chat" element={<Chat />} />
              <Route path="/sourcing/tracking" element={<SourcingTracking />} />
              <Route path="/cod-drop" element={<Placeholder title="COD Drop" />} />
              <Route path="/products" element={<Navigate to="/products/my-products" replace />} />
              <Route path="/products/my-products" element={<MyProducts />} />
              <Route path="/products/cod-drop" element={<ProductsCodDrop />} />
              <Route path="/products/stocks" element={<Stocks />} />
              <Route path="/sales" element={<Navigate to="/sales/leads" replace />} />
              <Route path="/sales/orders" element={<Orders />} />
              <Route path="/sales/tracking" element={<Placeholder title="Tracking" />} />
              <Route path="/sales/statistics" element={<Statistics />} />
              <Route path="/sales/stores" element={<Stores />} />
              <Route path="/accounting" element={<Navigate to="/accounting/my-invoices" replace />} />
              <Route path="/accounting/my-invoices" element={<Placeholder title="My Invoices" />} />
              <Route path="/accounting/simulator" element={<Simulator />} />
              <Route path="/support" element={<Support />} />
            </Route>
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
