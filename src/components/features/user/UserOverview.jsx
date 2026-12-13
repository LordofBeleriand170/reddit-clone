"use client";

import { useUserStore } from "@/features/userStore/userStore";
import React, { useMemo } from "react";
import ReplyComponent from "../comments/ReplyComponent";
import CommentComponent from "../comments/CommentComponent";
import PostComponent from "../post/PostComponent";

const UserOverview = () => {
  const loggedInUser = useUserStore((state) => state.user);
  const viewedUser = useUserStore((state) => state.viewedUser);

  const overview = useMemo(() => {
    const comments = viewedUser?.comments || [];
    const replies = viewedUser?.replies || [];
    const posts = viewedUser?.posts || [];

    console.log("POSTS: ", posts);

    return [...posts, ...comments, ...replies]
      .filter((item) => item && item.createdAt)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [viewedUser]);

  const isOwnProfile =
    loggedInUser?.name === viewedUser?.name ||
    loggedInUser?.username === viewedUser?.username;

  return (
    <div className="flex flex-col gap-5">
      {overview.length > 0 ? (
        overview.map((ov) =>
          !ov?.type && !ov?.replies ? (
            <ReplyComponent key={ov?.id} reply={ov} op={ov?.user?.name} />
          ) : !ov?.type ? (
            <CommentComponent
              key={ov?.id}
              comment={ov}
              op={ov?.user?.name}
              setOpenComment={() => {}}
            />
          ) : (
            <PostComponent key={ov?.id} postThread={ov} />
          ),
        )
      ) : (
        <div className="flex flex-col gap-2">
          <h2>
            {isOwnProfile
              ? "You don't have any posts yet"
              : `${viewedUser?.name || ""} hasn't posted yet`}
          </h2>
          {isOwnProfile && (
            <p>
              Once you post to a community, it'll show up here. If you'd rather
              hide your posts, update your settings.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default UserOverview;
