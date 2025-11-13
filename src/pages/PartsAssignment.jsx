import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Mock data for parts and their prices
const mockPartsData = {
  "Engine Parts": {
    "Spark Plug": 25.5,
    "Air Filter": 15.0,
    "Fuel Injector": 85.0,
    "Timing Belt": 120.0,
  },
  "Brake Parts": {
    "Brake Pad": 45.0,
    "Brake Rotor": 75.0,
    "Brake Fluid": 10.0,
  },
  "Tires": {
    "Michelin Primacy 4": 200.0,
    "Goodyear Assurance": 180.0,
    "Pirelli Cinturato": 210.0,
  },
  "Oils": {
    "Synthetic Motor Oil": 60.0,
    "Conventional Oil": 30.0,
    "High Mileage Oil": 40.0,
  },
};

export default function PartsAssignment() {
  const [jobs, setJobs] = useState([
    {
      jobName: "Engine Diagnosis",
      parts: [{ partCategory: "", part: "", qty: 1, discount: 0, amount: "" }],
    },
  ]);
  const [advancePayment, setAdvancePayment] = useState("");
  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState("");

  const navigate = useNavigate();

  const calculateAmount = (part) => {
    if (!part.partCategory || !part.part) return 0;
    const price = mockPartsData[part.partCategory]?.[part.part] || 0;
    const totalBeforeDiscount = price * (part.qty || 0);
    const finalAmount = totalBeforeDiscount - (part.discount || 0);
    return Math.max(0, finalAmount);
  };

  const handleChange = (jobIndex, partIndex, field, value) => {
    const updatedJobs = [...jobs];
    const updatedParts = [...updatedJobs[jobIndex].parts];
    updatedParts[partIndex][field] = value;

    // Recalculate the amount whenever qty, part, or discount changes
    updatedParts[partIndex].amount = calculateAmount(updatedParts[partIndex]).toFixed(2);

    updatedJobs[jobIndex].parts = updatedParts;
    setJobs(updatedJobs);
  };

  const handleAddPartRow = (jobIndex) => {
    const updatedJobs = [...jobs];
    updatedJobs[jobIndex].parts.push({
      partCategory: "",
      part: "",
      qty: 1,
      discount: 0,
      amount: "",
    });
    setJobs(updatedJobs);
  };

  const handleRemovePartRow = (jobIndex, partIndex) => {
    const updatedJobs = [...jobs];
    updatedJobs[jobIndex].parts = updatedJobs[jobIndex].parts.filter(
      (_, i) => i !== partIndex
    );
    setJobs(updatedJobs);
  };

  const handleAddJob = () => {
    setJobs([
      ...jobs,
      {
        jobName: `Job ${jobs.length + 1}`,
        parts: [{ partCategory: "", part: "", qty: 1, discount: 0, amount: "" }],
      },
    ]);
  };

  const calculateTotal = () =>
    jobs.reduce(
      (jobSum, job) =>
        jobSum +
        job.parts.reduce((partSum, part) => partSum + (parseFloat(part.amount) || 0), 0),
      0
    );

  const calculateTotalDiscount = () =>
    jobs.reduce(
      (jobSum, job) =>
        jobSum +
        job.parts.reduce((partSum, part) => partSum + (parseFloat(part.discount) || 0), 0),
      0
    );

  const calculateDueBalance = () => {
    const grandTotal = parseFloat(calculateTotal());
    const payment = parseFloat(advancePayment) || 0;
    return (grandTotal - payment).toFixed(2);
  };

  const handleSubmit = () => {
    console.log("Jobs Submitted:", jobs);
    console.log("Advance Payment:", advancePayment);
    console.log("Expected Delivery Date:", expectedDeliveryDate);
    navigate("/reports");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 w-full max-w-full px-4 sm:px-6 lg:px-8 py-6 mx-auto">
        {/* Header Section */}
        <div className="w-full mb-4">
          <p className="text-xl font-bold text-gray-700">Parts Assignment</p>
        </div>

        {/* Vehicle Banner */}
        <div className="w-full bg-red-600 text-white font-bold text-lg sm:text-xl px-4 py-3 rounded-md mb-3 shadow">
          Nissan – Patrol – LE – 2025
        </div>

        {/* Main Card */}
        <div className="w-full bg-white border border-gray-200 shadow rounded-lg p-4 sm:p-6">
          <div className="space-y-6">
            {jobs.map((job, jobIndex) => (
              <div key={jobIndex} className="space-y-4 p-4 border rounded-md">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-800">
                    {job.jobName}
                  </h2>
                </div>

                {/* Header Row */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 font-semibold text-gray-700 text-sm sm:text-base">
                  <div>Part Category</div>
                  <div>Part</div>
                  <div className="hidden md:block">Quantity</div>
                  <div className="hidden md:block">Discount (KD)</div>
                  <div className="hidden md:block">Amount (KD)</div>
                </div>

                {/* Part Rows */}
                {job.parts.map((part, partIndex) => (
                  <div key={partIndex} className="grid grid-cols-2 md:grid-cols-5 gap-3 items-end">
                    {/* Part Category */}
                    <select
                      value={part.partCategory}
                      onChange={(e) => handleChange(jobIndex, partIndex, "partCategory", e.target.value)}
                      className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 w-full"
                    >
                      <option value="">Select</option>
                      {Object.keys(mockPartsData).map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>

                    {/* Part */}
                    <select
                      value={part.part}
                      onChange={(e) => handleChange(jobIndex, partIndex, "part", e.target.value)}
                      className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 w-full"
                      disabled={!part.partCategory}
                    >
                      <option value="">Select Part</option>
                      {part.partCategory &&
                        Object.keys(mockPartsData[part.partCategory]).map((partName) => (
                          <option key={partName} value={partName}>
                            {partName}
                          </option>
                        ))}
                    </select>

                    {/* Quantity */}
                    <input
                      type="number"
                      value={part.qty}
                      onChange={(e) => handleChange(jobIndex, partIndex, "qty", parseInt(e.target.value, 10) || 0)}
                      placeholder="0"
                      className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 w-full col-span-2 md:col-span-1"
                      min="0"
                    />

                    {/* Discount */}
                    <input
                      type="number"
                      value={part.discount}
                      onChange={(e) => handleChange(jobIndex, partIndex, "discount", parseFloat(e.target.value) || 0)}
                      placeholder="0"
                      className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 w-full"
                      min="0"
                    />

                    {/* Amount */}
                    <div className="relative flex items-center col-span-2 md:col-span-1">
                      <input
                        type="text"
                        value={part.amount}
                        readOnly
                        className="p-2 border border-gray-300 rounded-md bg-gray-100 text-right w-full"
                      />
                      {job.parts.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemovePartRow(jobIndex, partIndex)}
                          className="absolute right-2 text-gray-500 hover:text-red-600"
                          aria-label="Remove part"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                            <path d="M3 6h18m-2 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6m4-6v6" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {/* Add More Button for parts */}
                <button
                  type="button"
                  onClick={() => handleAddPartRow(jobIndex)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700"
                >
                  + Add More Parts
                </button>
              </div>
            ))}
            {/* Totals */}
            <div className="border-t border-gray-300 pt-4 mt-4 space-y-3">
              <div className="flex justify-between font-bold text-gray-800 text-base sm:text-lg">
                <span>Grand Total:</span>
                <span>{calculateTotal().toFixed(2)} KD</span>
              </div>
              <div className="flex justify-between font-semibold text-green-600 text-sm sm:text-base">
                <span>Total Discount:</span>
                <span>-{calculateTotalDiscount().toFixed(2)} KD</span>
              </div>

              {/* Delivery Date + Due Balance */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                <div className="flex flex-col">
                </div>
                <div className="flex flex-col items-end mt-4 sm:mt-0">
                  <span className="flex justify-between text-base sm:text-lg font-bold text-gray-800">
                    Balance:
                  </span>
                  <span className="text-red-600 text-lg font-bold">
                    {calculateDueBalance()} KD
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 mt-6">
            <button
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg"
              onClick={() => navigate("/schematic")}
            >
              ← Back
            </button>
            <button
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg"
              onClick={handleSubmit}
            >
              Save Parts →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
