import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";

const VhcDetailsPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    jobcardNo: "34336947",
    serviceAdvisor: "M EL YAMAN",
    workshop: "",
    workRequired:
      "1 - As per customer request to perform Only Basic Service with 28 Points\n2 - A/C Campaign Service\nThank you for using",
    agreedEstimate: "36.00",
    labourTime: "0.00",
  });

  const clearField = (field) => {
    setFormData({ ...formData, [field]: "" });
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-lg font-semibold mb-4">VHC Details</h2>

      {/* Jobcard No */}
      <div className="relative mb-3">
        <input
          type="text"
          value={formData.jobcardNo}
          onChange={(e) => handleChange("jobcardNo", e.target.value)}
          className="w-full border rounded px-3 py-2"
          placeholder="Jobcard No"
        />
        <button
          className="absolute right-2 top-2 text-gray-500"
          onClick={() => clearField("jobcardNo")}
        >
          <X size={18} />
        </button>
      </div>

      {/* Service Advisor */}
      <div className="relative mb-3">
        <select
          value={formData.serviceAdvisor}
          onChange={(e) => handleChange("serviceAdvisor", e.target.value)}
          className="w-full border rounded px-3 py-2"
        >
          <option value="">Select Service Advisor</option>
          <option value="M EL YAMAN">M EL YAMAN</option>
          <option value="John Doe">John Doe</option>
        </select>
      </div>

      {/* Workshop */}
      <div className="relative mb-3">
        <select
          value={formData.workshop}
          onChange={(e) => handleChange("workshop", e.target.value)}
          className="w-full border rounded px-3 py-2"
        >
          <option value="">Select Workshop</option>
          <option value="Workshop A">Workshop A</option>
          <option value="Workshop B">Workshop B</option>
        </select>
      </div>

      {/* Work Required */}
      <div className="relative mb-3">
        <textarea
          value={formData.workRequired}
          onChange={(e) => handleChange("workRequired", e.target.value)}
          className="w-full border rounded px-3 py-2"
          rows="3"
          placeholder="Work Required"
        />
      </div>

      {/* Agreed Estimate */}
      <div className="relative mb-3">
        <input
          type="text"
          value={formData.agreedEstimate}
          onChange={(e) => handleChange("agreedEstimate", e.target.value)}
          className="w-full border rounded px-3 py-2"
          placeholder="Agreed Estimate"
        />
        <button
          className="absolute right-2 top-2 text-gray-500"
          onClick={() => clearField("agreedEstimate")}
        >
          <X size={18} />
        </button>
      </div>

      {/* Labour Time */}
      <div className="relative mb-6">
        <input
          type="text"
          value={formData.labourTime}
          onChange={(e) => handleChange("labourTime", e.target.value)}
          className="w-full border rounded px-3 py-2"
          placeholder="Labour Time (Hours)"
        />
        <button
          className="absolute right-2 top-2 text-gray-500"
          onClick={() => clearField("labourTime")}
        >
          <X size={18} />
        </button>
      </div>

      {/* Buttons */}
      <div className="flex justify-between gap-2">
        <button
          className="flex-1 bg-gray-200 text-black py-2 rounded"
          onClick={() => navigate("/vehicle-details")}
        >
          VEHICLE DETAILS
        </button>
        <button
          className="flex-1 bg-red-600 text-white py-2 rounded"
          onClick={() => navigate('/carModelSelection')}
        >
          START VHC
        </button>
      </div>
    </div>
  );
};

export default VhcDetailsPage;
