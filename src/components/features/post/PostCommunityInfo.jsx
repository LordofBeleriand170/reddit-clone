"use client";

import Image from "next/image";
import { useParams, usePathname, useRouter } from "next/navigation";
import React, { useRef, useState, useEffect } from "react";
import CommunityPreview from "../community/CommunityPreview";
import { getTimeAge } from "@/libs/getTimeAge";
import { useCommunityStore } from "@/features/communityStore/communityStore";

const PostCommunityInfo = ({ postThread }) => {
  const hoverTimeout = useRef(null);
  const router = useRouter();
  const params = useParams();
  const pathname = usePathname();

  const storeCommunity = useCommunityStore((state) => state.communityInfo);
  const storePost = useCommunityStore((state) => state.post);

  const community = storeCommunity || postThread?.community;
  const post = postThread || storePost;

  const isUserPage = Boolean(params?.user) || pathname?.includes("/search");
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    return () => {
      if (hoverTimeout.current) {
        clearTimeout(hoverTimeout.current);
      }
    };
  }, []);

  const handleCommunityClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (community?.name) {
      router.push(`/r/${community.name}`);
    }
  };

  const handleUserClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (post?.user?.name) {
      router.push(`/user/${post.user.name}`);
    }
  };

  return (
    <div className="flex items-center gap-2.5 text-xs">
      {community?.icon && isUserPage ? (
        <div
          onClick={handleCommunityClick}
          className="relative w-8 h-8 rounded-full bg-gray-200 dark:bg-[#0b1416] overflow-hidden flex items-center justify-center shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
        >
          <Image
            src={community.icon}
            alt={community.iconName || community.name || "Community icon"}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div
          onClick={handleUserClick}
          className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center font-bold text-gray-500 shrink-0 cursor-pointer"
        >
          {post?.user?.name?.[0]?.toUpperCase() || "u/"}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 relative text-gray-500 dark:text-gray-400">
        {community && isUserPage ? (
          <>
            <div className="relative">
              <span
                onClick={handleCommunityClick}
                className="font-bold text-gray-900 dark:text-gray-100 hover:underline cursor-pointer"
                onMouseEnter={() => {
                  if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
                  hoverTimeout.current = setTimeout(() => {
                    setPreview(true);
                  }, 300);
                }}
                onMouseLeave={() => {
                  if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
                  hoverTimeout.current = setTimeout(() => {
                    setPreview(false);
                  }, 200);
                }}
              >
                r/{community.name}
              </span>
              <CommunityPreview
                post={post}
                preview={preview}
                setPreview={setPreview}
                hoverTimeout={hoverTimeout}
              />
            </div>

            {post?.user?.name && !params?.user && (
              <>
                <span className="text-gray-400">·</span>
                <span
                  onClick={handleUserClick}
                  className="hover:underline cursor-pointer"
                >
                  u/{post.user.name}
                </span>
              </>
            )}
          </>
        ) : (
          <span
            onClick={handleUserClick}
            className="font-bold text-gray-900 dark:text-gray-100 hover:underline cursor-pointer"
          >
            u/{post?.user?.name}
          </span>
        )}

        <span className="text-gray-400">·</span>
        <span className="text-gray-400">
          {getTimeAge(post?.updatedAt || post?.createdAt)}
        </span>
      </div>
    </div>
  );
};

export default PostCommunityInfo;
