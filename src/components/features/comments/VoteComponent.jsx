"use client";

import React, { useEffect, useState } from "react";
import { ArrowBigUp, ArrowBigDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useUserStore } from "@/features/userStore/userStore";

const VoteComponent = ({ post, location }) => {
  const router = useRouter();
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";
  const user = useUserStore((state) => state.user);

  const isUpvoted = post?.upvotedBy?.some((vote) => vote?.id === user?.id);
  const isDownvoted = post?.downvotedBy?.some((vote) => vote?.id === user?.id);

  const initialVotes =
    (post?.upvotedBy?.length || 0) - (post?.downvotedBy?.length || 0);

  const [votes, setVotes] = useState(initialVotes);

  const [userVote, setUserVote] = useState(() => {
    if (isUpvoted) return "up";
    if (isDownvoted) return "down";
    return null;
  });

  useEffect(() => {
    const newVotes =
      (post?.upvotedBy?.length || 0) - (post?.downvotedBy?.length || 0);
    setVotes(newVotes);

    if (isUpvoted) setUserVote("up");
    else if (isDownvoted) setUserVote("down");
    else setUserVote(null);
  }, [post, isUpvoted, isDownvoted]);

  const vote = async (type) => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    let voteDiff = 0;
    let nextVote = null;

    if (type === "upvote") {
      if (userVote === "up") {
        voteDiff = -1;
        nextVote = null;
      } else if (userVote === "down") {
        voteDiff = 2;
        nextVote = "up";
      } else {
        voteDiff = 1;
        nextVote = "up";
      }
    } else if (type === "downvote") {
      if (userVote === "down") {
        voteDiff = 1;
        nextVote = null;
      } else if (userVote === "up") {
        voteDiff = -2;
        nextVote = "down";
      } else {
        voteDiff = -1;
        nextVote = "down";
      }
    }

    const previousVotes = votes;
    const previousUserVote = userVote;

    setVotes((prev) => prev + voteDiff);
    setUserVote(nextVote);

    let username = session?.user?.name;
    let apiEndpoint =
      location === "comment"
        ? "voteComment"
        : location === "reply"
          ? "voteReply"
          : "votePost";

    try {
      const res = await fetch(`/api/${apiEndpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ type, id: post.id, username, location }),
      });

      if (!res.ok) {
        setVotes(previousVotes);
        setUserVote(previousUserVote);
      }
    } catch (err) {
      console.log("Error voting:", err);
      setVotes(previousVotes);
      setUserVote(previousUserVote);
    }
  };

  const currentlyVotedTrue = userVote === "up";
  const currentlyVotedFalse = userVote === "down";

  return (
    <div
      id="voteComponent"
      className="flex items-center gap-2 px-1 py-0.5 text-sm rounded-2xl"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <button
        id="likeButtonUp"
        type="button"
        className="group rounded-full cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-900 p-1"
        onClick={() => vote("upvote")}
      >
        <ArrowBigUp
          fill={currentlyVotedTrue ? "red" : "white"}
          size={location === "comment" || location === "reply" ? 17 : 20}
          className={`${
            currentlyVotedTrue
              ? "stroke-red-500"
              : "stroke-gray-500 group-hover:stroke-gray-700"
          }`}
        />
      </button>
      <span
        className={`${location === "comment" || location === "reply" ? "text-xs" : "text-sm"} font-medium text-gray-700`}
      >
        {votes === 0 ? "Vote" : votes}
      </span>
      <button
        id="likeButtonDown"
        type="button"
        className="cursor-pointer rounded-full hover:bg-gray-200 dark:hover:bg-gray-900 p-1"
        onClick={() => vote("downvote")}
      >
        <ArrowBigDown
          fill={currentlyVotedFalse ? "blue" : "white"}
          size={location === "comment" || location === "reply" ? 17 : 20}
          className={`${
            currentlyVotedFalse
              ? "stroke-blue-800"
              : "stroke-gray-500 group-hover:stroke-gray-700"
          }`}
        />
      </button>
    </div>
  );
};

export default VoteComponent;
