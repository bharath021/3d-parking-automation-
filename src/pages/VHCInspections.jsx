import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

// The CSS for react-toastify needs to be included directly since external files cannot be imported.
const toastifyCss = `
.Toastify__toast-container {
  z-index: 9999;
  position: fixed;
  padding: 4px;
  width: 320px;
  box-sizing: border-box;
  color: #fff;
  font-family: sans-serif;
  top: 1em;
  left: 50%;
  transform: translateX(-50%);
}
.Toastify__toast--success {
  background: #28a745;
}
.Toastify__toast--error {
  background: #dc3545;
}
.Toastify__toast {
  position: relative;
  min-height: 64px;
  box-sizing: border-box;
  margin-bottom: 1em;
  padding: 8px;
  display: flex;
  justify-content: space-between;
  max-height: 800px;
  overflow: hidden;
  font-size: 14px;
  border-radius: 4px;
  cursor: pointer;
  -webkit-transform: translate3d(0,0,0);
  transform: translate3d(0,0,0);
  -webkit-box-shadow: 0 1px 10px 0 rgba(0,0,0,.1), 0 2px 15px 0 rgba(0,0,0,.05);
  box-shadow: 0 1px 10px 0 rgba(0,0,0,.1), 0 2px 15px 0 rgba(0,0,0,.05);
}
.Toastify__close-button {
  color: #fff;
  font-weight: bold;
  opacity: 0.7;
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
}
`;

function SubFieldOptions({ item, onSave }) {
  const [data, setData] = useState({
    severity: "",
    observation: "",
    issue: "",
    comment: "",
    videoURL: null,
    photoFile: null,
  });

  const videoPreviewRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);
  const streamRef = useRef(null);

  const [showRecorder, setShowRecorder] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  // Update a single field in the data state
  const updateData = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  // Photo Handling
  const handlePhotoClick = () => {
    setShowPhotoModal(true);
  };

  // Capture a snapshot from the camera stream
  const capturePhoto = () => {
    const video = videoPreviewRef.current;
    if (!video) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      const file = new File([blob], `photo-${Date.now()}.jpeg`, {
        type: "image/jpeg",
      });
      updateData("photoFile", file);
      toast.success(`📸 Photo attached for ${item}!`, { autoClose: 2000 });
      handleClosePhotoModal();
    }, "image/jpeg");
  };

  const handleClosePhotoModal = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
    }
    setShowPhotoModal(false);
  };

  // Video Recording Flow
  const handleVideoClick = () => {
    setShowRecorder(true);
  };

  useEffect(() => {
    if (showRecorder || showPhotoModal) {
      const startStream = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: showRecorder,
          });
          streamRef.current = stream;
          if (videoPreviewRef.current) {
            videoPreviewRef.current.srcObject = stream;
            videoPreviewRef.current.play();
          }

          if (showRecorder) {
            recordedChunksRef.current = [];
            const recorder = new MediaRecorder(stream, {
              mimeType: "video/webm",
            });
            mediaRecorderRef.current = recorder;
            recorder.ondataavailable = (e) => {
              if (e.data.size > 0) {
                recordedChunksRef.current.push(e.data);
              }
            };
            recorder.onstop = () => {
              const blob = new Blob(recordedChunksRef.current, {
                type: "video/webm",
              });
              const url = URL.createObjectURL(blob);
              updateData("videoURL", url);
              toast.success("🎥 Video recording stopped!", {
                autoClose: 2000,
              });
            };
            recorder.start();
            setIsRecording(true);
          }
        } catch (err) {
          console.error("Camera access failed:", err);
          toast.error("Camera access denied.", { autoClose: 2000 });
          setShowRecorder(false);
          setShowPhotoModal(false);
        }
      };

      startStream();

      return () => {
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((t) => t.stop());
        }
      };
    }
  }, [showRecorder, showPhotoModal]);

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
    }
    setIsRecording(false);
  };

  const handleCloseRecorder = () => {
    stopRecording();
    setShowRecorder(false);
  };

  const handleSaveData = () => {
    onSave(item, data);
    toast.success(`✅ Data for ${item} saved!`, { autoClose: 2000 });
  };

  return (
    <>
   <div className="mt-2 border-l-2 border-gray-200 pl-4 space-y-3 text-sm">
      <style>{toastifyCss}</style>
      {/* Severity Buttons */}
      <div className="flex items-center space-x-2">
        <span className="font-semibold">Severity:</span>
        {["Red", "Amber", "None"].map((level) => {
          const isActive = data.severity === level;
          let baseColor =
            level === "Red"
              ? "bg-red-500"
              : level === "Amber"
              ? "bg-yellow-400"
              : "bg-gray-400";

          let activeRing =
            level === "Red"
              ? "ring-2 ring-red-700"
              : level === "Amber"
              ? "ring-2 ring-yellow-600"
              : "ring-2 ring-gray-600";

          return (
            <button
              key={level}
              onClick={() => updateData("severity", level)}
              className={`px-4 py-2 rounded text-white font-medium ${baseColor} ${
                isActive ? activeRing + " scale-105" : "opacity-80"
              } transition-transform`}
            >
              {level}
            </button>
          );
        })}
      </div>

      {/* Observation Dropdown */}
      <div>
        <label className="font-semibold">Observation:</label>
        <select
          value={data.observation}
          onChange={(e) => updateData("observation", e.target.value)}
          className="ml-2 border rounded p-1"
        >
          <option value="">Select</option>
          <option value="Visual">Visual</option>
          <option value="Functional">Functional</option>
          <option value="Tested">Tested</option>
        </select>
      </div>

      {/* Issue Dropdown */}
      <div>
        <label className="font-semibold">Issue:</label>
        <select
          value={data.issue}
          onChange={(e) => updateData("issue", e.target.value)}
          className="ml-2 border rounded p-1"
        >
          <option value="">Select</option>
          <option value="Crack">Crack</option>
          <option value="Scratch">Scratch</option>
          <option value="Loose">Loose</option>
          <option value="Broken">Broken</option>
        </select>
      </div>

      {/* Comment */}
      <div>
        <label className="font-semibold">Comment:</label>
        <input
          type="text"
          placeholder="Enter comment"
          value={data.comment}
          onChange={(e) => updateData("comment", e.target.value)}
          className="ml-2 border rounded p-1 w-2/3"
        />
      </div>

      <div className="flex items-center space-x-4">
        <button
          onClick={handlePhotoClick}
          className="flex items-center justify-center w-8 h-8 rounded-full text-blue-600 hover:bg-gray-200"
          title="Take Photo"
        >
          📸
        </button>
        <button
          onClick={handleVideoClick}
          className="flex items-center justify-center w-8 h-8 rounded-full text-red-600 hover:bg-gray-200"
          title="Take Video"
        >
          📹
        </button>
      </div>

      {data.videoURL && (
        <div className="flex flex-col items-start space-y-2 mt-2">
          <video src={data.videoURL} controls className="w-full rounded border" />
          <button
            onClick={() => updateData("videoURL", null)}
            className="text-red-600 text-sm flex items-center gap-1"
          >
            <span className="text-xl leading-none">&times;</span> Remove Video
          </button>
        </div>
      )}

      {data.photoFile && (
        <div className="flex flex-col items-start space-y-2 mt-2">
          <img
            src={URL.createObjectURL(data.photoFile)}
            alt="Captured"
            className="w-full rounded border"
          />
          <button
            onClick={() => updateData("photoFile", null)}
            className="text-red-600 text-sm flex items-center gap-1"
          >
            <span className="text-xl leading-none">&times;</span> Remove Photo
          </button>
        </div>
      )}

      <div className="mt-3">
        <button
          onClick={handleSaveData}
          className="bg-red-600 text-white px-6 py-2 rounded shadow hover:bg-red-700"
        >
          Save
        </button>
      </div>

      {showRecorder && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative w-full h-full p-4 flex flex-col items-center justify-center">
            <video
              ref={videoPreviewRef}
              className="w-full h-full object-contain rounded"
              autoPlay
              playsInline
              muted
            />
            <div className="absolute bottom-10 flex space-x-4">
              {isRecording ? (
                <button
                  onClick={stopRecording}
                  className="bg-red-600 text-white p-4 rounded-full shadow-lg"
                >
                  Stop Recording
                </button>
              ) : (
                <button
                  onClick={handleCloseRecorder}
                  className="bg-gray-500 text-white p-4 rounded-full shadow-lg"
                >
                  Close
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {showPhotoModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative w-full h-full p-4 flex flex-col items-center justify-center">
            <video
              ref={videoPreviewRef}
              className="w-full h-full object-contain rounded"
              autoPlay
              playsInline
              muted
            />
            <div className="absolute bottom-10 flex space-x-4">
              <button
                onClick={capturePhoto}
                className="bg-blue-600 text-white p-4 rounded-full shadow-lg"
              >
                Take Photo
              </button>
              <button
                onClick={handleClosePhotoModal}
                className="bg-gray-500 text-white p-4 rounded-full shadow-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}

function InspectionSection({ title, items }) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState(null);
  const [sectionData, setSectionData] = useState({});

  const handleSaveSubField = (item, data) => {
    setSectionData((prev) => ({
      ...prev,
      [item]: data,
    }));
  };

  return (
    <div className="bg-white rounded shadow mb-2">
      {/* Section Header */}
      <div
        className="flex justify-between items-center p-3 border-b cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h2 className="text-lg font-bold">{title}</h2>
        <span>{isOpen ? "▲" : "▼"}</span>
      </div>

      {/* Items */}
      {isOpen && (
        <div>
          {items.map((item, idx) => (
            <div key={idx} className="border-b p-3">
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() =>
                  setExpandedItem(expandedItem === item ? null : item)
                }
              >
                <span className="font-medium">{item}</span>
                <span>{expandedItem === item ? "▲" : "▼"}</span>
              </div>
              {expandedItem === item && (
                <SubFieldOptions item={item} onSave={handleSaveSubField} />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function VhcInspection() {
  const navigate = useNavigate();

  const sections = [
    {
      title: "External Body Condition",
      items: ["Front Bumper", "Rear Bumper", "Doors & Panels", "Windshield"],
    },
    {
      title: "Internal Component Availability",
      items: ["Dashboard", "Seats", "AC Controls", "Gear Lever"],
    },
    { title: "Wiper Blades", items: ["Front Wipers", "Rear Wipers"] },
    { title: "Inside Cabin Check", items: ["Steering", "Pedals", "Instrument Panel"] },
    { title: "Around the Wheel", items: ["Front Left", "Front Right", "Rear Left", "Rear Right"] },
    { title: "Under the Vehicle", items: ["Drain Engine", "Coolant", "Driveshaft Boot", "Exhaust Pipes"] },
    { title: "Engine Room Check", items: ["Oil Level", "Battery", "Belts"] },
    { title: "Final Inspection", items: ["Walkaround", "Checklist Review"] },
    { title: "Additional Comment", items: ["Final Notes"] },
    { title: "Additional Job Required", items: ["Repair", "Replacement"] },
  ];

  return (
    <>
   {/* <div className="max-w-3xl mx-auto mt-4 p-2 bg-gray-100 rounded-lg shadow-md"> */}
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar />
      {sections.map((section, idx) => (
        <InspectionSection
          key={idx}
          title={section.title}
          items={section.items}
        />
      ))}

      {/* Footer Buttons */}
        <div className="flex justify-between items-center mt-[7.3em] gap-4 ">
          <button
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg"
            onClick={() => navigate("/initialrequest")}
          >
            ← Back
          </button>
          <button
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg"
            onClick={() => navigate("/addjobs")}
          >
            AddJobs →
          </button>
        </div>


    {/* </div> */}
    </>
  );
}
