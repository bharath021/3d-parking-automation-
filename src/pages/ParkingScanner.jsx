import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import QrScanner from "react-qr-scanner";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ParkingScanner() {
  const [scanResult, setScanResult] = useState("");
  const navigate = useNavigate();

  const handleScan = (data) => {
    if (data) {
      const result = data.text || data;
      setScanResult(result);

      toast.success(`✅ QR Code scanned: ${result}`, {
        position: "top-center",
        autoClose: 2000,
      });

      setTimeout(() => {
        navigate("/signature");
      }, 2200);
    }
  };

  const handleError = (err) => {
    console.error(err);
    toast.error("⚠️ Failed to scan QR code", { position: "top-center" });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200 px-4">
      {/* Page Title */}
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
        🚗 Vehicle parked at{" "}
        <span className="text-red-600">Tower A</span>,{" "}
        <span className="text-red-600">Floor 3</span>,{" "}
        <span className="text-red-600">Block B</span>
      </h1>

      {/* Scanner Box */}
      <div className="w-80 h-80 bg-white shadow-2xl rounded-2xl border border-gray-200 overflow-hidden flex items-center justify-center">
        <QrScanner
          delay={300}
          onError={handleError}
          onScan={handleScan}
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Last Scan Result */}
      {scanResult && (
        <div className="mt-6 bg-green-50 border border-green-200 rounded-lg px-4 py-2 text-green-700 text-sm shadow">
          ✅ Last Scan: <span className="font-semibold">{scanResult}</span>
        </div>
      )}

      {/* Toast Container */}
      <ToastContainer />
    </div>
  );
}
