import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import sedan from "../assets/sedan.jpg";
import suv from "../assets/suv.png";
import vav from "../assets/vav.png";

const CarModelSelection = () => {
  const navigate = useNavigate();

  // Example car model image URLs (replace with your actual images)
  const carImages = [
    sedan,
    suv,
    vav,
  ];

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center mb-4">
        <button onClick={() => navigate(-1)} className="mr-2">
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-lg font-semibold">Car Model</h1>
      </div>

      {/* Grid of cars */}
      <div className="grid grid-cols-3 gap-4">
        {carImages.map((src, index) => (
          <div
            key={index}
            className="border rounded-lg p-2 flex items-center justify-center hover:border-blue-500 cursor-pointer"
            onClick={() => navigate("/schematic")}
          >
            <img src={src} alt={`Car ${index + 1}`} className="w-full h-auto" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CarModelSelection;
