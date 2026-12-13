"use client";

import { useCommunityStore } from "@/features/communityStore/communityStore";
import { useUserStore } from "@/features/userStore/userStore";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";
import PostImages from "./PostImages";
import VoteComponent from "../comments/VoteComponent";
import { MessageCircle } from "lucide-react";
import CommentForm from "../comments/CommentForm";
import PostCommunityInfo from "./PostCommunityInfo";

const PostComponent = ({ postThread }) => {
  const router = useRouter();
  const params = useParams();
  let id = params.id;

  const [openComment, setOpenComment] = useState("");

  const communityInfo = useCommunityStore((state) => state.communityInfo);
  const user = useUserStore((state) => state.user);
  const getPost = useCommunityStore((state) => state.getPost);

  let post;

  if (postThread) {
    post = postThread;
  } else {
    post = useCommunityStore((state) => state.post);
  }

  console.log("POST: ", post);

  return (
    <section>
      <div
        onClick={(e) => {
          e.stopPropagation();

          if (params?.title !== undefined) {
            e.preventDefault();
            return;
          }

          router.push(
            `/r/${communityInfo?.name || postThread?.community?.name}/comments/${post?.id}/${post?.title}`,
          );
        }}
        className={`flex flex-col gap-3 rounded-2xl border border-gray-200 dark:border-gray-800 ${
          params?.title ? "p-6" : "p-4 cursor-pointer"
        } `}
      >
        <div className="flex flex-col">
          <PostCommunityInfo postThread={post} />
        </div>

        <div className="flex flex-col gap-3">
          <h2
            className={`font-bold tracking-tight ${
              params?.title ? "text-xl md:text-2xl" : "text-lg"
            }`}
          >
            {post?.title}
          </h2>

          {post?.images?.length > 0 && (
            <div className="rounded-xl overflow-hidden">
              <PostImages post={post} />
            </div>
          )}

          {(((post?.text || !params?.title) && post?.images?.length === 0) ||
            (params?.title && post?.images?.length > 0)) && (
            <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap break-words leading-relaxed">
              {post?.text}
            </p>
          )}

          <div className="flex items-center gap-3 pt-2">
            <div onClick={(e) => e.stopPropagation()}>
              <VoteComponent post={post} location={"post"} />
            </div>
            <div
              onClick={(e) => {
                e.stopPropagation();
                user ? setOpenComment(!openComment) : router.push("/login");
              }}
              className={`flex items-center dark:bg-[#2b2b2b] gap-2 px-3 py-1 rounded-full text-sm font-semibold transition-colors  cursor-pointer `}
            >
              <div className="p-1">
                <MessageCircle size={16} color="white" />
              </div>
              <span>
                {post?.comments?.length || post?._count?.comments || 0}
              </span>
            </div>
          </div>

          {params?.title && openComment ? (
            <div onClick={(e) => e.stopPropagation()} className="mt-4">
              <CommentForm
                openComment={openComment}
                setOpenComment={setOpenComment}
                post={post}
              />
            </div>
          ) : params?.title && !openComment ? (
            <div
              className={`cursor-pointer px-4 py-2.5 text-xs font-medium text-gray-500 border border-gray-200 dark:border-gray-800 rounded-full w-full mt-2`}
              onClick={(e) => {
                e.stopPropagation();
                setOpenComment(true);
              }}
            >
              Share your thoughts
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default PostComponent;
