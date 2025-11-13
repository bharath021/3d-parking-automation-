import React from "react";
import { Outlet } from "react-router-dom";
import TopBar from "../components/TopBar";

/**
 * Fullscreen white app shell:
 * - TopBar on top
 * - Content fills viewport height
 * - White background everywhere
 */
export default function AppShell() {
  return (
    <div className="min-h-screen w-full bg-white text-[#0b1220]">
      <TopBar />
      <main className="min-h-[calc(100vh-56px)] w-full px-4 md:px-6 py-4 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

const wrap = {
  minHeight: "100vh",
  background: "#f5f7fa",   // light gray like your screenshot
  color: "#111827",
  fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Arial",
};

const main = {
  maxWidth: 1280,
  margin: "0 auto",
  padding: "16px 16px 32px",
};