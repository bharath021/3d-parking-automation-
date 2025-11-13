import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaMobileAlt,
  FaEdit,
  FaUser,
  FaWhatsapp,
  FaEnvelope,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

export default function CustomerDetailsPage() {
  const [otherInfoRows, setOtherInfoRows] = useState([
    { type: "Driver", name: "Srikath", phone: "", whatsapp: "", email: "", services: "yes", payment: "" },
    { type: "Wife", name: "Sneha", phone: "", whatsapp: "", email: "", services: "", payment: "" },
    { type: "Son", name: "Dhavik", phone: "", whatsapp: "", email: "", services: "yes", payment: "" },
  ]);

  const [showOtherInfo, setShowOtherInfo] = useState(false);
  const [preferred, setPreferred] = useState("WhatsApp");
  const [showAddressInfo, setShowAddressInfo] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalFields, setModalFields] = useState([]);
  const [modalTitle, setModalTitle] = useState("");
  const [fullFormMode, setFullFormMode] = useState(false);
  const [mobile, setMobile] = useState("+91 9876543210");
  const [whatsapp, setWhatsapp] = useState(mobile);

  const navigate = useNavigate();

  // Open modal with respective fields
  const openModal = (section, fields) => {
    setFullFormMode(false);
    setModalTitle(section);
    setModalFields(fields);
    setModalOpen(true);
  };

  // Open full form modal
  const openFullForm = () => {
    setFullFormMode(true);
    setModalTitle("Full Form");
    setModalOpen(true);
  };

  const formSections = [
    { title: "Vehicle Info", fields: ["Vehicle No.", "Car Model"] },
    { title: "Customer Info", fields: ["Title", "First Name", "Surname", "Profession"] },
    { title: "Communication", fields: ["Mobile", "Email", "WhatsApp", "Preferred Communication"] },
    { title: "Address", fields: ["Governorate", "City", "Block", "Street", "Lane", "Landmark", "Postal Code"] },
    { title: "Other Info", fields: ["Contact Type", "Name", "Phone", "WhatsApp", "Email", "Services", "Payment"] },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <header className="fixed top-0 w-full z-10 bg-gray-100 px-4 md:px-8 lg:px-12 pt-6">
        <div className="bg-red-600 text-white font-bold text-base sm:text-lg md:text-xl px-4 py-3 rounded-md shadow-sm">
          <span className="block">
            12/3456 : Nissan – Patrol – LE – 2025
          </span>
        </div>
      </header>
      {/* -------------------------------------------------------------------------------------------------- */}
      {/* Scrollable Main Content */}
      <main className="flex-1 overflow-y-auto pt-[90px] pb-[120px] px-4 md:px-8 lg:px-12">
        <h2 className="text-xl font-bold mb-4">Customer Details</h2>
        <div className="bg-gray-200 p-3 rounded-lg shadow-inner">
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3 mb-2 flex items-center justify-between">
            <FaUser
              className="text-red-600 text-xl cursor-pointer hover:text-red-800 transition"
              onClick={openFullForm}
            />
          </div>

          {/* Customer Info */}
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3 mb-2">
            <div className="flex items-center justify-between border-b pb-2 mb-2">
              <div className="flex items-center gap-2">
                <FaUser className="text-red-600 text-lg flex-shrink-0" />
                <h3 className="font-semibold text-gray-700">Customer Info</h3>
              </div>
              <button
                className="text-red-600 hover:text-red-800 flex-shrink-0"
                onClick={() =>
                  openModal("Customer Info", ["Title", "First Name", "Surname", "Profession"])
                }
              >
                <FaEdit className="text-lg" />
              </button>
            </div>
            <p className="text-sm font-medium text-gray-800">Mr. Bhaskar Srikanth</p>
            <p className="text-xs text-gray-500">Retail Customer</p>
          </div>

          {/* Communication & Address side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2">
            {/* Communication */}
            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3 space-y-2">
              <div className="flex justify-between items-center border-b pb-2">
                <h3 className="font-semibold text-gray-700">Communication</h3>
                <button
                  className="text-red-600 hover:text-red-800"
                  onClick={() =>
                    openModal("Communication", ["Mobile", "Email", "WhatsApp", "Preferred Communication"])
                  }
                >
                  <FaEdit />
                </button>
              </div>

              {/* Grid: 2 rows × 2 cols */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
                  <label className="block text-xs font-medium text-gray-500">Mobile</label>
                  <div className="flex items-center gap-1">
                    <FaMobileAlt className="text-red-600 text-sm flex-shrink-0" />
                    <p className="text-gray-800 text-sm font-medium truncate">{mobile}</p>
                  </div>
                </div>
                <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
                  <label className="block text-xs font-medium text-gray-500">Email</label>
                  <div className="flex items-center gap-1">
                    <FaEnvelope className="text-red-600 text-sm flex-shrink-0" />
                    <p className="text-gray-800 text-sm font-medium break-words">srikanth@email.com</p>
                  </div>
                </div>
                <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
                  <label className="block text-xs font-medium text-gray-500">WhatsApp</label>
                  <div className="flex items-center gap-1">
                    <FaWhatsapp className="text-green-600 text-sm flex-shrink-0" />
                    <p className="text-gray-800 text-sm font-medium truncate">{whatsapp}</p>
                  </div>
                </div>
                <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
                  <label className="block text-xs font-medium text-gray-500">Preferred</label>
                  <div className="flex items-center gap-1">
                    <FaEnvelope className="text-red-600 text-sm flex-shrink-0" />
                    <p className="text-gray-800 text-sm font-medium">{preferred}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3 space-y-2">
              <div className="flex justify-between items-center border-b pb-2">
                <h3 className="font-semibold text-gray-700">Address</h3>
                <button
                  className="text-red-600 hover:text-red-800"
                  onClick={() =>
                    openModal("Address", [
                      "Governorate", "City", "Block", "Street", "Lane", "Landmark", "Postal Code",
                    ])
                  }
                >
                  <FaEdit />
                </button>
              </div>

              {/* Force 2 rows × 3 columns */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
                  <label className="block text-xs font-medium text-gray-500">Governorate</label>
                  <p className="text-gray-800 font-medium">Kuwait</p>
                </div>
                <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
                  <label className="block text-xs font-medium text-gray-500">City</label>
                  <p className="text-gray-800 font-medium">Salmiya</p>
                </div>
                <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
                  <label className="block text-xs font-medium text-gray-500">Block</label>
                  <p className="text-gray-800 font-medium">Block 12</p>
                </div>
                <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
                  <label className="block text-xs font-medium text-gray-500">Street</label>
                  <p className="text-gray-800 font-medium">Gulf Street</p>
                </div>
                <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
                  <label className="block text-xs font-medium text-gray-500">Lane</label>
                  <p className="text-gray-800 font-medium">Lane 5</p>
                </div>
                <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
                  <label className="block text-xs font-medium text-gray-500">Postal Code</label>
                  <p className="text-gray-800 font-medium">12345</p>
                </div>
              </div>
            </div>

          </div>
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3 mb-2">
            <button
              className="flex justify-between items-center w-full px-4 py-2 font-semibold text-gray-700 border-b"
              onClick={() => setShowAddressInfo(!showAddressInfo)}
            >
              <span>Address Info</span>
              {showAddressInfo ? <FaChevronUp /> : <FaChevronDown />}
            </button>

            {showAddressInfo && (
              <div className="p-4">
                {/* Mobile Card View */}
                <div className="space-y-3 sm:hidden">
                  {otherInfoRows.map((row, index) => (
                    <div key={index} className="border p-3 rounded-md shadow-sm bg-gray-50">
                      <p className="text-sm"><span className="font-semibold">Type:</span> {row.type}</p>
                      <p className="text-sm"><span className="font-semibold">Name:</span> {row.name}</p>
                      <p className="text-sm"><span className="font-semibold">Address:</span> {row.phone}</p>
                      <button
                        onClick={() =>
                          openModal("Address Info", ["Contact Type", "Name", "Address"])
                        }
                        className="mt-2 text-red-600 hover:text-red-800 text-sm"
                      >
                        <FaEdit />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="border border-gray-300 border-collapse w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="border p-2">Contact Type</th>
                        <th className="border p-2">Name</th>
                        <th className="border p-2">Address</th>
                        <th className="border p-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {otherInfoRows.map((row, index) => (
                        <tr key={index}>
                          <td className="border p-2">{row.type}</td>
                          <td className="border p-2">{row.name}</td>
                          <td className="border p-2">{row.phone}</td>
                          <td className="border p-2 text-center">
                            <button
                              onClick={() =>
                                openModal("Address Info", ["Contact Type", "Name", "Address"])
                              }
                              className="text-red-600 hover:text-red-800"
                            >
                              <FaEdit />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
          {/* Other Info (Collapsible) */}
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3 mb-2">
            <button
              className="flex justify-between items-center w-full pb-2 font-semibold text-gray-700 border-b"
              onClick={() => setShowOtherInfo(!showOtherInfo)}
            >
              <span>Other Info</span>
              {showOtherInfo ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            {showOtherInfo && (
              <div className="p-2 space-y-3">
                <div className="hidden sm:block overflow-x-auto">
                  <table className="border border-gray-300 border-collapse w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="border p-2 text-left">Contact Type</th>
                        <th className="border p-2 text-left">Name</th>
                        <th className="border p-2 text-left">Phone</th>
                        <th className="border p-2 text-left">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {otherInfoRows.map((row, index) => (
                        <tr key={index}>
                          <td className="border p-2">{row.type}</td>
                          <td className="border p-2">{row.name}</td>
                          <td className="border p-2">{row.phone}</td>
                          <td className="border p-2 text-center">
                            <button
                              onClick={() =>
                                openModal("Other Info", [
                                  "Contact Type", "Name", "Phone", "WhatsApp", "Email", "Services", "Payment",
                                ])
                              }
                              className="text-red-600 hover:text-red-800"
                            >
                              <FaEdit />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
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
      onClick={() => navigate("/")}
    >
      ← VHC LIST
    </button>
    <button
      className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg"
      onClick={() => navigate("/vehicle-details")}
    >
      VEHICLE DETAILS →
    </button>
  </div>
</footer>

      {/* -------------------------------------------------------------------------------------------------- */}
      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/10 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-semibold mb-4">Edit {modalTitle}</h2>
            {fullFormMode ? (
              <div className="space-y-6">
                {formSections.map((section, sIndex) => (
                  <div key={sIndex}>
                    <h3 className="text-md font-semibold text-gray-700 mb-3 border-b pb-1">
                      {section.title}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {section.fields.map((field, fIndex) => (
                        <div key={fIndex} className="flex flex-col">
                          <label className="text-sm text-gray-600 mb-1">{field}</label>
                          <input
                            type="text"
                            placeholder={`Enter ${field}`}
                            className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-400"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {modalFields.map((field, idx) => (
                  <input
                    key={idx}
                    type="text"
                    placeholder={field}
                    className="w-full px-3 py-2 border rounded focus:ring focus:ring-red-200"
                  />
                ))}
              </div>
            )}
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}