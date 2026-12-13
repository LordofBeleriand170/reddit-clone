"use client";

import { Menu } from "lucide-react";
import React from "react";

const MenuButton = ({ sidebar, setSidebar }) => {
  return (
    <div
      id="border"
      className="relative hidden 2xl:flex items-baseline justify-center w-0.5 self-stretch z-40 shrink-0"
    >
      <button
        id="button-menu"
        onClick={(e) => {
          e.stopPropagation();
          setSidebar(!sidebar);
        }}
        className="sticky top-20 -left-4 bg-white border-gray-300 text-gray-700 hover:bg-gray-100 z-50 p-2 rounded-full border transition-all hover:scale-105 cursor-pointer shadow-md"
        title="Toggle Sidebar"
      >
        <Menu size={16} />
      </button>
    </div>
  );
};

export default MenuButton;
