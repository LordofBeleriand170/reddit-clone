"use client";

import { useCommunityStore } from "@/features/communityStore/communityStore";
import { useSession } from "next-auth/react";
import React from "react";

const SimilarCommunity = () => {
  const { data: session, status } = useSession();

  const post = useCommunityStore((state) => state.post);
  const getSimilar = useCommunityStore((state) => state.getSimilar);
  const similar = useCommunityStore((state) => state.similar);

  return (
    <div className="w-full flex flex-4 pr-10 py-20 ">
      <div className="w-full flex flex-col">
        {similar &&
          similar?.map((sim, i) => (
            <div
              className="flex flex-col hover:bg-gray-200 cursor-pointer px-2 rounded-md py-2 w-full border-b border-gray-300"
              key={i}
            >
              <div>
                <span className="text-xs font-bold">
                  r/{post?.community?.community}
                </span>
              </div>
              <div className="flex flex-col gap-4">
                {" "}
                <p>{sim?.title}</p>
                <div className="flex gap-2 items-center">
                  <div className="flex items-end gap-1">
                    <span className="text-sm">
                      {sim?.upvotes?.length - sim?.downvotes?.length}
                    </span>
                    <span className="text-xs pb-0.5">upvotes</span>
                  </div>
                  <div className="flex items-end gap-1">
                    <span className="text-sm">{sim?.comments?.length}</span>
                    <span className="text-xs pb-0.5">comments</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default SimilarCommunity;
