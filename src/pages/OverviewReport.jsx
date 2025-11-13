import React, { useState, useEffect } from "react";
import { send } from "@emailjs/browser";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import nissan from "../assets/nissan.png";
import side_view from "../assets/side_view.jpg";
import top_view from "../assets/top_view.jpg";
import back_view from "../assets/back_view.webp";
import thunder_New from "../assets/thunder_New.png";
import scratch from "../assets/scratch.jpg";
import signature_customer from "../assets/signature_customer.webp";
import signature_sa from "../assets/signature_sa.jpg";
import car_left from "../assets/car_left.webp";

// ✅ Helper component for tick marks
const TickCell = ({ color, active }) => {
  const bg = {
    green: "bg-green-500",
    amber: "bg-yellow-400",
    red: "bg-red-500",
  }[color];

  return (
    <td className="border text-center w-10 h-6">
      {active ? (
        <div className={`w-full h-full flex items-center justify-center ${bg}`}>
          <span className="text-black font-bold text-xs">✔</span>
        </div>
      ) : null}
    </td>
  );
};

// ✅ Helper component for car images with marks
const CarImageWithArrows = ({ src, alt, marks }) => (
  <div className="relative w-64 sm:w-72 h-40 sm:h-52 border shadow-md flex items-center justify-center bg-white">
    <img src={src} alt={alt} className="w-full h-full object-contain" />
    {marks.map((pos, i) => (
      <img
        key={i}
        src={pos.type === "scratch" ? scratch : thunder_New}
        alt={pos.type}
        className="absolute w-6 h-6 sm:w-8 sm:h-8"
        style={{ top: pos.top, left: pos.left }}
      />
    ))}
  </div>
);

export default function OverviewReport() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // ✅ PDF Generator
  const generatePDF = async () => {
    const element = document.getElementById("report-content");
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("overview-report.pdf");

    return pdf.output("datauristring");
  };

  // ✅ Email Sender
  const sendEmail = async (e) => {
    e.preventDefault();
    const pdfDataUri = await generatePDF();

    const templateParams = {
      user_name: "Customer",
      user_email: email,
      message: "This is a test email with PDF attached.",
      pdf_attachment: pdfDataUri,
    };

    send("service_oyuhnij", "template_e5vct0u", templateParams, "gWGvV4DmmtiD_eqH2")
      .then((response) => {
        console.log("SUCCESS!", response.status, response.text);
        setMessage("Email sent successfully!");
      })
      .catch((error) => {
        console.error("FAILED...", error);
        setMessage("Failed to send email.");
      });
  };

  // ✅ Auto clear messages
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const reportSections = [
    {
      title: "Initial Inspection",
      rows: [
        { item: "Registration Book", green: false, amber: false, red: true, report: "Missing", identified: true, authorized: true, role: "SA" },
        { item: "Spare Wheel", green: false, amber: false, red: true, report: "Damaged", identified: true, authorized: true, role: "SA" },
      ],
    },
    {
      title: "Additional Jobs",
      rows: [
        { item: "Oil Change", green: true, amber: false, red: false, report: "Completed", identified: true, authorized: true, role: "Tech" },
      ],
    },
    {
      title: "Final Inspection",
      rows: [
        { item: "Headlights", green: true, amber: false, red: false, report: "Working fine", identified: true, authorized: true, role: "Tech" },
        { item: "Wipers", green: false, amber: true, red: false, report: "Weak spray", identified: true, authorized: true, role: "Tech" },
      ],
    },
  ];

  const customerData = {
    name: "John Doe",
    profession: "Engineer",
    contactNo: "99887766",
    email: "john.doe@example.com",
    whatsappNo: "99887766",
    address: "123 Main Street, City, Country",
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* ✅ Fixed Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-md p-4 z-10">
        <div className="bg-red-600 text-white font-bold text-base sm:text-lg md:text-xl px-4 py-3 rounded-md shadow-sm">
          <span>Nissan – Patrol – LE – 2025</span>
        </div>
      </header>

      {/* ✅ Scrollable Content */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 pt-28 pb-28 text-xs text-gray-900 max-w-6xl mx-auto" id="report-content">
        {/* Logo & Service Info */}
        <div className="flex flex-col sm:flex-row items-start justify-between border-b pb-4 mb-4 gap-4">
          <div className="flex items-start gap-4 flex-1">
            <img src={nissan} alt="Logo" className="w-28 sm:w-36 h-auto object-contain" />
            <div className="leading-relaxed text-sm sm:text-base">
              <h2 className="font-bold">Nissan Patrol Service Center</h2>
              <p>PATROL, AL FARWANYA, BLOCK 1</p>
              <p>ALI BIN MUBARAK AL DOUB</p>
              <p>Tel: 98001438</p>
            </div>
          </div>
          <div className="text-xs leading-relaxed border p-2 rounded min-w-[200px] sm:min-w-[240px]">
            <p><strong>VHC Date:</strong> 12/08/2025</p>
            <p><strong>Make:</strong> Nissan</p>
            <p><strong>Reg No:</strong> 12/3456</p>
            <p><strong>Customer:</strong> John Doe</p>
            <p><strong>Mobile:</strong> 99887766</p>
            <p><strong>VIN:</strong> JN8BY2YM9A6346389</p>
            <p><strong>Engine No:</strong> 9013068</p>
          </div>
        </div>

        {/* Customer Information */}
        <div className="my-6">
          <h3 className="font-semibold mb-2 text-sm">Customer Information</h3>
          <table className="w-full border text-xs">
            <tbody>
              <tr className="bg-gray-100">
                <td className="border px-2 py-1 font-semibold">Name:</td>
                <td className="border px-2 py-1">{customerData.name}</td>
                <td className="border px-2 py-1 font-semibold">Profession:</td>
                <td className="border px-2 py-1">{customerData.profession}</td>
              </tr>
              <tr>
                <td className="border px-2 py-1 font-semibold">Contact No:</td>
                <td className="border px-2 py-1">{customerData.contactNo}</td>
                <td className="border px-2 py-1 font-semibold">Email:</td>
                <td className="border px-2 py-1">{customerData.email}</td>
              </tr>
              <tr className="bg-gray-100">
                <td className="border px-2 py-1 font-semibold">WhatsApp No:</td>
                <td className="border px-2 py-1">{customerData.whatsappNo}</td>
                <td className="border px-2 py-1 font-semibold">Address:</td>
                <td className="border px-2 py-1" colSpan="3">{customerData.address}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Report Sections */}
        {reportSections.map((section, i) => (
          <div key={i} className="mb-6">
            <h3 className="font-semibold mb-2">{section.title}</h3>
            <table className="w-full border text-xs">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border px-2 py-1 text-left">Inspection Item</th>
                  <th className="border px-2 py-1 text-center">Green</th>
                  <th className="border px-2 py-1 text-center">Amber</th>
                  <th className="border px-2 py-1 text-center">Red</th>
                  <th className="border px-2 py-1 text-left">Report & Recommendations</th>
                  <th className="border px-2 py-1 text-center">Identified</th>
                  <th className="border px-2 py-1 text-center">Authorized</th>
                  <th className="border px-2 py-1 text-center">Role</th>
                </tr>
              </thead>
              <tbody>
                {section.rows.map((r, j) => (
                  <tr key={j}>
                    <td className="border px-2 py-1">{r.item}</td>
                    <TickCell color="green" active={r.green} />
                    <TickCell color="amber" active={r.amber} />
                    <TickCell color="red" active={r.red} />
                    <td className="border px-2 py-1">{r.report}</td>
                    <TickCell color="green" active={r.identified} />
                    <TickCell color="green" active={r.authorized} />
                    <td className="border text-center">{r.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {section.title === "Additional Jobs" && (
              <div className="my-10">
                <h3 className="font-semibold mb-2 text-sm">Vehicle Images</h3>
                <div className="flex justify-center gap-4 flex-wrap">
                  <CarImageWithArrows
                    src={car_left}
                    alt="Car Left Side"
                    marks={[
                      { top: "50%", left: "20%", type: "scratch" },
                      { top: "30%", left: "55%", type: "thunder" },
                    ]}
                  />
                  <CarImageWithArrows
                    src={side_view}
                    alt="Car Side"
                    marks={[
                      { top: "20%", left: "40%", type: "scratch" },
                      { top: "60%", left: "70%", type: "thunder" },
                    ]}
                  />
                  <CarImageWithArrows
                    src={top_view}
                    alt="Car Top"
                    marks={[
                      { top: "30%", left: "30%", type: "scratch" },
                      { top: "50%", left: "50%", type: "thunder" },
                    ]}
                  />
                  <CarImageWithArrows
                    src={back_view}
                    alt="Car Back"
                    marks={[{ top: "40%", left: "60%", type: "scratch" }]}
                  />
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Comments */}
        <div className="mt-6 text-xs">
          <p className="font-semibold">Comments:</p>
          <ul className="list-disc ml-6">
            <li>Dashboard indicator LED not working</li>
            <li>Wiper & Washer Spray weak</li>
          </ul>
        </div>

        {/* Signatures */}
        <div className="flex justify-between mt-12 flex-wrap gap-6">
          <div className="text-center flex-1">
            <img src={signature_sa} alt="Service Advisor Signature" className="w-32 sm:w-40 h-auto mx-auto" />
            <p className="mt-2 text-xs">Service Advisor Signature</p>
          </div>
          <div className="text-center flex-1">
            <img src={signature_customer} alt="Customer Signature" className="w-32 sm:w-40 h-auto mx-auto" />
            <p className="mt-2 text-xs">Customer Signature</p>
          </div>
        </div>

        {/* Email Form */}
        <div className="mt-6 text-xs">
          <h3 className="font-semibold mb-2">Send Email</h3>
          <form onSubmit={sendEmail} className="flex flex-wrap gap-2 items-center">
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="border rounded px-2 py-1 text-xs flex-1 min-w-[200px]"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 text-xs"
            >
              Send
            </button>
          </form>
          {message && <p className="text-green-600 text-xs mt-2">{message}</p>}
        </div>
      </main>

      {/* ✅ Fixed Footer */}
      <footer className="fixed bottom-0 left-0 right-0 flex justify-between items-center p-4 bg-gray-50 border-t shadow-md z-10">
        <button
          onClick={() => navigate("/addjobs")}
          className="bg-gray-300 hover:bg-gray-400 text-black font-semibold px-6 py-2 rounded-lg shadow-md transition"
        >
          ← Back
        </button>
        <button
          onClick={() => navigate("/driverRequest")}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition"
        >
          Proceed →
        </button>
      </footer>
    </div>
  );
}
