"use client";

import { getTimeAge } from "@/libs/getTimeAge";
import { Images } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { useState } from "react";

const PostSummary = ({ post }) => {
  console.log("POST: ", post);

  const [currentIndex, setCurrentIndex] = useState(0);
  const communityParams = useSearchParams();

  const communityIcon = post?.community?.icon?.trim()
    ? post.community.icon
    : null;

  return (
    <div
      id={communityParams.get("q") !== null ? "buttonHover" : "hover"}
      className={` flex gap-10 ${
        communityParams.get("q") !== null ? "py-4" : "py-2"
      }  rounded-2xl overflow-hidden  hover:bg-gray-100 cursor-pointer`}
    >
      <div className="flex flex-col gap-2 w-full">
        <div className="flex flex-col gap-2 relative">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 relative rounded-full">
              {communityIcon && (
                <Image
                  src={communityIcon}
                  alt={post?.community?.iconName || "Community icon"}
                  fill
                  className="object-cover rounded-full"
                />
              )}
            </div>
            <Link
              href={`/r/${post?.community?.name}`}
              className="text-xs text-gray-600 hover:underline cursor-pointer"
            >
              r/{post?.community?.name}
            </Link>
            <span className="text-xs text-gray-500 text-nowrap">
              {getTimeAge(post?.createdAt)}
            </span>
          </div>

          <Link
            href={`/r/${post?.community?.name}/comments/${post?.id}/${post?.title}`}
            className={`wrap-break-word ${
              post?.images?.length > 0 ? "w-[80%] max-w-[80%]" : "w-[90%]"
            } 
    overflow-hidden
    text-sm
    cursor-pointer
    text-gray-600
    font-semibold
    hover:underline
    line-clamp-2`}
          >
            {post?.title}
          </Link>
          <div className="flex gap-2">
            <span className="text-xs text-gray-500">
              {post?.upvotedBy?.length - post?.downvotedBy?.length || 0} vote
            </span>
            <span className="text-xs text-gray-500">
              {post?.comments?.length} comments
            </span>
          </div>
        </div>
      </div>
      <div>
        {post?.images?.length > 0 && (
          <div className="w-20 h-20 relative">
            <img
              src={post?.images[currentIndex]?.image}
              alt={post?.images[currentIndex]?.imageName}
              className="w-full h-full relative rounded-lg object-cover object-top"
            />
            <div className=" px-1 flex gap-1 items-center absolute bg-black bottom-1 left-1 rounded-lg">
              <Images size={10} fill="white" />
              <span id="imageCount" className="text-xs">
                {post?.images?.length}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostSummary;
