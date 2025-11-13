import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddJobs() {
  const [jobs, setJobs] = useState([{ category: "", job: "", hours: "", amount: "" }]);
  const [advancePayment, setAdvancePayment] = useState("");
  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState("");

  const navigate = useNavigate();
  const DISCOUNT_PERCENTAGE = 10;

  const handleChange = (index, field, value) => {
    const updatedJobs = [...jobs];
    updatedJobs[index][field] = value;

    if (field === "hours") {
      const hours = parseFloat(value) || 0;
      updatedJobs[index].amount = (hours * 50).toFixed(2);
    }

    setJobs(updatedJobs);
  };

  const handleAddRow = () => {
    setJobs([...jobs, { category: "", job: "", hours: "", amount: "" }]);
  };

  const calculateTotal = () =>
    jobs.reduce((sum, job) => sum + (parseFloat(job.amount) || 0), 0);

  const calculateDiscountAmount = () =>
    (calculateTotal() * (DISCOUNT_PERCENTAGE / 100)).toFixed(2);

  const calculateGrandTotal = () => {
    const total = calculateTotal();
    const discountAmount = total * (DISCOUNT_PERCENTAGE / 100);
    return (total - discountAmount).toFixed(2);
  };

  const calculateDueBalance = () => {
    const grandTotal = parseFloat(calculateGrandTotal());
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
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Fixed Header */}
      <div className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 shadow-md z-10">
        <div className="px-4 sm:px-6 md:px-8 lg:px-12 py-4">
          <h2 className="text-xl font-bold text-gray-700 mb-2">Add Jobs</h2>
          <div className="bg-red-600 text-white font-bold text-base sm:text-lg md:text-xl px-4 py-3 rounded-md shadow-sm">
            <span>Nissan – Patrol – LE – 2025</span>
          </div>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-36 pb-28">
        <div className="bg-white border border-gray-200 shadow rounded-lg p-4 sm:p-6 space-y-4 mt-2">
          {/* Column Headers */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-semibold text-gray-700 text-sm sm:text-base">
            <div>Category</div>
            <div>Job</div>
            <div className="hidden sm:block">Hours</div>
            <div className="hidden sm:block">Amount (KD)</div>
          </div>

          {/* Dynamic Rows */}
          {jobs.map((job, index) => (
            <div key={index} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
              <select
                value={job.category}
                onChange={(e) => handleChange(index, "category", e.target.value)}
                className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 w-full"
              >
                <option value="">Select</option>
                <option value="engine">Engine</option>
                <option value="body">Body</option>
                <option value="electrical">Electrical</option>
              </select>

              <select
                value={job.job}
                onChange={(e) => handleChange(index, "job", e.target.value)}
                className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 w-full"
              >
                <option value="">Select Job</option>
                <option value="Engine Diagnosis">Engine Diagnosis</option>
                <option value="Oil Change">Oil Change</option>
                <option value="Spark Plug Replacement">Spark Plug Replacement</option>
                <option value="Dent Removal">Dent Removal</option>
                <option value="Paint Repair">Paint Repair</option>
                <option value="Bumper Replacement">Bumper Replacement</option>
                <option value="Battery Test">Battery Test</option>
                <option value="Alternator Replacement">Alternator Replacement</option>
                <option value="Headlight Repair">Headlight Repair</option>
              </select>

              <input
                type="number"
                value={job.hours}
                onChange={(e) => handleChange(index, "hours", e.target.value)}
                placeholder="0"
                className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 w-full"
              />

              <input
                type="number"
                value={job.amount}
                readOnly
                className="p-2 border border-gray-300 rounded-md bg-gray-100 text-right w-full"
              />
            </div>
          ))}

          {/* Add Row */}
          <div>
            <button
              type="button"
              onClick={handleAddRow}
              className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700"
            >
              + Add More
            </button>
          </div>

          {/* Totals */}
          <div className="border-t border-gray-300 pt-4 mt-4 space-y-3">
            <div className="flex justify-between font-bold text-gray-800 text-base sm:text-lg">
              <span>Total Amount:</span>
              <span>{calculateTotal()} KD</span>
            </div>
            <div className="flex justify-between font-semibold text-green-600 text-sm sm:text-base">
              <span>Discounted Amount:</span>
              <span>-{calculateDiscountAmount()} KD</span>
            </div>
            <div className="flex justify-between font-bold text-red-600 text-lg sm:text-xl">
              <span>Grand Total:</span>
              <span>{calculateGrandTotal()} KD</span>
            </div>

            {/* Advance Payment */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <label htmlFor="advancePayment" className="font-semibold text-gray-700">
                Advance
              </label>
              <input
                id="advancePayment"
                type="number"
                value={advancePayment}
                onChange={(e) => setAdvancePayment(e.target.value)}
                placeholder="0"
                className="mt-2 sm:mt-0 p-2 border border-gray-300 rounded-md sm:w-1/3 focus:ring-2 focus:ring-red-500 text-right placeholder:text-left"
              />
            </div>

            {/* Delivery Date & Due Balance */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center">
              <div className="flex flex-col">
                <label htmlFor="deliveryDate" className="font-semibold text-gray-700">
                  Expected Delivery Date & Time
                </label>
                <input
                  id="deliveryDate"
                  type="datetime-local"
                  value={expectedDeliveryDate}
                  onChange={(e) => setExpectedDeliveryDate(e.target.value)}
                  className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 mt-2 sm:mt-0"
                />
              </div>
              <div className="flex flex-col items-end mt-4 sm:mt-0">
                <span className="text-base sm:text-lg font-bold text-gray-800">
                  Due Balance:
                </span>
                <span className="text-red-600 text-lg font-bold">
                  {calculateDueBalance()} KD
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-md p-4 flex flex-col sm:flex-row justify-between items-center gap-3 z-10">
        <button
          className="w-full sm:w-1/2 bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg"
          onClick={() => navigate("/schematic")}
        >
          ← Back
        </button>
        <button
          className="w-full sm:w-1/2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg"
          onClick={handleSubmit}
        >
          Save Job →
        </button>
      </div>
    </div>
  );
}
