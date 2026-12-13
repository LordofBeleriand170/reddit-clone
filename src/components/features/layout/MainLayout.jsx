"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import MenuButton from "@/components/menuButton/MenuButton";
import Sidebar from "@/components/features/Sidebar";

export default function MainLayout({ children }) {
  const [sidebar, setSidebar] = useState(true);

  return (
    <div className="min-h-screen transition-colors duration-200 bg-[#dae0e6] text-gray-900">
      <Navbar />

      <main id="page" className="flex min-h-screen max-w-[1600px] mx-auto">
        <aside
          className={`sticky hidden 2xl:flex h-[calc(100vh-3.5rem)] transition-all duration-300  border-r border-gray-200 z-30 shrink-0 ${
            sidebar ? "w-64" : "w-0 overflow-hidden"
          }`}
        >
          <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
        </aside>

        <MenuButton sidebar={sidebar} setSidebar={setSidebar} />

        <div className="flex-1 flex justify-center 3xl:justify-start gap-6 p-4 md:p-6 overflow-y-auto">
          <div className={`w-full max-w-[90%] shrink-0 pt-14`}>{children}</div>
        </div>
      </main>
    </div>
  );
}
