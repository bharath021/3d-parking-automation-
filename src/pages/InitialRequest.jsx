import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function InitialRequest() {
  const [requests, setRequests] = useState([{ category: "", job: "", comments: "" }]);
  const navigate = useNavigate();

  const handleRowChange = (index, field, value) => {
    setRequests((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } : row))
    );
  };

  const addRow = () => {
    setRequests((prev) => [...prev, { category: "", job: "", comments: "" }]);
  };

  const removeRow = (index) => {
    setRequests((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    console.log("Initial Request Submitted:", requests);
    navigate("/schematic");
    // send data to backend here
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Fixed Header (title + vehicle info) */}
      <div className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 shadow-md z-10">
        <div className="px-4 sm:px-6 md:px-8 lg:px-12 py-4">
          <h2 className="text-xl font-bold text-gray-700 mb-2">Initial Request</h2>
          <div className="bg-red-600 text-white font-bold text-base sm:text-lg md:text-xl px-4 py-3 rounded-md shadow-sm">
            <span>Nissan – Patrol – LE – 2025</span>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-36 pb-24">
        {/* Form */}
        <div className="bg-white border border-gray-200 shadow rounded-lg p-4 space-y-3 mt-2">
          {/* Column Labels */}
          <div className="hidden md:grid grid-cols-3 gap-2">
            <span className="text-sm font-medium text-gray-600">Category</span>
            <span className="text-sm font-medium text-gray-600">Job</span>
            <span className="text-sm font-medium text-gray-600">Comments</span>
          </div>

          {/* Dynamic Rows */}
          {requests.map((request, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-3 gap-2 items-center"
            >
              {/* Category */}
              <div className="flex flex-col">
                <label className="md:hidden text-sm font-medium text-gray-600 mb-1">
                  Category
                </label>
                <select
                  value={request.category}
                  onChange={(e) => handleRowChange(index, "category", e.target.value)}
                  className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Select Category...</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Engine">Engine</option>
                  <option value="Suspension">Suspension</option>
                </select>
              </div>

              {/* Job */}
              <div className="flex flex-col">
                <label className="md:hidden text-sm font-medium text-gray-600 mb-1">
                  Job
                </label>
                <select
                  value={request.job}
                  onChange={(e) => handleRowChange(index, "job", e.target.value)}
                  className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Select Job...</option>
                  <option value="Minor Service">Minor Service</option>
                  <option value="Major Service">Major Service</option>
                  <option value="Oil Change">Oil Change</option>
                </select>
              </div>

              {/* Comments */}
              <div className="flex flex-col relative">
                <label className="md:hidden text-sm font-medium text-gray-600 mb-1">
                  Comments
                </label>
                <div className="flex items-center">
                  <input
                    type="text"
                    value={request.comments}
                    onChange={(e) => handleRowChange(index, "comments", e.target.value)}
                    placeholder="Enter details..."
                    className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 w-full"
                  />
                  {requests.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeRow(index)}
                      className="ml-2 text-red-600 hover:text-red-800 transition-colors duration-200"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Add Row */}
          <button
            type="button"
            onClick={addRow}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md inline-flex items-center space-x-2 transition-colors duration-200 mt-3"
          >
            <span>＋</span> <span>Add More</span>
          </button>
        </div>
      </div>

      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-md p-4 flex flex-col sm:flex-row justify-between items-center gap-3 z-10">
        <button
          className="w-full sm:w-1/2 bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg"
          onClick={() => navigate("/vehicle-details")}
        >
          ← Vehicle Details
        </button>
        <button
          className="w-full sm:w-1/2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg"
          onClick={handleSubmit}
        >
          Proceed →
        </button>
      </div>
    </div>
  );
}
