import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Properties from "./pages/Properties";
import PropertyDetails from "./pages/PropertyDetails";
import Maintenance from "./pages/Maintenance";
import Amenities from "./pages/Amenities";
import Tenants from "./pages/Tenants";
import TenantDetails from "./pages/TenantDetails";

// 🎯 SAHI IMPORT (Bina kisi galat bracket ke)
import Bookings from "./pages/Bookings"; 

function App() {
  return (
    <Routes>
      {/* Saare dashboard layout ke pages ek saath nested hain */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/amenities" element={<Amenities />} />
        
        {/* 🎯 BILKUL SAHI POSITION FOR BOOKINGS ROUTE */}
        <Route path="/bookings" element={<Bookings />} />

        <Route path="/tenants" element={<Tenants />} />
        <Route path="/tenants/:id" element={<TenantDetails />} />
      </Route>

      {/* Layout ke baahar waale routes */}
      <Route path="/properties/:id" element={<PropertyDetails />} />
    </Routes>
  );
}

export default App;