// src/routes/routes.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Shell
import AppShell from "../shell/AppShell.jsx";

// Health / legacy
import SafeStart from "../pages/SafeStart.jsx";
import App from "../App";

// Auth
import Login from "../pages/Login.jsx";

// Car list & details
import CarList from "../pages/CarList.jsx";
import CarDetails from "../pages/CarDetails.jsx";

// Other pages
import CustomerDetailsPage from "../pages/CustomerDetailsPage.jsx";
import VehicleDetailsPage from "../pages/VehicleDetailsPage.jsx";
import VhcDetailsPage from "../pages/VhcDetailsPage.jsx";
import CarModelSelection from "../pages/CarModelSelection.jsx";
import SchematicPage from "../pages/SchematicPage.jsx";
import VHCInspection from "../pages/VHCInspections.jsx";
import SignaturePage from "../pages/SignatureVhc.jsx";
import ParkingScanner from "../pages/ParkingScanner.jsx";
import ParkingLayout3D from "../pages/ParkingLayout3D.jsx";
import InitialRequest from "../pages/InitialRequest.jsx";
import AddJobs from "../pages/AddJobs.jsx";
import OverviewReport from "../pages/OverviewReport.jsx";
import DriverRequest from "../pages/DriverRequest.jsx";
import Dashboard from "../pages/DashBoard.jsx";
import RoboticParkingDeck from "../pages/RoboticParkingDeck.jsx";
import ChangePassword from "../pages/ChangePassword.jsx";
import PartsAssignment from "../pages/PartsAssignment.jsx";
import Appointment from "../pages/Appointment.jsx";
import TechnicianAssignment from "../pages/TechnicianAssignment.jsx";
import Tracking3D from "../pages/Tracking3D.jsx";

// NEW: QR-based tracking page
import CarTracking from "../pages/CarTracking.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Landing = Login */}
      <Route path="/" element={<Login />} />

      {/* Health/legacy */}
      <Route path="/health" element={<SafeStart />} />
      <Route path="/home" element={<App />} />

      {/* Everything inside the app shell (TopBar + content) */}
      <Route element={<AppShell />}>
        {/* Cars */}
        <Route path="/cars" element={<CarList />} />
        <Route path="/cars/:reg" element={<CarDetails />} />

        {/* Dashboard & modules */}
        <Route path="/dashBoard" element={<Dashboard />} />
        <Route path="/customer-details/:jobId" element={<CustomerDetailsPage />} />
        <Route path="/vehicle-details" element={<VehicleDetailsPage />} />
        <Route path="/vhc-details" element={<VhcDetailsPage />} />
        <Route path="/carModelSelection" element={<CarModelSelection />} />
        <Route path="/schematic" element={<SchematicPage />} />
        <Route path="/vhc-inspection" element={<VHCInspection />} />
        <Route path="/signature" element={<SignaturePage />} />
        <Route path="/parking-scanner" element={<ParkingScanner />} />
        <Route path="/parkingLayout" element={<ParkingLayout3D />} />
        <Route path="/parkingLayoutNew" element={<RoboticParkingDeck />} />
        <Route path="/3d" element={<Tracking3D />} />
        <Route path="/initialRequest" element={<InitialRequest />} />
        <Route path="/addJobs" element={<AddJobs />} />
        <Route path="/reports" element={<OverviewReport />} />
        <Route path="/driverRequest" element={<DriverRequest />} />
        <Route path="/changePassword" element={<ChangePassword />} />
        <Route path="/partsAssignment" element={<PartsAssignment />} />
        <Route path="/appointments" element={<Appointment />} />
        <Route path="/techAssignment" element={<TechnicianAssignment />} />

        {/* NEW: QR-based tracking route (scan → /track/:carId) */}
        <Route path="/track/:carId" element={<CarTracking />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}