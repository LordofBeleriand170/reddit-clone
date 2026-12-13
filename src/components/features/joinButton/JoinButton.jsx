"use client";

import { useCommunityStore } from "@/features/communityStore/communityStore";
import { useUserStore } from "@/features/userStore/userStore";
import { useSession } from "next-auth/react";
import React from "react";

const JoinButton = ({ joined, setJoined }) => {
  const { data: session, status } = useSession();

  const communityInfo = useCommunityStore((state) => state.communityInfo);
  const user = useUserStore((state) => state.user);
  const joinCommunity = useCommunityStore((state) => state.joinCommunity);

  const handleJoin = async () => {
    let username = session?.user?.name;

    const nextJoinedState =
      joined && communityInfo?.founderId !== user?.id ? false : true;

    setJoined(nextJoinedState);

    const success = await joinCommunity({
      username,
      joined,
      communityId: communityInfo?.id,
    });

    if (!success) {
      setJoined(joined);
    }
  };

  return (
    <button
      onClick={handleJoin}
      className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
        joined
          ? "bg-gray-200 hover:bg-gray-300 text-gray-800"
          : "bg-orange-600 hover:bg-orange-700 text-white"
      }`}
    >
      {joined ? "Joined" : "Join"}
    </button>
  );
};

export default JoinButton;
