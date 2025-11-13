import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

function DriverRequest() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    vehicle: {
      vehicleNo: "12/23456",
      roNo: "302342",
      model: "Nissan X-Trail 2025",
      color: "Red",
    },
    floor: "",
    slot: "",
    specialRequest: false,
    doorToDoor: false,
    useDefaultAddress: false,
    address: {
      area: "",
      block: "",
      street: "",
      lane: "",
      nearby: "",
      postalCode: "",
    },
  });

  const defaultAddress = {
    area: "Al Fahad Area",
    block: "Block 3",
    street: "Street 12",
    lane: "Lane 5",
    nearby: "Opposite City Mall",
    postalCode: "560001",
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "useDefaultAddress") {
      setFormData((prev) => ({
        ...prev,
        useDefaultAddress: checked,
        address: checked ? defaultAddress : {
          area: "", block: "", street: "", lane: "", nearby: "", postalCode: ""
        },
      }));
    } else if (name.includes("address.")) {
      const key = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        address: { ...prev.address, [key]: value },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted data:", formData);
    navigate("/");
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="bg-white shadow-md p-4 sticky top-0 z-50">
        <h2 className="text-xl font-bold">Driver Request</h2>
        <div className="bg-red-600 text-white font-bold text-base sm:text-lg md:text-xl px-4 py-3 rounded-md mt-2 shadow">
          <span>{formData.vehicle.vehicleNo} : Nissan – Patrol – LE – 2025</span>
        </div>
      </header>

      {/* Scrollable Form Content */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-100">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Floor & Slot */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
              <label className="block text-sm font-medium mb-1">Floor</label>
              <select
                name="floor"
                value={formData.floor}
                onChange={handleChange}
                className="w-full bg-transparent focus:outline-none"
              >
                <option value="">Select Floor</option>
                <option value="B1">B1</option>
                <option value="B2">B2</option>
                <option value="B3">B3</option>
              </select>
            </div>

            <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3">
              <label className="block text-sm font-medium mb-1">Slot</label>
              <select
                name="slot"
                value={formData.slot}
                onChange={handleChange}
                className="w-full bg-transparent focus:outline-none"
              >
                <option value="">Select Slot</option>
                <option value="A1">A1</option>
                <option value="A2">A2</option>
                <option value="A3">A3</option>
              </select>
            </div>
          </div>

          {/* Requests */}
          <div className="bg-white border border-gray-300 rounded-md shadow-sm p-3 flex flex-col md:flex-row items-start md:items-center gap-4">
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                name="specialRequest"
                checked={formData.specialRequest}
                onChange={handleChange}
                className="h-4 w-4 text-red-600 rounded"
              />
              Special Request (Differently Abled)
            </label>

            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                name="doorToDoor"
                checked={formData.doorToDoor}
                onChange={handleChange}
                className="h-4 w-4 text-red-600 rounded"
              />
              Door to Door Delivery
            </label>

            {formData.doorToDoor && (
              <label className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  name="useDefaultAddress"
                  checked={formData.useDefaultAddress}
                  onChange={handleChange}
                  className="h-4 w-4 text-red-600 rounded"
                />
                Use Default Address
              </label>
            )}
          </div>

          {/* Address Section */}
          {formData.doorToDoor && (
            <AddressPicker formData={formData} setFormData={setFormData} />
          )}
        </form>
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-md p-4 sticky bottom-0 z-50">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-full sm:flex-1 bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg"
          >
            ← Back
          </button>
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-full sm:flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg"
          >
            Submit →
          </button>
        </div>
      </footer>
    </div>
  );
}

/* 🔹 Address Picker Component */
const AddressPicker = ({ formData, setFormData }) => {
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const geocoderRef = useRef(null);

  useEffect(() => {
    if (!formData.doorToDoor) return;

    const script = document.createElement("script");
    script.src =
      "https://maps.googleapis.com/maps/api/js?key=AIzaSyCs0P-LLBV72onN61RvB6dhbFTLgD-fzNc&libraries=places";
    script.async = true;
    script.onload = initMap;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [formData.doorToDoor]);

  const initMap = () => {
    const initialLocation = { lat: 20.5937, lng: 78.9629 };

    const map = new window.google.maps.Map(mapRef.current, {
      center: initialLocation,
      zoom: 5,
    });

    const marker = new window.google.maps.Marker({
      position: initialLocation,
      map: map,
      draggable: true,
    });

    const geocoder = new window.google.maps.Geocoder();

    marker.addListener("dragend", () => {
      geocodePosition(marker.getPosition(), geocoder);
    });

    map.addListener("click", (event) => {
      marker.setPosition(event.latLng);
      geocodePosition(event.latLng, geocoder);
    });

    markerRef.current = marker;
    geocoderRef.current = geocoder;
  };

  const geocodePosition = (latlng, geocoder) => {
    geocoder.geocode({ location: latlng }, (results, status) => {
      if (status === "OK" && results[0]) {
        fillAddress(results[0]);
      }
    });
  };

  const fillAddress = (result) => {
    const components = result.address_components;

    const getComponent = (type) => {
      const comp = components.find((c) => c.types.includes(type));
      return comp ? comp.long_name : "";
    };

    setFormData((prev) => ({
      ...prev,
      address: {
        street: getComponent("route") + " " + getComponent("street_number"),
        area: getComponent("sublocality") || getComponent("locality") || "",
        block: "",
        lane: "",
        nearby: "",
        postalCode: getComponent("postal_code"),
      },
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      address: { ...prev.address, [name]: value },
    }));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div
        className="col-span-1 md:col-span-2 h-[250px] sm:h-[300px] md:h-[400px]"
        ref={mapRef}
      ></div>

      {Object.keys(formData.address).map((key) => (
        <div
          key={key}
          className="bg-white border border-gray-300 rounded-md shadow-sm p-3"
        >
          <label className="block text-sm font-medium capitalize mb-1">
            {key}
          </label>
          <input
            type="text"
            name={key}
            value={formData.address[key]}
            onChange={handleChange}
            className="w-full bg-transparent focus:outline-none"
          />
        </div>
      ))}
    </div>
  );
};

export default DriverRequest;
