const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const cloudinary = require("cloudinary").v2;
require("dotenv").config();

// ==========================================
// 1. INITIALIZE EXPRESS APP
// ==========================================
const app = express();

// ==========================================
// 2. MIDDLEWARES
// ==========================================
app.use(cors()); 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==========================================
// 3. CLOUDINARY CONFIGURATION
// ==========================================
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "dkr39qcf",
  api_key: process.env.CLOUDINARY_API_KEY || "885325683187895",
  api_secret: process.env.CLOUDINARY_API_SECRET || "D-Lc7OD3bIQ_ciZysLKFIYS4Gpg"
});
console.log("📸 Cloudinary Service Configured.");

// ==========================================
// 4. ROUTE MOUNTING (SARE ROUTES AUTOMATICALLY LINK HONGE)
// ==========================================

// 1. Booking Routes
try {
  const bookingRoutes = require("./routes/bookingRoutes");
  app.use("/api/bookings", bookingRoutes);
  console.log("✓ Booking Routes Mounted");
} catch (e) {
  console.log("⚠️ bookingRoutes file nahi mili, skipping.");
}

// 2. Amenity Routes (Dropdown Fix)
try {
  const amenityRoutes = require("./routes/amenityRoutes");
  app.use("/api/amenities", amenityRoutes);
  console.log("✓ Amenity Routes Mounted");
} catch (e) {
  console.log("⚠️ amenityRoutes file nahi mili, skipping.");
}

// 3. Dashboard Routes (Dashboard Network Error Fix)
try {
  const dashboardRoutes = require("./routes/dashboardRoutes"); 
  app.use("/api/dashboard", dashboardRoutes);
  console.log("✓ Dashboard Routes Mounted");
} catch (e) {
  try {
    // Agar file ka naam dashboardRoute.js (without s) hai toh:
    const dashboardRoute = require("./routes/dashboardRoute");
    app.use("/api/dashboard", dashboardRoute);
    console.log("✓ Dashboard Route Mounted");
  } catch (err) {
    console.log("⚠️ Dashboard routes file nahi mili, skipping.");
  }
}

// 4. User Routes
try {
  const userRoutes = require("./routes/userRoutes");
  app.use("/api/users", userRoutes);
  console.log("✓ User Routes Mounted");
} catch (e) {
  console.log("⚠️ userRoutes file nahi mili, skipping.");
}

// 5. Property/Project Routes (Agar aapke paas hain)
try {
  const propertyRoutes = require("./routes/propertyRoutes");
  app.use("/api/properties", propertyRoutes);
  console.log("✓ Property Routes Mounted");
} catch (e) { /* file nahi mili */ }

try {
  const projectRoutes = require("./routes/projectRoutes");
  app.use("/api/projects", projectRoutes);
  console.log("✓ Project Routes Mounted");
} catch (e) { /* file nahi mili */ }

// 6. Tenant Routes
try {
  const tenantRoutes = require("./routes/tenantRoutes");
  app.use("/api/tenants", tenantRoutes);
  console.log("✓ Tenant Routes Mounted");
} catch (e) {
  console.log("⚠️ tenantRoutes file nahi mili.", e.message);
}
try {
  console.log("Loading maintenance routes...");

  const maintenanceRoutes = require("./routes/mainteinanceRoutes");

  app.use("/api/maintenance", maintenanceRoutes);

  console.log("✓ Maintenance Routes Mounted");

} catch (e) {

  console.error("Maintenance Route Error:", e);

}
// 7. Maintenance Routes
try {
  const maintenanceRoutes = require("./routes/maintenanceRoutes");
  app.use("/api/maintenance", maintenanceRoutes);
  console.log("✓ Maintenance Routes Mounted");
} catch (e) {
  console.log("⚠️ maintenanceRoutes file nahi mili.", e.message);
}
try {
  console.log("Loading maintenance routes...");

  const maintenanceRoutes = require("./routes/mainteinanceRoutes");

  app.use("/api/maintenance", maintenanceRoutes);

  console.log("✓ Maintenance Routes Mounted");

} catch (e) {

  console.error("Maintenance Route Error:", e);

}
// Root health-check endpoint
app.get("/", (req, res) => {
  res.json({ status: "online", message: "Project Management Backend running smoothly." });
});

// ==========================================
// 5. DATABASE CONNECTION & SERVER LIFECYCLE
// ==========================================
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/project_management";

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("💾 MongoDB Connected Successfully!");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port: ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Critical Database Connection Drop:", err.message);
  });