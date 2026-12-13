"use client";

import React, { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import CommentsSection from "../comments/CommentsSection";
import PostComponent from "./PostComponent";
import { useCommunityStore } from "@/features/communityStore/communityStore";

const PostPageComponent = () => {
  const post = useCommunityStore((state) => state.post);
  const searchParams = useSearchParams();
  const commentId = searchParams.get("commentId");
  const replyId = searchParams.get("replyId");

  useEffect(() => {
    if (!commentId && !replyId) return;

    const timer = setTimeout(() => {
      const element =
        (commentId && document.getElementById(`comment-${commentId}`)) ||
        (replyId && document.getElementById(`reply-${replyId}`));

      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });

        element.classList.add("bg-orange-50", "border-orange-300");
        setTimeout(() => {
          element.classList.remove("bg-orange-50", "border-orange-300");
        }, 3000);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [commentId, replyId, post]);

  return (
    <div className="w-full max-w-[800px] mx-auto flex flex-col gap-6">
      <PostComponent />
      <section className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6 text-gray-900 shadow-sm">
        <CommentsSection comments={post?.comments} op={post?.user?.name} />
      </section>
    </div>
  );
};

export default PostPageComponent;
