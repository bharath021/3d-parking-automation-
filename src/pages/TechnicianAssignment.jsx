import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Mock data for technicians and static jobs
const mockTechnicians = [
  "John Doe",
  "Jane Smith",
  "Alex Chen",
  "Emily Rodriguez",
  "Michael Brown",
];

const staticJobsList = [
  { category: "Engine", job: "Engine Diagnosis" },
  { category: "Body", job: "Dent Removal" },
  { category: "Electrical", job: "Battery Test" },
  { category: "Engine", job: "Oil Change" },
  { category: "Body", job: "Paint Repair" },
  { category: "Electrical", job: "Alternator Replacement" },
  { category: "Engine", job: "Spark Plug Replacement" },
];

export default function TechnicianAssignment() {
  // Initialize state with the first static job
  const [jobs, setJobs] = useState([
    { ...staticJobsList[0], technician: "" },
  ]);

  const navigate = useNavigate();

  // The handleChange function now only handles the technician field
  const handleChange = (index, value) => {
    const updatedJobs = [...jobs];
    updatedJobs[index].technician = value;
    setJobs(updatedJobs);
  };

  const handleAddRow = () => {
    // Determine the index for the next static job, looping if necessary
    const nextJobIndex = jobs.length % staticJobsList.length;
    const nextStaticJob = staticJobsList[nextJobIndex];

    // Get the technician from the first row to auto-populate the new row
    const firstTechnician = jobs.length > 0 ? jobs[0].technician : "";

    setJobs([
      ...jobs,
      {
        ...nextStaticJob,
        technician: firstTechnician,
      },
    ]);
  };

  const handleSubmit = () => {
    console.log("Technician Assignment Submitted:", jobs);
    navigate("/reports");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 w-full max-w-full px-4 sm:px-6 lg:px-8 py-6 mx-auto">
        {/* Header Section */}
        <div className="w-full mb-4">
          <p className="text-xl font-bold text-gray-700">Technician Assignment</p>
        </div>

        {/* Nissan Banner */}
        <div className="w-full bg-red-600 text-white font-bold text-lg sm:text-xl px-4 py-3 rounded-md mb-3 shadow">
          Nissan – Patrol – LE – 2025
        </div>

        {/* Main Card */}
        <div className="w-full bg-white border border-gray-200 shadow rounded-lg p-4 sm:p-6">
          <div className="space-y-4">
            {/* Header Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-semibold text-gray-700 text-sm sm:text-base">
              <div>Category</div>
              <div>Job</div>
              <div className="hidden sm:block">Technician</div>
            </div>

            {/* Job Rows */}
            {jobs.map((job, index) => (
              <div
                key={index}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
              >
                {/* Category (Static) */}
                <div className="p-2 border border-gray-300 rounded-md w-full text-gray-800">
                  {job.category}
                </div>

                {/* Job (Static) */}
                <div className="p-2 border border-gray-300 rounded-md w-full text-gray-800">
                  {job.job}
                </div>

                {/* Technician (Select) */}
                <select
                  value={job.technician}
                  onChange={(e) => handleChange(index, e.target.value)}
                  className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 w-full"
                >
                  <option value="">Select Technician</option>
                  {mockTechnicians.map((tech) => (
                    <option key={tech} value={tech}>
                      {tech}
                    </option>
                  ))}
                </select>
              </div>
            ))}

            {/* Add More Button */}
            <div>
              <button
                type="button"
                onClick={handleAddRow}
                className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700"
              >
                + Add More Technicians
              </button>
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
              Save Assignment →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
