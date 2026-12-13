"use client";

import { getTime } from "@/libs/getTime";
import React from "react";
import { Globe, Calendar } from "lucide-react";
import { useCommunityStore } from "@/features/communityStore/communityStore";
import Image from "next/image";
import CommunityInfoSkeleton from "../loading/CommunityInfoSkeleton";

const CommunityInfo = () => {
  const community = useCommunityStore((state) => state.communityInfo);
  const members = useCommunityStore((state) => state.members);

  if (!community) return <CommunityInfoSkeleton />;

  return (
    <div className="w-full ">
      <div
        className={`w-full flex flex-col gap-5 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 shadow-sm `}
      >
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-[#27373d] pb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            About Community
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold text-sm overflow-hidden shrink-0">
            {community?.icon ? (
              <Image
                src={community.icon}
                alt={community?.name}
                className="object-cover"
                fill
              />
            ) : (
              `r/`
            )}
          </div>
          <div>
            <h3 className="font-bold text-black dark:text-white">
              r/{community?.name}
            </h3>
            <span className="text-xs text-gray-500">
              {members?.length || 1} members
            </span>
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            {community?.description}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 py-2 border-y border-gray-100 dark:border-[#27373d]">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
            <Calendar size={16} />
            <span className="text-xs">
              Created {getTime(community?.createdAt)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
            <Globe size={16} />
            <span className="text-xs capitalize">{community?.type}</span>
          </div>
        </div>

        <div className="flex justify-between">
          <div className="flex flex-col">
            <span className="font-bold text-base">{members?.length || 1}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Members
            </span>
          </div>
        </div>

        {community?.flairs?.length > 0 && (
          <div className="flex gap-1.5 flex-wrap pt-1">
            {community?.flairs?.map((flair, idx) => (
              <div
                key={idx}
                className={`px-3 py-1 rounded-full text-xs font-semibold`}
              >
                {flair}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityInfo;
