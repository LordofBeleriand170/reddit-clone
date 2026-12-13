import { useThemeStore } from "@/features/store/useThemeStore";
import { useUserStore } from "@/features/userStore/userStore";
import {
  FileText,
  LogOut,
  Moon,
  ShieldAlert,
  Shirt,
  Trophy,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import React, { useLayoutEffect } from "react";

const UserModal = () => {
  const darkMode = useThemeStore((state) => state.darkMode);
  const toggleDarkMode = useThemeStore((state) => state.toggleDarkMode);

  const user = useUserStore((state) => state.user);
  const logout = useUserStore((state) => state.logout);

  const isAdmin = user?.role === "ADMIN";

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="absolute right-0 mt-2 w-64  rounded-2xl z-50 shadow-xl border py-2 text-sm border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100 bg-white dark:bg-black">
      <Link
        href={`/user/${user?.name}`}
        className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors"
      >
        <UserIcon size={18} className="text-gray-500 dark:text-gray-400" />
        <div className="flex flex-col">
          <span className="font-semibold text-sm">View Profile</span>
          <span className="text-xs text-gray-500">u/{user?.name}</span>
        </div>
      </Link>

      <div className="my-1 border-t border-gray-200 dark:border-gray-800" />

      {isAdmin && (
        <>
          <Link
            href="/admin"
            className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors"
          >
            <ShieldAlert
              size={18}
              className="text-gray-500 dark:text-gray-400"
            />
            <span>Admin Dashboard</span>
          </Link>
          <div className="my-1 border-t border-gray-200 dark:border-gray-800" />
        </>
      )}

      <div className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
        <Shirt size={18} className="text-gray-500 dark:text-gray-400" />
        <span>Edit Avatar</span>
      </div>

      <div className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
        <FileText size={18} className="text-gray-500 dark:text-gray-400" />
        <span>Drafts</span>
      </div>

      <div className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
        <Trophy size={18} className="text-gray-500 dark:text-gray-400" />
        <span>Achievements</span>
      </div>

      <div className="my-1 border-t border-gray-200 dark:border-gray-800" />

      <div
        onClick={() => {
          toggleDarkMode();
        }}
        className="flex items-center justify-between px-4 py-2.5 cursor-pointer hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Moon size={18} className="text-gray-500 dark:text-gray-400" />
          <span>Dark Mode</span>
        </div>
        <div
          className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors ${
            darkMode ? "bg-blue-600 justify-end" : "bg-gray-300 justify-start"
          }`}
        >
          <div className="bg-white w-4 h-4 rounded-full shadow-md transform transition-transform" />
        </div>
      </div>

      <div className="my-1 border-t border-gray-200 dark:border-gray-800" />

      <div
        onClick={async () => {
          await logout();
          window.location.reload();
        }}
        className="flex items-center gap-3 px-4 py-2.5 cursor-pointer text-red-500 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors"
      >
        <LogOut size={18} />
        <span>Logout</span>
      </div>
    </div>
  );
};

export default UserModal;
