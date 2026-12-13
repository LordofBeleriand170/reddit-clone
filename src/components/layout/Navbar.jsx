"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import {
  Search,
  X,
  ChevronDown,
  LogIn,
  UserPlus,
  Moon,
  Sun,
  ShieldAlert,
  FileText,
  Shirt,
  Trophy,
  User as UserIcon,
  LogOut,
  Plus,
  Bell,
  ChatBubbleOutline,
  Apps,
} from "lucide-react";
import DefaultIcon from "../features/DefaultIcon";
import SearchResult from "../features/search/SearchDropdown";
import { useUserStore } from "@/features/userStore/userStore";
import { useOutsideClick } from "@/app/hooks/useOutsideClick";
import Image from "next/image";
import { useCommunityStore } from "@/features/communityStore/communityStore";
import { useSearchStore } from "@/features/searchStore/searchStore";
import { useThemeStore } from "@/features/store/useThemeStore";
import SearchDropdown from "../features/search/SearchDropdown";

const Navbar = () => {
  const { data: session, status } = useSession();
  const modalRef = useRef(null);

  const [communityButton, setCommunityButton] = useState(false);
  const [openUserOptions, setOpenUserOptions] = useState(false);

  const searchRef = useRef(null);
  const resultRef = useRef(null);
  const userOptionsRef = useRef(null);
  const isNavigatingRef = useRef(false);

  const router = useRouter();
  const searchParams = useParams();
  const pathname = usePathname();
  const queryParams = useSearchParams();

  const isSubmitPage = pathname?.includes("submit");
  const isSearchPage = pathname?.includes("search");

  const user = useUserStore((state) => state.user);
  const getUser = useUserStore((state) => state.getUser);
  const logout = useUserStore((state) => state.logout);
  const communityInfo = useCommunityStore((state) => state.communityInfo);
  const getCommunity = useCommunityStore((state) => state.getCommunity);

  const darkMode = useThemeStore((state) => state.darkMode);
  const toggleDarkMode = useThemeStore((state) => state.toggleDarkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const targetName =
    communityInfo?.community || searchParams?.type || searchParams?.user;
  const isUserScope = Boolean(searchParams?.user);

  const currentSearchString = queryParams.toString()
    ? `?${queryParams.toString()}`
    : "";
  const currentFullPath = pathname + currentSearchString;

  useEffect(() => {
    const handleGetCommunity = async () => {
      try {
        await getCommunity(targetName, user);
      } catch (err) {
        console.log("ERR: ", err);
      }
    };

    if ((!communityInfo && isSubmitPage) || isSearchPage) {
      handleGetCommunity();
    }
  }, [targetName]);

  useEffect(() => {
    if (user || status !== "authenticated" || !session) return;

    const handleUser = async () => {
      try {
        await getUser(session);
      } catch (err) {
        console.error(err);
      }
    };

    handleUser();
  }, [session, status, user, getUser]);

  const {
    searchQuery: search,
    setSearchQuery: setSearch,
    communitiesFound,
    setCommunitiesFound,
    searchOption,
    setSearchOption,
    loading,
    performSearch,
  } = useSearchStore();

  useEffect(() => {
    if (isNavigatingRef.current) return;

    const trimmed = search.trim();
    if (!trimmed) {
      setCommunitiesFound(undefined);
      setSearchOption(false);
      return;
    }

    const timer = setTimeout(() => {
      const scope =
        communityButton && (searchParams?.type || searchParams?.user)
          ? {
              type: searchParams?.user ? "user" : "community",
              name: searchParams?.type || searchParams?.user,
            }
          : null;

      performSearch(trimmed, isNavigatingRef.current, scope);
    }, 180);

    return () => clearTimeout(timer);
  }, [
    search,
    communityButton,
    searchParams,
    performSearch,
    setCommunitiesFound,
    setSearchOption,
  ]);

  useOutsideClick(searchRef, () => {
    setSearchOption(false);
    setCommunitiesFound(undefined);
  });

  useOutsideClick(userOptionsRef, () => {
    setOpenUserOptions(false);
  });

  useEffect(() => {
    if (searchParams?.type || searchParams?.user) {
      setCommunityButton(true);
    } else {
      setCommunityButton(false);
    }
  }, [searchParams]);

  const handleSearch = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    const trimmed = search.trim();
    if (!trimmed || isNavigatingRef.current) return;

    isNavigatingRef.current = true;
    const prefix =
      communityButton && (searchParams?.type || searchParams?.user)
        ? `/${searchParams?.user ? "user" : "r"}/${
            searchParams?.type || searchParams?.user
          }`
        : "";

    const url = `${prefix}/search?q=${encodeURIComponent(trimmed)}&type=posts`;

    setSearch("");
    setSearchOption(false);
    setCommunitiesFound(undefined);

    router.push(url);
    setTimeout(() => {
      isNavigatingRef.current = false;
    }, 300);
  };
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef?.current && !modalRef?.current?.contains(event.target)) {
        setOpenUserOptions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isDropdownOpen = Boolean(
    search?.trim().length > 0 && searchOption && communitiesFound?.length > 0,
  );

  useEffect(() => {
    setSearch("");
    setSearchOption(false);
    setCommunitiesFound(undefined);
  }, [pathname]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-14 px-4 bg-white dark:bg-[#1A282D] border-b border-[#EDEFF1] dark:border-[#344950] text-[#1A1A1B] dark:text-[#F2F4F5]">
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-[#FF4500] flex items-center justify-center text-white font-bold text-base shadow-sm">
            r/
          </div>
          <span className="hidden md:inline-block font-bold text-lg tracking-tight text-[#1A1A1B] dark:text-white">
            reddit_clone
          </span>
        </Link>
      </div>

      <div ref={searchRef} className="relative flex-1 max-w-2xl mx-4">
        <div
          className={`flex items-center h-10 px-3 ${
            isDropdownOpen && !communityInfo ? "rounded-t-2xl" : "rounded-full"
          } bg-[#F6F7F8] dark:bg-[rgb(34,50,55)] border border-transparent hover:border-gray-300 dark:hover:border-[#4B5563] focus-within:border-[#0045AC]
   dark:focus-within:border-[#4FBCFF] dark:focus-within:bg-[#1A282D]`}
        >
          <Search
            size={18}
            className="mr-2.5 shrink-0 text-gray-500 dark:text-gray-400"
          />

          {communityInfo !== undefined && communityButton && !loading && (
            <div
              id="communityButton"
              onClick={() => setCommunityButton(false)}
              className="flex items-center gap-1.5 px-2.5 py-1 mr-2 rounded-full text-xs font-semibold shrink-0 
    cursor-pointer bg-gray-200 dark:bg-[#2C3E44] hover:bg-gray-300 dark:hover:bg-[#344950] 
    text-gray-900 dark:text-gray-100 border border-gray-300/60 dark:border-[#3E555D]"
            >
              {!isUserScope &&
                (communityInfo &&
                communityInfo?.icon !== null &&
                communityInfo?.iconName !== null ? (
                  <div className="w-4 h-4 relative rounded-full overflow-hidden shrink-0">
                    <Image
                      src={communityInfo?.icon}
                      alt={communityInfo?.iconName || targetName}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex justify-center items-center rounded-full bg-gray-300 dark:bg-gray-700 h-4 w-4 shrink-0">
                    <DefaultIcon size="text-xs" />
                  </div>
                ))}

              <span className="whitespace-nowrap">
                {isUserScope ? "u/" : "r/"}
                {targetName}
              </span>

              <span className="flex items-center justify-center bg-gray-600/80 dark:bg-black/50 rounded-full p-0.5 shrink-0">
                <X className="h-2.5 w-2.5 text-white" />
              </span>
            </div>
          )}

          <input
            id="input"
            type="search"
            value={search}
            onChange={(e) => {
              const value = e.target.value;
              setSearch(value);

              if (!value.trim()) {
                setCommunitiesFound(undefined);
                setSearchOption(false);
              }
            }}
            placeholder={
              communityInfo !== undefined && communityButton && !loading
                ? `Search in ${isUserScope ? "u/" : "r/"}${targetName}`
                : "Search Reddit"
            }
            onKeyDown={(e) => {
              if (e.key === "Backspace" && search.length === 0) {
                setCommunityButton(false);
              } else if (e.key === "Enter" && search.trim().length > 2) {
                e.preventDefault();
                handleSearch();
              }
            }}
            className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500 dark:placeholder:text-gray-400 text-gray-900 dark:text-white"
          />
        </div>

        {isDropdownOpen && !communityInfo && (
          <div
            ref={resultRef}
            onPointerDown={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <SearchDropdown
              communitiesFound={communitiesFound}
              searchOption={searchOption}
              searchQuery={search}
              loading={loading}
              onSearchSubmit={handleSearch}
              onSelectCommunity={() => {
                setSearch("");
                setSearchOption(false);
                setCommunitiesFound(undefined);
              }}
            />
          </div>
        )}
      </div>
      <div className="flex items-center gap-2">
        <Link
          href="/submit"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-[#223237] text-gray-700 dark:text-gray-200 text-sm font-semibold transition-colors"
          title="Create Post"
        >
          <Plus size={20} className="text-gray-700 dark:text-gray-300" />
          <span className="hidden lg:inline">Create</span>
        </Link>

        {status !== "authenticated" ? (
          <div className="flex items-center gap-2">
            <Link
              href={`/login?callbackUrl=${encodeURIComponent(currentFullPath)}`}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border border-gray-300 dark:border-[#344950] text-[#0F1A1C] dark:text-[#F2F4F5] hover:bg-gray-50 dark:hover:bg-[#223237] transition-colors"
            >
              <LogIn size={16} />
              <span className="hidden sm:inline">Log In</span>
            </Link>
            <Link
              href="/register"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-[#FF4500] hover:bg-[#D93A00] text-white transition-all shadow-sm"
            >
              <UserPlus size={16} />
              <span>Sign Up</span>
            </Link>

            <button
              onClick={toggleDarkMode}
              aria-label="Toggle Theme"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#223237] text-gray-600 dark:text-gray-300 transition-colors cursor-pointer ml-1"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        ) : (
          <div className="relative" ref={userOptionsRef}>
            <button
              onClick={() => setOpenUserOptions((prev) => !prev)}
              className="flex items-center gap-2 p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-[#223237] border border-transparent hover:border-gray-200 dark:hover:border-[#344950] cursor-pointer transition-all"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-400 to-amber-500 flex items-center justify-center text-white font-bold text-xs shadow-sm">
                {user ? user?.name?.[0].toUpperCase() : "U"}
              </div>
              <div className="hidden md:flex flex-col text-left pr-1">
                <span className="text-xs font-semibold max-w-[100px] truncate leading-tight">
                  {user?.name || "User"}
                </span>
              </div>
              <ChevronDown
                size={14}
                className="text-gray-500 dark:text-gray-400"
              />
            </button>

            {openUserOptions && (
              <div
                className="absolute right-0 mt-2 w-64 rounded-3xl z-50 shadow-2xl border py-2 text-sm border-gray-200 dark:border-[#344950] text-[#1A1A1B] dark:text-[#F2F4F5] bg-white dark:bg-[#1A282D] overflow-hidden animate-in fade-in zoom-in-95 duration-100"
                ref={modalRef}
              >
                <Link
                  href={`/user/${user?.name}`}
                  onClick={() => setOpenUserOptions(false)}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-[#223237] transition-colors"
                >
                  <UserIcon
                    size={18}
                    className="text-gray-500 dark:text-gray-400"
                  />
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm">View Profile</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      u/{user?.name}
                    </span>
                  </div>
                </Link>

                <div className="my-1 border-t border-gray-100 dark:border-[#344950]" />

                {user?.role === "ADMIN" && (
                  <>
                    <Link
                      href="/admin"
                      onClick={() => setOpenUserOptions(false)}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-100 dark:hover:bg-[#223237] transition-colors"
                    >
                      <ShieldAlert
                        size={18}
                        className="text-gray-500 dark:text-gray-400"
                      />
                      <span>Admin Dashboard</span>
                    </Link>
                    <div className="my-1 border-t border-gray-100 dark:border-[#344950]" />
                  </>
                )}

                <div className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-gray-100 dark:hover:bg-[#223237] transition-colors">
                  <Shirt
                    size={18}
                    className="text-gray-500 dark:text-gray-400"
                  />
                  <span>Edit Avatar</span>
                </div>

                <div className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-gray-100 dark:hover:bg-[#223237] transition-colors">
                  <FileText
                    size={18}
                    className="text-gray-500 dark:text-gray-400"
                  />
                  <span>Drafts</span>
                </div>

                <div className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-gray-100 dark:hover:bg-[#223237] transition-colors">
                  <Trophy
                    size={18}
                    className="text-gray-500 dark:text-gray-400"
                  />
                  <span>Achievements</span>
                </div>

                <div className="my-1 border-t border-gray-100 dark:border-[#344950]" />

                <div
                  onClick={() => {
                    toggleDarkMode();
                  }}
                  className="flex items-center justify-between px-4 py-2.5 cursor-pointer hover:bg-gray-100 dark:hover:bg-[#223237] transition-colors"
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
                    <div className="bg-white w-4 h-4 rounded-full shadow-md transform transition-transform" />
                  </div>
                </div>

                <div className="my-1 border-t border-gray-100 dark:border-[#344950]" />

                <div
                  onClick={async () => {
                    await logout();
                    window.location.reload();
                  }}
                  className="flex items-center gap-3 px-4 py-2.5 cursor-pointer text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-[#223237] transition-colors"
                >
                  <LogOut size={18} />
                  <span>Log Out</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
