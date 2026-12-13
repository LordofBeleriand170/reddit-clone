"use client";

import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import CommunityInfo from "@/components/features/community/CommunityInfo";
import DefaultIcon from "@/components/features/DefaultIcon";
import PostComponent from "@/components/features/post/PostComponent";
import { useParams, useRouter } from "next/navigation";
import { ChevronDown, Plus, Check } from "lucide-react";
import { useCommunityStore } from "@/features/communityStore/communityStore";
import { useUserStore } from "@/features/userStore/userStore";
import { useOutsideClick } from "@/app/hooks/useOutsideClick";
import JoinButton from "../joinButton/JoinButton";
import ModeratorsWidget from "../moderatorWidget/ModeratorWidget";
import Image from "next/image";

const CommunityThread = () => {
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";

  const [option, setOption] = useState("Best");
  const [openOption, setOpenOption] = useState(false);
  const [joined, setJoined] = useState(false);

  const communityInfo = useCommunityStore((state) => state.communityInfo);
  const user = useUserStore((state) => state.user);
  const posts = useCommunityStore((state) => state.posts);

  console.log("pPOST: ", communityInfo);

  const router = useRouter();
  const postRef = useRef(null);
  const searchParams = useParams();

  useOutsideClick(postRef, () => {
    setOpenOption(false);
  });

  useEffect(() => {
    const isMember = communityInfo?.members?.some((member) => {
      return member?.userId?.toString() === user?.user?.id?.toString();
    });
    setJoined(isMember);
  }, [communityInfo, user]);

  const goTo = (opt) => {
    setOpenOption(false);
    router.push(`/r/${communityInfo?.name}/${opt}`);
  };

  const currentSortOption =
    searchParams?.option?.charAt(0)?.toUpperCase() +
      searchParams?.option?.substring(1) || "Best";

  return (
    <div className="w-full flex flex-col gap-6">
      <div className="rounded-2xl border overflow-hidden border-gray-200 dark:border-gray-800  shadow-sm">
        <div
          className="w-full h-36 md:h-48 bg-gray-300 relative bg-cover bg-center"
          style={{
            backgroundImage: communityInfo?.banner
              ? `url(${communityInfo?.banner})`
              : "none",
          }}
        >
          {!communityInfo?.banner && (
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-600 opacity-90" />
          )}
        </div>

        <div className="px-6 pb-4 pt-2 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 mb-4">
            <div className="flex items-end gap-4">
              <div className="rounded-full border-4 border-white dark:border-[#1a282d] bg-white dark:bg-[#0b1416] overflow-hidden shadow-md shrink-0 flex items-center justify-center">
                <div className="w-20 h-20 relative">
                  {communityInfo?.icon ? (
                    <Image
                      src={communityInfo?.icon}
                      alt={communityInfo?.iconName || communityInfo?.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <DefaultIcon size="text-3xl" />
                  )}
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  {communityInfo?.title || `r/${communityInfo?.name}`}
                </h1>
                <p className="text-xs text-gray-500 dark:text-white font-medium">
                  r/{communityInfo?.name}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={
                  isAuthenticated
                    ? `/r/${communityInfo?.name}/submit`
                    : "/login"
                }
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border border-gray-400 hover:border-gray-600 dark:border-gray-800 dark:hover:border-gray-600 text-gray-800"
              >
                <Plus size={16} />
                Create Post
              </Link>

              {communityInfo?.founderId !== user?.id && (
                <JoinButton joined={joined} setJoined={setJoined} />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 py-3 rounded-xl border  border-gray-200 dark:border-gray-800 shadow-sm">
        <div ref={postRef} className="relative">
          <button
            onClick={() => setOpenOption(!openOption)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer  dark:hover:bg-gray-900 text-gray-800"
          >
            <span>Sort: {currentSortOption}</span>
            <ChevronDown size={14} />
          </button>

          {openOption && (
            <div className="absolute left-0 top-10 w-40 rounded-xl shadow-xl border py-1 z-50 bg-white dark:bg-black border-gray-200 dark:border-gray-800 text-gray-800 ">
              <div className="px-3 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-[#27373d]">
                Sort by
              </div>
              {["Best", "Hot", "New", "Top", "Rising"].map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    setOption(opt);
                    goTo(opt.toLowerCase());
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-left transition-colors hover:bg-gray-100"
                >
                  <span>{opt}</span>
                  {currentSortOption === opt && (
                    <Check size={14} className="text-orange-600" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="fixed w-full h-1"></div>

      <div className="flex justify-between gap-6">
        <div className="lg:col-span-2 w-full flex flex-col gap-4">
          {posts
            ?.sort((a, b) => {
              if (searchParams?.option === "new") {
                return new Date(b.createdAt) - new Date(a.createdAt);
              }
              if (searchParams?.option === "top") {
                const scoreA =
                  (a.upvotedBy?.length || 0) - (a.downvotedBy?.length || 0);
                const scoreB =
                  (b.upvotedBy?.length || 0) - (b.downvotedBy?.length || 0);
                return scoreB - scoreA;
              }
              return 0;
            })
            ?.map((post) => (
              <PostComponent key={post?.id} postThread={post} />
            ))}
        </div>

        <div className="w-[50%] hidden lg:flex flex flex-col gap-10 lg:col-span-1">
          <div className="sticky top-20">
            <CommunityInfo />
          </div>
          <ModeratorsWidget />
        </div>
      </div>
    </div>
  );
};

export default CommunityThread;
