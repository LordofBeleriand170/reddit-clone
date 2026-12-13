"use client";

import React from "react";
import { useRouter } from "next/navigation";
import DefaultIcon from "../DefaultIcon";

const CommunityItem = ({ community, location, onSelect }) => {
  const router = useRouter();
  const sizeClass = location === "search" ? "w-5 h-5 text-xs" : "w-8 h-8";
  const communitySlug = community?.name || community?.community;

  const handleNavigate = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!communitySlug) return;

    onSelect?.();
    router.push(`/r/${communitySlug}`);
  };

  return (
    <a
      href={`/r/${communitySlug || ""}`}
      onMouseDown={handleNavigate}
      onClick={(e) => e.preventDefault()}
      className="flex gap-2 items-center w-full cursor-pointer py-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800"
    >
      {community?.icon !== null && community?.iconName !== null ? (
        <img
          src={community?.icon}
          alt={community?.iconName || communitySlug}
          className={`${sizeClass} rounded-full object-cover`}
        />
      ) : (
        <div
          className={`flex justify-center items-center rounded-full bg-gray-300 dark:bg-gray-700 ${sizeClass}`}
        >
          <DefaultIcon size={location === "search" ? "text-sm" : "text-lg"} />
        </div>
      )}
      <div className="flex flex-col">
        <span className="text-sm font-medium">r/{communitySlug}</span>
        {location === "search" && (
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {community?.members?.length || 0} members
          </span>
        )}
      </div>
    </a>
  );
};

export default CommunityItem;
