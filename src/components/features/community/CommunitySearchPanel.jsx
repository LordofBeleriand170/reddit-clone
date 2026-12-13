"use client";

import { useCommunityStore } from "@/features/communityStore/communityStore";
import { useSearchStore } from "@/features/searchStore/searchStore";
import { useUserStore } from "@/features/userStore/userStore";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import JoinButton from "../joinButton/JoinButton";
import { useRouter } from "next/navigation";

const CommunitySearchPanel = () => {
  const communities = useSearchStore((state) => state.communities);
  const user = useUserStore((state) => state.user);
  const router = useRouter();
  const [joined, setJoined] = useState(false);

  return (
    <div className="relative flex flex-col gap-5">
      <div className="flex justify-between">
        {" "}
        <h3 className="font-bold">Communities</h3>
        <span>See more</span>
      </div>
      <div className="w-full">
        {communities?.map((community) => {
          const isJoined = Boolean(
            user?.communities?.some((c) => c.communityId === community?.id),
          );
          return (
            <div
              onClick={(e) => {
                e.preventDefault;
                router.push(`/r/${community?.name}`);
              }}
              key={community?.id}
              className="flex gap-5 cursor-pointer"
            >
              <div>
                <div className="w-10 h-10 relative cursor-pointer">
                  <Image
                    fill
                    src={community?.icon || "Community icon"}
                    alt={community?.iconName || "Community name"}
                    className="object-cover rounded-full"
                  />
                </div>
              </div>
              <div className="w-full flex justify-between items-baseline gap-1">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold">r/{community?.name}</span>
                  </div>
                  <p className="text-sm text-gray-200">
                    {community?.description}
                  </p>
                </div>
                <JoinButton joined={isJoined} setJoined={setJoined} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CommunitySearchPanel;
