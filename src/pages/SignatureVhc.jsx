import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import SignatureCanvas from "react-signature-canvas";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function SignaturePage() {
  const advisorSigRef = useRef({});
  const customerSigRef = useRef({});
  const navigate = useNavigate();

  const clearAdvisorSignature = () => advisorSigRef.current.clear();
  const clearCustomerSignature = () => customerSigRef.current.clear();

  const saveSignature = () => {
    if (advisorSigRef.current.isEmpty() || customerSigRef.current.isEmpty()) {
      toast.error("Both signatures are required!", { position: "top-center" });
      return;
    }

    toast.success("VHC submitted successfully!", {
      position: "top-center",
      autoClose: 1500,
    });

    setTimeout(() => {
      navigate("/reports");
    }, 1600);
  };

  return (
    <div className="flex flex-col items-center p-6 max-w-5xl mx-auto bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Signature Collection</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {/* Service Advisor Signature */}
        <div className="bg-white shadow-lg rounded-xl p-6 border">
          <h2 className="text-lg font-semibold mb-3 text-gray-700">Service Advisor</h2>
          <div className="border border-gray-300 rounded-lg bg-gray-100 overflow-hidden">
            <SignatureCanvas
              ref={advisorSigRef}
              penColor="black"
              canvasProps={{
                width: 450,
                height: 200,
                className: "bg-white rounded-md",
              }}
            />
          </div>
          <button
            onClick={clearAdvisorSignature}
            className="mt-3 px-4 py-2 text-sm border border-gray-400 rounded-md hover:bg-gray-100 transition"
          >
            Clear Signature
          </button>
        </div>

        {/* Customer Signature */}
        <div className="bg-white shadow-lg rounded-xl p-6 border">
          <h2 className="text-lg font-semibold mb-3 text-gray-700">Customer</h2>
          <div className="border border-gray-300 rounded-lg bg-gray-100 overflow-hidden">
            <SignatureCanvas
              ref={customerSigRef}
              penColor="black"
              canvasProps={{
                width: 450,
                height: 200,
                className: "bg-white rounded-md",
              }}
            />
          </div>
          <button
            onClick={clearCustomerSignature}
            className="mt-3 px-4 py-2 text-sm border border-gray-400 rounded-md hover:bg-gray-100 transition"
          >
            Clear Signature
          </button>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-8 max-w-4xl text-center">
        <p className="text-sm text-gray-600 leading-relaxed bg-white p-4 rounded-lg shadow">
          <strong>Disclaimer:</strong> I hereby authorize you to carry out the
          mentioned repairs in this digital vehicle checklist including parts
          and all necessary items and authorize the designated personnel under
          my responsibility to road test my vehicle for the purpose of testing.
          I assure that the company is not responsible for any items left in the
          vehicle or for any unforeseen circumstances. Owner must take his/her
          vehicle within three days from the notification of delivery date. Cost
          of storing the vehicle will be 3KD.
        </p>
      </div>

      {/* Submit */}
      <div className="mt-6">
        <button
          onClick={saveSignature}
          className="px-8 py-3 bg-red-600 text-white text-lg font-medium rounded-lg shadow-md hover:bg-red-700 transition"
        >
          Submit
        </button>
      </div>

      <ToastContainer />
    </div>
  );
}
