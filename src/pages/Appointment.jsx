import React, { useState } from "react";
// Mock data to simulate fetching from an API
const mockVehicleData = {
  "123456": {
    make: "Nissan",
    model: "Patrol – LE",
    colour: "White",
    modelYear: "2025",
    registrationDate: "10/30400",
    vin: "JNRAS15Y0AM520907",
  },
  "234567": {
    make: "Toyota",
    model: "Camry",
    colour: "Black",
    modelYear: "2023",
    registrationDate: "12/50201",
    vin: "ABCDE12345FGHIJK",
  }
};
const mockCustomerData = {
  "9876543210": {
    name: "Mr. Bhaskar Srikanth",
    email: "srikanth@email.com",
    mobile: "+91 9876543210",
    address: {
      governorate: "Kuwait",
      city: "Salmiya",
      block: "Block 12",
      street: "Gulf Street",
      lane: "Lane 5",
      postalCode: "12345",
    }
  },
  "9876543211": {
    name: "Jane Doe",
    email: "jane.doe@email.com",
    mobile: "+91 9876543211",
    address: {
      governorate: "Ahmadi",
      city: "Mishref",
      block: "Block 1",
      street: "Main Street",
      lane: "Lane 2",
      postalCode: "12346",
    }
  }
};
const mockAreas = ["Kuwait City", "Salmiya", "Farwaniya", "Hawally"];
const mockServiceCenters = ["Main Service Center", "Salmiya Branch", "Farwaniya Branch"];

function Appointment() {
  const [vehicleNumber, setVehicleNumber] = useState("123456");
  const [mobileNumber, setMobileNumber] = useState("9876543210");
  const [area, setArea] = useState("");
  const [serviceCenter, setServiceCenter] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [comments, setComments] = useState("");

  const [modalMessage, setModalMessage] = useState(null);

  // Simulated dynamic data based on inputs
  const vehicleDetails = mockVehicleData[vehicleNumber] || null;
  const customerDetails = mockCustomerData[mobileNumber] || null;

  const handleAvailabilityCheck = () => {
    // Logic to check availability, would typically involve an API call
    console.log("Checking availability for:", {
      area,
      serviceCenter,
      appointmentDate,
      timeSlot,
    });
    setModalMessage("Availability check initiated. This feature would connect to a backend service.");
  };

  const handleSubmit = () => {
    // Logic to submit the appointment and send an SMS
    console.log("Submitting appointment:", {
      vehicleNumber,
      mobileNumber,
      area,
      serviceCenter,
      appointmentDate,
      timeSlot,
      comments,
    });
    setModalMessage("Appointment submitted and SMS sent!");
  };

  const closeModal = () => {
    setModalMessage(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8 lg:p-12 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
        body { font-family: 'Inter', sans-serif; }
      `}</style>
      <h2 className="text-xl font-bold mb-4 text-gray-800">Appointment Booking</h2>

      <div className="bg-gray-200 p-4 rounded-lg shadow-inner space-y-2">
        {/* Row 1: Vehicle Number and Mobile Number */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-4">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Vehicle Number *
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
                placeholder="Enter vehicle number"
                className="w-full bg-transparent focus:outline-none text-gray-800"
              />
            </div>
          </div>
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-4">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Mobile Number *
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="Enter mobile number"
                className="w-full bg-transparent focus:outline-none text-gray-800"
              />
            </div>
          </div>
        </div>

        {/* Vehicle Description Section */}
        <div className="bg-white border border-gray-300 rounded-md shadow-sm p-4 space-y-2">
          <div className="flex items-center gap-2 border-b pb-2 mb-2">
            <h3 className="font-semibold text-gray-700">Vehicle Description</h3>
          </div>
          {vehicleDetails ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              <div className="border border-gray-200 rounded-md p-3">
                <label className="block text-xs font-medium text-gray-500">Make</label>
                <p className="font-medium text-gray-800">{vehicleDetails.make}</p>
              </div>
              <div className="border border-gray-200 rounded-md p-3">
                <label className="block text-xs font-medium text-gray-500">Model</label>
                <p className="font-medium text-gray-800">{vehicleDetails.model}</p>
              </div>
              <div className="border border-gray-200 rounded-md p-3">
                <label className="block text-xs font-medium text-gray-500">Colour</label>
                <p className="font-medium text-gray-800">{vehicleDetails.colour}</p>
              </div>
              <div className="border border-gray-200 rounded-md p-3">
                <label className="block text-xs font-medium text-gray-500">Model Year</label>
                <p className="font-medium text-gray-800">{vehicleDetails.modelYear}</p>
              </div>
              <div className="border border-gray-200 rounded-md p-3">
                <label className="block text-xs font-medium text-gray-500">Reg. Date</label>
                <p className="font-medium text-gray-800">{vehicleDetails.registrationDate}</p>
              </div>
              <div className="border border-gray-200 rounded-md p-3 col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-1">
                <label className="block text-xs font-medium text-gray-500">VIN No.</label>
                <p className="font-medium text-gray-800">{vehicleDetails.vin}</p>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-sm">Enter a valid vehicle number to see details.</p>
          )}
        </div>

        {/* Customer Description Section */}
        <div className="bg-white border border-gray-300 rounded-md shadow-sm p-4 space-y-2">
          <div className="flex items-center gap-2 border-b pb-2 mb-2">
            <h3 className="font-semibold text-gray-700">Customer Details</h3>
          </div>
          {customerDetails ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              <div className="border border-gray-200 rounded-md p-3">
                <label className="block text-xs font-medium text-gray-500">Name</label>
                <p className="font-medium text-gray-800">{customerDetails.name}</p>
              </div>
              <div className="border border-gray-200 rounded-md p-3">
                <label className="block text-xs font-medium text-gray-500">Mobile</label>
                <p className="font-medium text-gray-800">{customerDetails.mobile}</p>
              </div>
              <div className="border border-gray-200 rounded-md p-3">
                <label className="block text-xs font-medium text-gray-500">Email</label>
                <p className="font-medium text-gray-800">{customerDetails.email}</p>
              </div>
              <div className="border border-gray-200 rounded-md p-3">
                <label className="block text-xs font-medium text-gray-500">Address</label>
                <p className="font-medium text-gray-800">
                  {Object.values(customerDetails.address).join(", ")}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-sm">Enter a valid mobile number to see customer details.</p>
          )}
        </div>

        {/* Row 4: Area and Service Center */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-4">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Area *
            </label>
            <div className="relative flex items-center gap-2">
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full bg-transparent focus:outline-none text-gray-800 appearance-none pr-8"
              >
                <option value="">Select Area</option>
                {mockAreas.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-4">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Service Center *
            </label>
            <div className="relative flex items-center gap-2">
              <select
                value={serviceCenter}
                onChange={(e) => setServiceCenter(e.target.value)}
                className="w-full bg-transparent focus:outline-none text-gray-800 appearance-none pr-8"
              >
                <option value="">Select Service Center</option>
                {mockServiceCenters.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Row 5: Date and Time Slot */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-4">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Date *
            </label>
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                className="w-full bg-transparent focus:outline-none text-gray-800"
              />
            </div>
          </div>
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-4">
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Time Slot *
            </label>
            <div className="flex items-center gap-2">
              <input
                type="time"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full bg-transparent focus:outline-none text-gray-800"
              />
            </div>
          </div>
        </div>

        {/* Row 6: Comments */}
        <div className="bg-white border border-gray-300 rounded-md shadow-sm p-4">
          <label className="block text-sm font-medium text-gray-500 mb-1">
            Comments
          </label>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            rows="3"
            placeholder="Add any notes or comments..."
            className="w-full bg-transparent focus:outline-none text-gray-800"
          ></textarea>
        </div>

        {/* Row 7: Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-4 gap-3">
          <button
            onClick={handleAvailabilityCheck}
            className="w-full sm:w-1/2 bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg"
          >
            Check Availability
          </button>
          <button
            onClick={handleSubmit}
            className="w-full sm:w-1/2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg"
          >
            Submit
          </button>
        </div>
      </div>

      {/* Message Modal */}
      {modalMessage && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 text-center">
            <p className="text-gray-800 mb-4">{modalMessage}</p>
            <button
              onClick={closeModal}
              className="px-4 py-2 bg-blue-600 text-white font-bold rounded-lg"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Appointment;
