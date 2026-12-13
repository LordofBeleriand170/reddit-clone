"use client";

import { useCommunityStore } from "@/features/communityStore/communityStore";
import { useUserStore } from "@/features/userStore/userStore";
import React, { useEffect, useState } from "react";


const CommunityPreview = ({ post, preview, setPreview, hoverTimeout }) => {
  const [joined, setJoined] = useState(false);

  const community = useCommunityStore((state) => state.communityInfo);
  const joinCommunity = useCommunityStore((state) => state.joinCommunity);
  const members = useCommunityStore((state) => state.members);
  const user = useUserStore((state) => state.user);


  useEffect(() => {
    const isMember = members?.some((member) => {
      return member?.userId?.toString() === user?.id?.toString();
    });
    setJoined(isMember);
  }, [community]);


  const handleJoin = async () => {
    const username = user?.name;

    const newJoinedState = !joined;
    setJoined(newJoinedState);

    try {
      await joinCommunity({
        username,
        joined: newJoinedState,
        communityId: community?.id,
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      id="page"
      className={`absolute w-80 z-50 bg-white shadow-[0_6px_12px_-2px_rgba(0,0,0,0.25)]
                  rounded-lg flex flex-col gap-2
                  transition-all duration-300 ease-in-out
                  ${
                    preview
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-2 pointer-events-none"
                  }`}
      onMouseEnter={() => {
        clearTimeout(hoverTimeout.current);
      }}
      onMouseLeave={() => {
        hoverTimeout.current = setTimeout(() => {
          setPreview(false);
        }, 200);
      }}
    >
      <div>
        <div
          style={{
            backgroundImage: community?.banner
              ? `url(${community?.banner})`
              : "",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          className="w-full h-20 rounded-t-lg"
        ></div>
        <div className="flex items-center px-4 pt-2 justify-between">
          <div className="flex gap-2 items-center">
            <img
              src={community?.icon}
              alt={community?.iconName}
              className="rounded-full w-12 h-12"
            />
            <h2 className="font-bold hover:underline cursor-pointer">
              r/{community?.name}
            </h2>
          </div>
          {community?.founderId !== post?.user?.id && (
            <button
              onClick={() => handleJoin()}
              className="text-xs px-3 py-1 rounded-full bg-gray-300 dark:bg-gray-900 cursor-pointer font-bold"
            >
              {joined ? "Joined" : "Join"}
            </button>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-2 px-4 py-2">
        {" "}
        <p className="text-sm pb-1">{community?.description}</p>
        <div className="border-t border-t-gray-300">
          <div className="flex flex-col pt-1">
            <span className="font-bold ">
              {members?.length || community?.members?.length}
            </span>
            <span className="text-xs">members</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityPreview;
