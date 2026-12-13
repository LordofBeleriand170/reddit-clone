"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useUserStore } from "@/features/userStore/userStore";
import UserPosts from "./UserPosts";
import UserComment from "./UserComment";
import UserOverview from "./UserOverview";

const UserClient = ({ initialUser }) => {
  const params = useParams();
  const viewedUser = useUserStore((state) => state.viewedUser);
  const setViewedUser = useUserStore((state) => state.setViewedUser);

  if (initialUser && viewedUser?.id !== initialUser.id) {
    useUserStore.setState({
      viewedUser: initialUser,
      viewedUserLoading: false,
    });
  }

  const [activeTab, setActiveTab] = useState(
    params?.option ? params.option.toLowerCase() : "overview",
  );

  useEffect(() => {
    if (initialUser && viewedUser?.id !== initialUser.id) {
      setViewedUser(initialUser);
    }
  }, [initialUser, viewedUser?.id, setViewedUser]);

  const profile = viewedUser?.id === initialUser?.id ? viewedUser : initialUser;

  const options = [
    "Overview",
    "Posts",
    "Comments",
    "Saved",
    "History",
    "Hidden",
    "Upvoted",
    "Downvoted",
  ];

  const handleTabChange = (opt) => {
    const slug = opt.toLowerCase();
    setActiveTab(slug);
    const nextUrl =
      slug === "overview"
        ? `/user/${profile?.name}`
        : `/user/${profile?.name}/${slug}`;
    window.history.replaceState(null, "", nextUrl);
  };

  return (
    <div className="w-full max-w-[1000px] mx-auto flex flex-col gap-6">
      <div className="rounded-2xl border p-6 border-gray-200 dark:border-gray-800 text-gray-900 shadow-sm">
        <div className="flex gap-5">
          <div className="w-15 h-15 rounded-full bg-red-500"></div>
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold text-black dark:text-white">
              {profile?.name}
            </h1>
            <span className="text-xs font-medium">u/{profile?.name}</span>
          </div>
        </div>

        <div className="flex gap-2 text-sm mt-6 border-b border-gray-100 dark:border-[#27373d] pb-3 overflow-x-auto">
          {options.map((opt) => {
            const isActive = activeTab === opt.toLowerCase();
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleTabChange(opt)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap ${
                  isActive
                    ? "bg-orange-600 text-white"
                    : "text-gray-600 dark:hover:bg-gray-800"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full">
        <div className={activeTab === "overview" ? "block" : "hidden"}>
          <UserOverview />
        </div>
        <div className={activeTab === "posts" ? "block" : "hidden"}>
          <UserPosts />
        </div>
        <div className={activeTab === "comments" ? "block" : "hidden"}>
          <UserComment />
        </div>
        {!["overview", "posts", "comments"].includes(activeTab) && (
          <div className="p-6 rounded-2xl border text-center text-sm text-gray-500 bg-white border-gray-200 shadow-sm">
            Coming soon...
          </div>
        )}
      </div>
    </div>
  );
};

export default UserClient;
