"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import CommunityItem from "./community/CommunityItem";
import { Home, Plus, History, Users, Compass } from "lucide-react";
import { useUserStore } from "@/features/userStore/userStore";
import { useCommunityStore } from "@/features/communityStore/communityStore";
import CommunityCreateModal from "./modals/CommunityCreateModal";

const Sidebar = ({ sidebar }) => {
  const [modal, setModal] = useState(false);
  const [showContent, setShowContent] = useState(sidebar);
  const { data: session } = useSession();

  const communities = useUserStore((state) => state.communities);
  const recentlyVisited = useCommunityStore((state) => state.recentlyVisited);
  const recently = useUserStore((state) => state.recentlyVisited);

  useEffect(() => {
    if (sidebar) {
      const timeout = setTimeout(() => setShowContent(true), 200);
      return () => clearTimeout(timeout);
    } else {
      setShowContent(false);
    }
  }, [sidebar]);

  return (
    <>
      <aside
        className={`h-[calc(100vh-3.5rem)] fixed overflow-y-auto transition-all duration-300 ease-in-out border-r ${
          sidebar ? "w-64" : "w-0 overflow-hidden"
        } border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100`}
      >
        {sidebar && showContent && (
          <div className="flex flex-col p-3 gap-6 text-sm">
            <div className="flex flex-col gap-1 pt-14">
              <Link
                href="/"
                className="flex items-center gap-3 px-3 py-2 rounded-xl transition-colors font-medium hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-200"
              >
                <Home size={20} className="text-orange-600" />
                <span>Home</span>
              </Link>

              <button
                type="button"
                onClick={() => setModal(true)}
                className="flex items-center cursor-pointer gap-3 px-3 py-2 rounded-xl text-left transition-colors font-medium hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-200"
              >
                <Plus size={20} className="text-gray-400" />
                <span>Create Community</span>
              </button>
            </div>

            <div className="border-t border-gray-100 dark:border-gray-800" />

            {session && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  {recentlyVisited?.length > 0 ? (
                    <>
                      <div className="flex items-center gap-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        <History size={14} />
                        <span>Recent</span>
                      </div>
                      {recentlyVisited.slice(0, 5).map((community, i) => (
                        <CommunityItem
                          key={community?.community?.id || i}
                          community={community?.community}
                        />
                      ))}
                    </>
                  ) : (
                    <>
                      {recently?.slice(0, 5).map((community, i) => (
                        <CommunityItem
                          key={community?.community?.id || i}
                          community={community?.community}
                        />
                      ))}
                    </>
                  )}
                </div>

                {communities?.length > 0 && (
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      <Users size={14} />
                      <span>Communities</span>
                    </div>
                    {communities?.slice(0, 5)?.map((community, i) => (
                      <CommunityItem key={i} community={community?.community} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {!session && (
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  <Compass size={14} />
                  <span>Topics</span>
                </div>
                <Link
                  href="/r/all"
                  className="flex items-center gap-3 px-3 py-2 rounded-xl transition-colors font-medium hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-200"
                >
                  <span>r/all</span>
                </Link>
                <Link
                  href="/r/popular"
                  className="flex items-center gap-3 px-3 py-2 rounded-xl transition-colors font-medium hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-200"
                >
                  <span>r/popular</span>
                </Link>
              </div>
            )}
          </div>
        )}
      </aside>

      {modal && <CommunityCreateModal setModal={setModal} />}
    </>
  );
};

export default Sidebar;
