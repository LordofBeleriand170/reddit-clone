"use client";

import React, { useState } from "react";
import PostSummary from "../post/PostSummary";
import { useSession } from "next-auth/react";
import { useUserStore } from "@/features/userStore/userStore";

const PostHistory = () => {
  const [clear, setClear] = useState(false);
  const { data: session } = useSession();
  const clearHistory = useUserStore((state) => state.clearHistory);
  const history = useUserStore((state) => state.history);

  console.log("HISTORY: ", history);

  const handleClear = async () => {
    setClear(true);
    try {
      await clearHistory(session);
    } catch (err) {
      console.error(err);
    }
  };

  if (clear || !history || history.length === 0) return null;

  return (
    <div className="w-full bg-white dark:bg-[#1A1A1B] border border-[#272729] rounded-2xl p-4 text-[#1A1A1B] dark:text-[#D7DADC] shadow-xl">
      <div className="flex items-center justify-between pb-3 mb-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#818384]">
          Recent Posts
        </h2>
        <button
          onClick={handleClear}
          className="text-xs font-semibold text-[#0045AC] dark:text-[#4FBCFF] hover:underline cursor-pointer"
        >
          Clear
        </button>
      </div>

      <div className="flex flex-col divide-y divide-[#272729]">
        {history.slice(0, 5).map((post, i) => (
          <div key={post?.id || i} className="py-3 first:pt-1 last:pb-0">
            <PostSummary post={post?.post} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostHistory;
