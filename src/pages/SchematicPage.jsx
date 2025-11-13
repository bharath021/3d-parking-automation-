import React, { useState, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Lock, MapPin, Video, Camera } from "lucide-react";
import front_view from "../assets/front_view.jpg";
import side_view from "../assets/side_view.jpg";
import back_view from "../assets/back_view.webp";
import top_view from "../assets/top_view.jpg";
import './SchematicPage.css';
import VhcInspection from "./VHCInspections";

// ---- Configs ---------------------------------------------------------------
const VEHICLE_INFO = {
  vehicleNo: "12/23456",
  roNo: "302342",
  model: "Nissan X-Trail 2025",
  color: "Red",
};

const DAMAGE_TYPES = [
  "Dent",
  "Scratch",
  "Paint Gone",
  "Frame Weakness",
  "Glass Crack",
  "Bumper Damage",
  "Other",
];

const ISSUES = [
  "Dent across the door",
  "Paint faded across the highlighted area",
  "Glass cracked on the rear view mirror",
  "other"
]

const VIEW_LABELS = {
  front: "Front",
  side: "Side",
  back: "Back",
  top: "Top",
};

// ---- Component -------------------------------------------------------------
const SchematicPage = () => {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState("SCHEMATIC");
  const [view, setView] = useState("front");
  const [formData, setFormData] = useState({
    recall: false,
  });

  const imgRef = useRef(null);
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const recordedChunksRef = useRef([]);

  const [markersByView, setMarkersByView] = useState({
    front: [],
    side: [],
    back: [],
    top: [],
  });

  const [activeMarker, setActiveMarker] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingMarkerId, setRecordingMarkerId] = useState(null);

  // ---- Start Recording ----
  const startRecording = async (markerId) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "environment"
        },
        audio: true,
      });
      streamRef.current = stream;

      // Ensure the video element is available by rendering it and then playing the stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.muted = true;
        videoRef.current.playsInline = true;
        videoRef.current.play().catch(err => {
          console.warn("Autoplay prevented:", err);
        });
      }

      recordedChunksRef.current = [];
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          recordedChunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: "video/webm" });
        const fileName = `${VEHICLE_INFO.roNo}_${markerId}.webm`;
        const url = URL.createObjectURL(blob);

        updateMarker(markerId, (prev) => ({
          ...prev,
          videos: [...(prev.videos || []), { url, fileName }],
        }));

        setIsRecording(false);
        setRecordingMarkerId(null);

        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
        }
        if (videoRef.current) {
          videoRef.current.srcObject = null;
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingMarkerId(markerId);
    } catch (err) {
      console.error("Recording failed", err);
      alert("Camera access failed. Please ensure your browser has camera permissions enabled and try again.");
    }
  };

  // ---- Stop Recording ----
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }
  };

  const getImage = useMemo(() => {
    switch (view) {
      case "front":
        return front_view;
      case "side":
        return side_view;
      case "back":
        return back_view;
      case "top":
        return top_view;
      default:
        return front_view;
    }
  }, [view]);

  const handleImageClick = (e) => {
    if (!imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const newMarker = {
      id: markersByView[view].length + 1,
      x,
      y,
      severity: "grey",
      damageType: "Dent",
      comment: "",
      jobAdded: formData.recall
    };

    setMarkersByView((prev) => ({
      ...prev,
      [view]: [...prev[view], newMarker],
    }));
    setActiveMarker(newMarker.id);
  };

  const updateMarker = (id, patch) => {
    setMarkersByView((prev) => ({
      ...prev,
      [view]: prev[view].map((m) => {
        if (m.id !== id) return m;
        if (typeof patch === "function") {
          return patch(m);
        }
        return { ...m, ...patch };
      }),
    }));
  };

  const handleSeverityChange = (id, severity) => updateMarker(id, { severity });
  const handleDamageTypeChange = (id, damageType) => updateMarker(id, { damageType });
  const handleCommentChange = (id, comment) => updateMarker(id, { comment });
  const handleJobAddedChange = (id, jobAdded) => updateMarker(id, { jobAdded });

  const markerColorClass = (severity) =>
    ({
      red: "bg-red-600",
      amber: "bg-orange-500",
      grey: "bg-gray-500",
    }[severity] || "bg-gray-500");

  const markers = markersByView[view];
  const active = markers.find((m) => m.id === activeMarker) || null;

  return (
  <div className="min-h-screen bg-gray-50 flex flex-col">
    {/* Video View */}
    <div className={`fixed inset-0 z-50 ${isRecording ? 'block' : 'hidden'} bg-black`}>
      <div className="full-screen-camera-view">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="full-screen-video-element"
        />
        <div className="full-screen-controls">
          <button
            type="button"
            onClick={stopRecording}
            className="p-3 rounded-full bg-gray-700 text-white hover:bg-gray-800 flex items-center justify-center shadow"
            title="Stop Recording"
          >
            <div className="w-5 h-5 bg-red-500 rounded-full"></div>
          </button>
        </div>
      </div>
    </div>

    {/* Main UI */}
    <div className="sticky top-0 z-10 bg-white border-b">
      <div className="mx-auto px-7 py-3 flex items-center justify-center">
        <div className="w-full">
          <h1 className="text-xl font-bold text-gray-700 text-center py-4">SA - Inspection</h1>
        </div>
      </div>
    </div>
    <div className="flex-1 flex flex-col p-4 sm:p-6 lg:p-8">
      <div className="bg-gray-100 rounded-lg shadow-inner flex flex-col flex-grow">
        <div className="bg-red-600 text-white font-bold text-xl px-4 py-3 rounded-md mb-4">
          <span className="block">Nissan – Patrol – LE – 2025</span>
        </div>
        <div className="mt-4 border-b flex flex-wrap gap-2 text-sm sm:text-base">
          {["SCHEMATIC", "LIST", "MEDIA"].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-3 sm:px-4 py-2 -mb-px border-b-2 ${
                selectedTab === tab
                  ? "border-red-600 text-red-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        {selectedTab === "SCHEMATIC" && (
          <div className="flex-1 flex flex-col mt-4">
            <div className="flex flex-wrap gap-2 mb-3">
              {Object.keys(VIEW_LABELS).map((v) => (
                <button
                  key={v}
                  onClick={() => {
                    setView(v);
                    setActiveMarker(null);
                  }}
                  className={`px-3 py-1.5 text-xs sm:text-sm rounded-full border ${
                    view === v
                      ? "bg-red-600 text-white border-red-600"
                      : "bg-white text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {VIEW_LABELS[v]}
                </button>
              ))}
            </div>
            <div className="flex-1 flex flex-col">
              <div
                className="flex-1 relative rounded-xl overflow-hidden bg-white border shadow-sm"
                onClick={handleImageClick}
              >
                <img
                  ref={imgRef}
                  src={getImage}
                  alt={`${VIEW_LABELS[view]} view schematic`}
                  className="w-full h-full object-contain select-none"
                  draggable={false}
                />
                {markers.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`absolute ${markerColorClass(
                      m.severity
                    )} text-white w-7 h-7 rounded-full text-xs font-semibold grid place-items-center ring-2 ring-white shadow cursor-pointer`}
                    style={{
                      top: `${m.y}%`,
                      left: `${m.x}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveMarker((prev) => (prev === m.id ? null : m.id));
                    }}
                    title={`#${m.id} • ${m.damageType}`}
                  >
                    {m.id}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 sm:mt-6 flex-1 flex flex-col bg-white border rounded-xl shadow-sm overflow-hidden">
              <div className="px-3 sm:px-4 py-2 border-b bg-gray-50 font-semibold text-sm">
                {VIEW_LABELS[view]} – Damage Summary
              </div>
              <div className="flex-1 overflow-x-auto">
                <table className="min-w-full h-full flex flex-col text-xs sm:text-sm">
                  <thead className="bg-gray-50 flex-none">
                    <tr className="text-left flex">
                      <Th className="flex-1">Serial No.</Th>
                      <Th className="flex-1">Type</Th>
                      <Th className="flex-1">Severity</Th>
                      <Th className="flex-1">Job Added</Th>
                      <Th className="flex-1">Comment</Th>
                      <Th className="flex-1 text-right">Actions</Th>
                    </tr>
                  </thead>
                  <tbody className="flex-1 overflow-y-auto">
                    {markers.length === 0 && (
                      <tr className="flex flex-1">
                        <td
                          colSpan={6}
                          className="flex-1 flex items-center justify-center px-4 py-6 text-center text-gray-500"
                        >
                          Click on the image to add a marker.
                        </td>
                      </tr>
                    )}
                    {markers.map((m) => (
                      <tr key={m.id} className="border-t flex">
                        <Td className="flex-1">{m.id}</Td>
                        <Td className="flex-1">{m.damageType}</Td>
                        <Td className="flex-1">
                          <span
                            className={`inline-flex items-center gap-2 px-2 py-0.5 rounded-full text-xs font-medium text-white ${markerColorClass(
                              m.severity
                            )}`}
                          >
                            {m.severity === "red"
                              ? "Severe"
                              : m.severity === "amber"
                              ? "Amber"
                              : "None"}
                          </span>
                        </Td>
                        <Td className="flex-1">{m.jobAdded ? "Yes" : "No"}</Td>
                        <Td className="flex-1 max-w-[280px] truncate" title={m.comment}>
                          {m.comment || <span className="text-gray-400">—</span>}
                        </Td>
                        <Td className="flex-1 text-right">
                          {m.videos?.map((vid, i) => (
                            <a
                              key={i}
                              href={vid.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-600 hover:underline block"
                            >
                              {vid.fileName}
                            </a>
                          ))}
                        </Td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        {selectedTab === "LIST" && (
          <div className="mt-4 flex-1">
            <VhcInspection />
          </div>
        )}
        {selectedTab === "MEDIA" && (
          <div className="mt-6 flex-1 text-gray-500 flex items-center justify-center">
            (Optional) A dedicated media gallery can be listed here if you add photo/video capture later.
          </div>
        )}
        {selectedTab !== "LIST" && (
          <div className="flex-none flex justify-between items-center gap-4 mt-auto py-4">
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
        )}
      </div>
    </div>
    {active && !isRecording && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-4 sm:p-6 relative max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between border-b pb-2 mb-4">
            <h2 className="font-semibold text-lg">Edit Marker #{active.id}</h2>
            <button
              onClick={() => setActiveMarker(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="space-y-4 text-sm">
            <div>
              <label className="block text-sm font-medium mb-2">Severity</label>
              <div className="flex gap-2">
                <Chip
                  active={active.severity === "red"}
                  className="bg-red-600 text-white"
                  onClick={() => handleSeverityChange(active.id, "red")}
                >
                  Severe
                </Chip>
                <Chip
                  active={active.severity === "amber"}
                  className="bg-orange-500 text-white"
                  onClick={() => handleSeverityChange(active.id, "amber")}
                >
                  Amber
                </Chip>
                <Chip
                  active={active.severity === "grey"}
                  className="bg-gray-500 text-white"
                  onClick={() => handleSeverityChange(active.id, "grey")}
                >
                  None
                </Chip>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Observation Type</label>
              <select
                className="w-full border rounded-lg px-3 py-2 text-sm"
                value={active.damageType}
                onChange={(e) => handleDamageTypeChange(active.id, e.target.value)}
              >
                {DAMAGE_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Issue</label>
              <select
                className="w-full border rounded-lg px-3 py-2 text-sm"
                value={active.damageType}
                onChange={(e) => handleDamageTypeChange(active.id, e.target.value)}
              >
                {ISSUES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                  ))}
              </select>
            </div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="jobAdded"
                checked={active.jobAdded || false}
                onChange={(e) => handleJobAddedChange(active.id, e.target.checked)}
              />
              Add Job
            </label>
            <div>
              <label className="block text-sm font-medium mb-2">Comment</label>
              <textarea
                className="w-full border rounded-lg px-3 py-2 text-sm"
                rows={3}
                value={active.comment}
                onChange={(e) => handleCommentChange(active.id, e.target.value)}
                placeholder="Describe the issue, parts needed, etc."
              />
            </div>
            <div className="flex gap-4 items-center">
              {!isRecording ? (
                <button
                  type="button"
                  onClick={() => startRecording(active.id)}
                  className="p-3 rounded-full bg-red-600 text-white hover:bg-red-700 flex items-center justify-center shadow"
                  title="Start Recording"
                >
                  <Video className="w-5 h-5" />
                </button>
              ) : (
                <></>
              )}
              <button
                type="button"
                onClick={() => console.log("snapshot")}
                className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 flex items-center justify-center shadow"
                title="Take Snapshot"
              >
                <Camera className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs text-gray-500">
              Pos: {active.x.toFixed(1)}%, {active.y.toFixed(1)}%
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button
              className="px-4 py-2 rounded-lg border hover:bg-gray-50 text-sm"
              onClick={() => setActiveMarker(null)}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm"
              onClick={() => setActiveMarker(null)}
            >
              Save
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
);
};

// ... (Rest of your helper components)
const InfoCard = ({ label, value }) => (
  <div className="bg-white border rounded-xl shadow-sm px-4 py-3">
    <div className="text-xs text-gray-500">{label}</div>
    <div className="text-sm font-semibold">{value}</div>
  </div>
);

const Th = ({ children, className = "" }) => (
  <th className={`px-4 py-2 text-xs font-semibold text-gray-600 ${className}`}>
    {children}
  </th>
);

const Td = ({ children, className = "" }) => (
  <td className={`px-4 py-2 align-top ${className}`}>{children}</td>
);

const Chip = ({ children, onClick, className = "", active }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
      active ? "" : "opacity-80 hover:opacity-100"
    } ${className}`}
  >
    {children}
  </button>
);

const DamageListAllViews = ({ markersByView }) => {
  const rows = Object.entries(markersByView).flatMap(([v, list]) =>
    list.map((m) => ({
      view: v,
      ...m,
    }))
  );

  const viewName = (v) =>
    ({ front: "Front", side: "Side", back: "Back", top: "Top" }[v] || v);

  const pill = (sev) =>
    ({
      red: "bg-red-600",
      amber: "bg-orange-500",
      grey: "bg-gray-500",
    }[sev] || "bg-gray-500");

  return (
    <div className="bg-white border rounded-xl shadow-sm ">
      <div className="px-4 py-3 border-b bg-gray-50 font-semibold">
        All Damages
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-left">
              <Th>View</Th>
              <Th>#</Th>
              <Th>Type</Th>
              <Th>Severity</Th>
              <Th>Comment</Th>
              <Th>Location</Th>
              <Th>Job Added</Th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                  No damages recorded yet.
                </td>
              </tr>
            )}
            {rows.map((r) => (
              <tr key={`${r.view}-${r.id}`} className="border-t">
                <Td>{viewName(r.view)}</Td>
                <Td>{r.id}</Td>
                <Td>{r.damageType}</Td>
                <Td>
                  <span
                    className={`inline-flex items-center gap-2 px-2 py-0.5 rounded-full text-xs font-medium text-white ${pill(
                      r.severity
                    )}`}
                  >
                    {r.severity === "red"
                      ? "Severe"
                      : r.severity === "amber"
                      ? "Amber"
                      : "None"}
                  </span>
                </Td>
                <Td className="max-w-[360px] truncate" title={r.comment}>
                  {r.comment || <span className="text-gray-400">—</span>}
                </Td>
                <Td>
                  <span className="inline-flex items-center gap-1 text-gray-600">
                    <MapPin size={14} />
                    {r.x.toFixed(1)}%, {r.y.toFixed(1)}%
                  </span>
                </Td>
                <Td>{r.jobAdded ? "Yes" : "No"}</Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SchematicPage;