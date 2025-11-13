import React, { useEffect, useMemo, useState } from "react";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  LineChart, Line,
  ResponsiveContainer,
  AreaChart, Area,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";

const COLORS = ["#B91C1C", "#EF4444", "#9CA3AF", "#111827"];

function Card({ title, children, className = "" }) {
  return (
    <div className={`bg-white border border-gray-200 rounded-xl p-4 shadow-sm ${className}`}>
      {title ? <h3 className="font-semibold text-gray-800 mb-2">{title}</h3> : null}
      {children}
    </div>
  );
}

/** Fullscreen white Dashboard */
export default function Dashboard() {
  const [center, setCenter] = useState("AutoVhc Center 1");
  const [date, setDate] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;
  });

  const [barData, setBarData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [lineData, setLineData] = useState([]);
  const [smoothLineData, setSmoothLineData] = useState([]);
  const [summaryStats, setSummaryStats] = useState([]);

  useEffect(() => {
    if (center === "AutoVhc Center 1") {
      setBarData([{ name: "Inspections", Completed: 120, Pending: 30, Issues: 15 }]);
      setPieData([
        { name: "Engine Issues", value: 40 },
        { name: "Body Damage", value: 25 },
        { name: "Tyres", value: 20 },
        { name: "Others", value: 15 },
      ]);
      setLineData([
        { name: "Week 1", inspections: 20 },
        { name: "Week 2", inspections: 35 },
        { name: "Week 3", inspections: 40 },
        { name: "Week 4", inspections: 30 },
      ]);
      setSmoothLineData([
        { day: "M", value: 200 },
        { day: "T", value: 250 },
        { day: "W", value: 500 },
        { day: "T", value: 400 },
        { day: "F", value: 100 },
        { day: "S", value: 250 },
        { day: "S", value: 150 },
      ]);
      setSummaryStats([
        { title: "Total Orders", value: "968,445 AED", sub: "Quantity: 1,128,790" },
        { title: "Dispatched", value: "616,604 AED", sub: "Quantity: 622,380" },
        { title: "Sales Order", value: "53,017,000 AED", sub: "Quantity: 1,185,029" },
        { title: "Under Packing", value: "200,941 AED", sub: "Quantity: 5,361" },
        { title: "Ready to Dispatch", value: "5,314 AED", sub: "Quantity: 9,224" },
        { title: "Invoiced", value: "46,975,415 AED", sub: "Quantity: 856,576" },
      ]);
    } else {
      setBarData([{ name: "Inspections", Completed: 90, Pending: 50, Issues: 10 }]);
      setPieData([
        { name: "Engine Issues", value: 20 },
        { name: "Body Damage", value: 35 },
        { name: "Tyres", value: 30 },
        { name: "Others", value: 15 },
      ]);
      setLineData([
        { name: "Week 1", inspections: 10 },
        { name: "Week 2", inspections: 25 },
        { name: "Week 3", inspections: 50 },
        { name: "Week 4", inspections: 45 },
      ]);
      setSmoothLineData([
        { day: "M", value: 150 },
        { day: "T", value: 300 },
        { day: "W", value: 200 },
        { day: "T", value: 450 },
        { day: "F", value: 350 },
        { day: "S", value: 180 },
        { day: "S", value: 220 },
      ]);
      setSummaryStats([
        { title: "Total Orders", value: "720,123 AED", sub: "Quantity: 850,200" },
        { title: "Dispatched", value: "505,320 AED", sub: "Quantity: 540,100" },
        { title: "Sales Order", value: "41,215,000 AED", sub: "Quantity: 950,350" },
        { title: "Under Packing", value: "180,245 AED", sub: "Quantity: 4,980" },
        { title: "Ready to Dispatch", value: "3,200 AED", sub: "Quantity: 7,110" },
        { title: "Invoiced", value: "39,870,200 AED", sub: "Quantity: 745,300" },
      ]);
    }
  }, [center, date]);

  const totalSmooth = useMemo(
    () => smoothLineData.reduce((sum, d) => sum + (d.value || 0), 0),
    [smoothLineData]
  );

  return (
    <div className="min-h-screen w-full bg-white">
      {/* Filters row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">AutoVhc Dashboard</h1>
          <p className="text-xs text-gray-500 -mt-0.5">Overview & live metrics</p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={center}
            onChange={(e) => setCenter(e.target.value)}
            className="border border-gray-300 bg-white rounded-md px-2.5 py-2 text-sm"
          >
            <option>AutoVhc Center 1</option>
            <option>AutoVhc Center 2</option>
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border border-gray-300 bg-white rounded-md px-2.5 py-2 text-sm"
          />
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        {summaryStats.map((s, i) => (
          <Card key={i}>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              {s.title}
            </div>
            <div className="text-[20px] sm:text-[22px] font-extrabold text-red-700 mt-1">
              {s.value}
            </div>
            <div className="text-[12px] text-gray-600 mt-1">{s.sub}</div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-12 gap-6">
        <Card title="Inspection Overview" className="col-span-12 md:col-span-3">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke="#374151" />
              <YAxis stroke="#374151" />
              <Tooltip />
              <Legend />
              <Bar dataKey="Completed" fill="#B91C1C" />
              <Bar dataKey="Pending" fill="#EF4444" />
              <Bar dataKey="Issues" fill="#9CA3AF" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Issue Distribution" className="col-span-12 md:col-span-3">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                dataKey="value"
                paddingAngle={4}
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card className="col-span-12 md:col-span-6">
          <div className="flex items-baseline gap-2 mb-2">
            <h3 className="font-semibold text-gray-800">Daily Load</h3>
            <span className="text-xs text-gray-500">({date})</span>
          </div>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-2xl font-extrabold text-red-700">{totalSmooth}</span>
            <span className="text-gray-600 text-sm">total inspections</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={smoothLineData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" stroke="#374151" />
              <YAxis stroke="#374151" />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="#B91C1C" fill="url(#colorValue)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Weekly Inspections" className="col-span-12 md:col-span-6">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke="#374151" />
              <YAxis stroke="#374151" />
              <Tooltip />
              <Line type="monotone" dataKey="inspections" stroke="#B91C1C" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Performance Radar" className="col-span-12 md:col-span-6">
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={pieData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="name" />
              <PolarRadiusAxis />
              <Radar name="Issues" dataKey="value" stroke="#B91C1C" fill="#EF4444" fillOpacity={0.55} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}