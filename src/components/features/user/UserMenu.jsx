"use client";

import { memo, useRef } from "react";

const UserMenu = memo(function UserMenu({
  user,
  darkMode,
  toggleDarkMode,
  logout,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useOutsideClick(ref, () => setOpen(false));

  const initial = user?.name?.[0]?.toUpperCase() ?? "U";

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((p) => !p)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`flex items-center gap-2 p-1.5 rounded-full ${HOVER} border border-transparent hover:border-gray-200 dark:hover:border-[#344950] cursor-pointer`}
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-400 to-amber-500 flex items-center justify-center text-white font-bold text-xs shadow-sm">
          {initial}
        </div>
        <span className="hidden md:block text-xs font-semibold max-w-[100px] truncate pr-1">
          {user?.name || "User"}
        </span>
        <ChevronDown size={14} className={ICON} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-64 rounded-3xl z-50 shadow-2xl border py-2 text-sm border-gray-200 dark:border-[#344950] text-[#1A1A1B] dark:text-[#F2F4F5] bg-white dark:bg-[#1A282D] overflow-hidden"
        >
          <Link
            href={`/user/${user?.name}`}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 ${HOVER}`}
          >
            <UserIcon size={18} className={ICON} />
            <div className="flex flex-col">
              <span className="font-semibold text-sm">View Profile</span>
              <span className={`text-xs ${ICON}`}>u/{user?.name}</span>
            </div>
          </Link>
          <Divider />

          {user?.role === "ADMIN" && (
            <>
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className={MENU_ITEM}
              >
                <ShieldAlert size={18} className={ICON} />
                <span>Admin Dashboard</span>
              </Link>
              <Divider />
            </>
          )}

          {[
            [Shirt, "Edit Avatar"],
            [FileText, "Drafts"],
            [Trophy, "Achievements"],
          ].map(([Icon, label]) => (
            <div key={label} className={MENU_ITEM}>
              <Icon size={18} className={ICON} />
              <span>{label}</span>
            </div>
          ))}
          <Divider />

          <div
            onClick={toggleDarkMode}
            className={`flex items-center justify-between px-4 py-2.5 cursor-pointer ${HOVER}`}
          >
            <div className="flex items-center gap-3">
              {darkMode ? (
                <Sun size={18} className="text-gray-400" />
              ) : (
                <Moon size={18} className="text-gray-500" />
              )}
              <span>Dark Mode</span>
            </div>
            <div
              className={`w-10 h-6 flex items-center rounded-full p-1 transition-colors ${
                darkMode
                  ? "bg-[#FF4500] justify-end"
                  : "bg-gray-300 justify-start"
              }`}
            >
              <div className="bg-white w-4 h-4 rounded-full shadow-md" />
            </div>
          </div>
          <Divider />

          <div
            onClick={async () => {
              await logout();
              window.location.reload();
            }}
            className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer text-red-600 dark:text-red-400 ${HOVER}`}
          >
            <LogOut size={18} />
            <span>Log Out</span>
          </div>
        </div>
      )}
    </div>
  );
});

export default UserMenu;
