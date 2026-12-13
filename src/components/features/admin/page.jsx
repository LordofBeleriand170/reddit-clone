"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  ShieldAlert,
  Archive,
  ArchiveRestore,
  UserMinus,
  Plus,
  Eye,
  Check,
  X,
  Shield,
  Lock,
  Globe,
} from "lucide-react";
import { useAdminStore } from "@/features/adminStore/adminStore";

export default function CommunityManagement() {
  const [newModUsername, setNewModUsername] = useState("");

  const {
    communities,
    selectedCommunity,
    communitiesLoading: loading,
    communitiesSearch: searchQuery,
    setCommunitiesSearch: setSearchQuery,
    setSelectedCommunity,
    fetchCommunities,
    toggleArchiveCommunity,
    removeModerator,
  } = useAdminStore();

  useEffect(() => {
    fetchCommunities();
  }, [fetchCommunities]);

  const handleToggleArchive = async (communityId, currentStatus) => {
    await toggleArchiveCommunity(communityId, currentStatus);
  };

  const handleRemoveModerator = async (communityId, userId) => {
    await removeModerator(communityId, userId);
  };

  const filteredCommunities = communities.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="flex flex-col md:flex-row h-[700px] border border-[#ccc] rounded-md bg-white overflow-hidden text-xs">
      <div className="w-full md:w-80 border-r border-[#edeff1] flex flex-col bg-gray-50">
        <div className="p-3 border-b border-[#edeff1] bg-white">
          <div className="relative">
            <Search
              className="absolute left-2.5 top-2.5 text-gray-400"
              size={14}
            />
            <input
              type="text"
              placeholder="Search r/community..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-[#f6f7f8] border border-[#edeff1] rounded-full text-xs outline-none focus:border-[#0079d3]"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[#edeff1]">
          {loading ? (
            <div className="p-4 text-center text-gray-400">
              Loading subreddits...
            </div>
          ) : (
            filteredCommunities.map((c) => (
              <div
                key={c.id}
                onClick={() => setSelectedCommunity(c)}
                className={`p-3 cursor-pointer flex items-center justify-between hover:bg-gray-100 transition-colors ${
                  selectedCommunity?.id === c.id
                    ? "bg-white border-l-4 border-[#0079d3] font-semibold"
                    : ""
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-[#0079d3] text-white flex items-center justify-center font-bold text-xs uppercase">
                    {c.name[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-900 font-bold">
                        r/{c.name}
                      </span>
                      {c.type === "private" && (
                        <Lock size={12} className="text-gray-400" />
                      )}
                    </div>
                    <span className="text-[10px] text-gray-400">
                      {c._count?.members || 0} members
                    </span>
                  </div>
                </div>
                {c.isArchived && (
                  <span className="bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase">
                    Archived
                  </span>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {selectedCommunity ? (
        <div className="flex-1 flex flex-col overflow-y-auto bg-white p-6">
          <div className="flex justify-between items-start border-b border-[#edeff1] pb-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#ff4500] text-white flex items-center justify-center font-bold text-lg uppercase shadow-sm">
                {selectedCommunity.name[0]}
              </div>
              <div>
                <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                  r/{selectedCommunity.name}
                  {selectedCommunity.mature && (
                    <span className="bg-red-100 text-red-600 px-1.5 py-0.5 rounded text-[10px] font-bold">
                      18+
                    </span>
                  )}
                </h2>
                <p className="text-gray-500 text-xs">
                  Created{" "}
                  {new Date(selectedCommunity.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                handleToggleArchive(
                  selectedCommunity.id,
                  selectedCommunity.isArchived,
                )
              }
              className={`px-3 py-1.5 rounded-full font-bold flex items-center gap-1.5 border transition-colors ${
                selectedCommunity.isArchived
                  ? "border-emerald-600 text-emerald-600 hover:bg-emerald-50"
                  : "border-red-500 text-red-500 hover:bg-red-50"
              }`}
            >
              {selectedCommunity.isArchived ? (
                <>
                  <ArchiveRestore size={14} /> Restore Subreddit
                </>
              ) : (
                <>
                  <Archive size={14} /> Archive Community
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-[#f6f7f8] border border-[#edeff1] p-3 rounded-md">
              <span className="text-gray-400 text-[10px] uppercase font-bold block mb-1">
                Type
              </span>
              <div className="flex items-center gap-1 text-gray-800 font-semibold capitalize">
                <Globe size={14} className="text-gray-500" />
                {selectedCommunity.type}
              </div>
            </div>

            <div className="bg-[#f6f7f8] border border-[#edeff1] p-3 rounded-md">
              <span className="text-gray-400 text-[10px] uppercase font-bold block mb-1">
                Total Members
              </span>
              <span className="text-gray-800 font-semibold">
                {selectedCommunity._count?.members || 0}
              </span>
            </div>

            <div className="bg-[#f6f7f8] border border-[#edeff1] p-3 rounded-md">
              <span className="text-gray-400 text-[10px] uppercase font-bold block mb-1">
                Total Posts
              </span>
              <span className="text-gray-800 font-semibold">
                {selectedCommunity._count?.posts || 0}
              </span>
            </div>
          </div>

          <div className="mb-6">
            <label className="text-gray-500 font-bold uppercase text-[10px] block mb-2">
              Description
            </label>
            <div className="bg-[#f6f7f8] border border-[#edeff1] p-3 rounded-md text-gray-800 leading-relaxed">
              {selectedCommunity.description ||
                "No description set for this subreddit."}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-gray-500 font-bold uppercase text-[10px]">
                Moderator Team ({selectedCommunity.moderators?.length || 0})
              </label>
            </div>

            <div className="border border-[#edeff1] rounded-md divide-y divide-[#edeff1]">
              {selectedCommunity.moderators?.length === 0 ? (
                <div className="p-4 text-center text-gray-400">
                  No active moderators assigned.
                </div>
              ) : (
                selectedCommunity.moderators?.map((mod) => (
                  <div
                    key={mod.id}
                    className="p-3 flex items-center justify-between hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-2">
                      <Shield size={14} className="text-[#0079d3]" />
                      <span className="font-semibold text-gray-900">
                        u/{mod.user?.name}
                      </span>
                      <span className="bg-gray-100 text-gray-600 px-1.5 py-0.2 rounded text-[10px]">
                        {mod.role}
                      </span>
                    </div>

                    <button
                      onClick={() =>
                        handleRemoveModerator(selectedCommunity.id, mod.userId)
                      }
                      className="text-red-500 hover:text-red-700 font-semibold flex items-center gap-1 hover:underline text-[11px]"
                    >
                      <UserMinus size={12} /> Remove
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-gray-400">
          Select a subreddit to view administration controls.
        </div>
      )}
    </div>
  );
}
