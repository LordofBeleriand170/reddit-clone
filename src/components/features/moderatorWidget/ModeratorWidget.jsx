"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Shield, Mail, Crown, ChevronDown, ChevronUp } from "lucide-react";
import { useCommunityStore } from "@/features/communityStore/communityStore";

const ModeratorsWidget = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const communityInfo = useCommunityStore((state) => state.communityInfo);

  const founderId = communityInfo?.founderId;
  const communityName = communityInfo?.name;
  const moderators = communityInfo?.moderators;

  const visibleModerators = isExpanded ? moderators : moderators?.slice(0, 5);

  const hasMore = moderators?.length > 5;

  return (
    <div className="w-full border border-gray-200 dark:border-gray-800 rounded-md overflow-hidden shadow-sm text-xs font-sans">
      <div className="px-3 py-2.5 border-b border-[#edeff1] flex items-center justify-between">
        <h3 className="font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
          <Shield size={14} className="text-[#0079d3]" />
          Moderators
        </h3>
      </div>

      <div className="p-3 flex flex-col gap-2">
        {moderators?.length === 0 ? (
          <p className="text-gray-400 text-center py-2 italic text-[11px]">
            No moderators assigned.
          </p>
        ) : (
          visibleModerators?.map((mod) => {
            const isFounder = founderId && mod?.user?.id === founderId;

            return (
              <div
                key={mod.id || mod.userId}
                className="flex items-center justify-between hover:bg-gray-800 p-1.5 rounded transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="relative w-6 h-6 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                    {mod?.user?.image ? (
                      <Image
                        src={mod.user.image}
                        alt={mod.user.name || "Mod avatar"}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#0079d3] text-white flex items-center justify-center font-bold text-[10px] uppercase">
                        {mod?.user?.name?.[0] || "m"}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 truncate">
                    <Link
                      href={`/user/${mod?.user?.name}`}
                      className="font-bold text-gray-900 hover:underline truncate"
                    >
                      u/{mod?.user?.name}
                    </Link>

                    {isFounder && (
                      <span
                        title="Community Founder"
                        className=" text-amber-600 border border-amber-200 p-0.5 rounded text-[9px] flex items-center"
                      >
                        <Crown size={10} />
                      </span>
                    )}
                  </div>
                </div>

                <span className="text-[10px] text-gray-600 px-1.5 py-0.5 rounded font-semibold border border-gray-200 flex-shrink-0">
                  {mod.role || "MOD"}
                </span>
              </div>
            );
          })
        )}

        {hasMore && (
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full text-center py-1.5 text-[#0079d3] hover:underline font-bold text-[11px] flex items-center justify-center gap-1 mt-1"
          >
            {isExpanded ? (
              <>
                Show Less <ChevronUp size={12} />
              </>
            ) : (
              <>
                View All ({moderators.length}) <ChevronDown size={12} />
              </>
            )}
          </button>
        )}

        {moderators?.length > 0 && (
          <div className="pt-2 mt-1 border-t border-[#edeff1]">
            <Link
              href={`/message/compose?to=r/${communityName}`}
              className="w-full py-2 px-3 border border-[#0079d3] text-[#0079d3] hover:bg-gray-800 font-bold rounded-full flex items-center justify-center gap-2 transition-colors text-xs"
            >
              <Mail size={14} />
              <span>Message the Mods</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModeratorsWidget;
