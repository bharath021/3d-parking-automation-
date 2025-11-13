import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function VehicleDetailsPage() {
  const navigate = useNavigate();
  const [vehicleType, setVehicleType] = useState("Retail");
  const [make, setMake] = useState("Nissan");
  const [model, setModel] = useState("FX-Base");
  const [registration, setRegistration] = useState("10/30400");
  const [vin, setVin] = useState("JNRAS15Y0AM520907");
  const [currentOdometer, setCurrentOdometer] = useState("");
  const [fuel, setFuel] = useState(3);
  const [damaged, setDamaged] = useState(false);
  const [showServiceHistory, setShowServiceHistory] = useState(false);

  const [serviceHistory] = useState([
    { date: "2024-01-10", category: "Oil Change", job: "Routine Service", amount: "250" },
    { date: "2024-05-15", category: "Brake", job: "Brake Pad Replacement", amount: "450" },
  ]);

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <header className="fixed top-0 w-full z-10 bg-gray-100 px-4 md:px-8 lg:px-12 pt-6">
        <div className="bg-red-600 text-white font-bold text-base sm:text-lg md:text-xl px-4 py-3 rounded-md shadow-sm">
          <span className="block">{registration} : Nissan – Patrol – LE – 2025</span>
        </div>
      </header>

      {/* -------------------------------------------------------------------------------------------------- */}
      {/* Scrollable Main Content */}
      <main className="flex-1 overflow-y-auto pt-[90px] pb-[120px] px-4 md:px-8 lg:px-12">
        <h2 className="text-xl font-bold mb-4">Vehicle Details</h2>
        <div className="bg-gray-200 p-3 rounded-lg shadow-inner">

          {/* Vehicle Type */}
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3 mb-2 flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="vehicleType"
                checked={vehicleType === "Retail"}
                onChange={() => setVehicleType("Retail")}
                className="h-4 w-4 text-red-600"
              />
              <span className="text-sm font-medium">Retail</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="vehicleType"
                checked={vehicleType === "Internal"}
                onChange={() => setVehicleType("Internal")}
                className="h-4 w-4 text-red-600"
              />
              <span className="text-sm font-medium">Internal</span>
            </label>
          </div>

          {/* Row 1: Make + Model */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
              <label className="block text-sm font-medium mb-1">Make</label>
              <input type="text" value={make} readOnly className="w-full bg-transparent focus:outline-none" />
            </div>
            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
              <label className="block text-sm font-medium mb-1">Model *</label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full bg-transparent focus:outline-none"
              />
            </div>
          </div>

          {/* Row 2: Colour + Model Year */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
              <label className="block text-sm font-medium mb-1">Colour</label>
              <input type="text" value="White" readOnly className="w-full bg-transparent focus:outline-none" />
            </div>
            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
              <label className="block text-sm font-medium mb-1">Model Year</label>
              <input type="text" value="2021" readOnly className="w-full bg-transparent focus:outline-none" />
            </div>
          </div>

          {/* Row 3: VIN + Registration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
              <label className="block text-sm font-medium mb-1">VIN (Chassis No) *</label>
              <input
                type="text"
                value={vin}
                onChange={(e) => setVin(e.target.value)}
                className="w-full bg-transparent focus:outline-none"
              />
            </div>
            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
              <label className="block text-sm font-medium mb-1">Registration Date *</label>
              <input
                type="text"
                value={registration}
                onChange={(e) => setRegistration(e.target.value)}
                className="w-full bg-transparent focus:outline-none"
              />
            </div>
          </div>

          {/* Warranty */}
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3 mb-2">
            <label className="block text-sm font-medium mb-1">Warranty</label>
            <textarea
              readOnly
              value={`1. Gold 3 Year Service Package\n2. Service for RSA`}
              className="w-full bg-transparent focus:outline-none"
              rows={2}
            />
          </div>

          {/* Odometer */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
              <label className="block text-sm font-medium mb-1">Previous Odometer Reading</label>
              <input type="text" value="298000" readOnly className="w-full bg-transparent focus:outline-none" />
            </div>
            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
              <label className="block text-sm font-medium mb-1">Current Odometer Reading</label>
              <input
                type="text"
                value={currentOdometer}
                onChange={(e) => setCurrentOdometer(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>
          </div>

          {/* Fuel Gauge */}
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3 mb-2">
            <label className="block text-sm font-medium mb-2">Fuel Gauge</label>
            <div className="flex items-center gap-2">
              <div className="flex-1 flex items-center">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-6 border ${i < fuel ? "bg-yellow-300" : "bg-white"}`}
                  />
                ))}
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={8}
              value={fuel}
              onChange={(e) => setFuel(Number(e.target.value))}
              className="w-full accent-red-600 mt-2"
            />
          </div>

          {/* Last Service + Damaged */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
              <label className="block text-sm font-medium mb-1">Last Service Date</label>
              <input type="text" value="2024-05-12" readOnly className="w-full bg-transparent focus:outline-none" />
            </div>
            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3 flex items-center">
              <input
                type="checkbox"
                checked={damaged}
                onChange={() => setDamaged(!damaged)}
                className="h-4 w-4 text-red-600 mr-2"
              />
              <span className="text-sm font-medium">Damaged</span>
            </div>
          </div>

          {/* Service History */}
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
            <button
              onClick={() => setShowServiceHistory(!showServiceHistory)}
              className="w-full flex justify-between items-center px-2 py-1 bg-gray-100 rounded-md"
            >
              <span className="text-lg sm:text-xl font-semibold">Service History</span>
              <span className="text-red-600 font-bold text-xl">
                {showServiceHistory ? <FaChevronUp /> : <FaChevronDown />}
              </span>
            </button>

            {showServiceHistory && (
              <div className="mt-3 overflow-x-auto">
                <table className="min-w-full border border-gray-300 rounded-lg">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="border px-3 py-2 text-left">Date</th>
                      <th className="border px-3 py-2 text-left">Category</th>
                      <th className="border px-3 py-2 text-left">Job</th>
                      <th className="border px-3 py-2 text-left">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {serviceHistory.map((s, idx) => (
                      <tr key={idx}>
                        <td className="border px-3 py-2">{s.date}</td>
                        <td className="border px-3 py-2">{s.category}</td>
                        <td className="border px-3 py-2">{s.job}</td>
                        <td className="border px-3 py-2">{s.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* -------------------------------------------------------------------------------------------------- */}
      {/* Footer */}
      <footer className="fixed bottom-0 w-full z-20 bg-gray-100 shadow-lg p-4">
        <div className="w-full flex flex-col sm:flex-row gap-4">
          <button
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg"
            onClick={() => navigate("/customer-details/34336947")}
          >
            ← Customer Details
          </button>
          <button
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg"
            onClick={() => navigate("/initialRequest")}
          >
            Proceed →
          </button>
        </div>
      </footer>
    </div>
  );
}
