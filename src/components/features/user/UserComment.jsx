"use client";

import React, { useMemo } from "react";
import CommentComponent from "../comments/CommentComponent";
import ReplyComponent from "../comments/ReplyComponent";
import { useUserStore } from "@/features/userStore/userStore";

const UserComment = () => {
  const loggedInUser = useUserStore((state) => state.user);
  const viewedUser = useUserStore((state) => state.viewedUser);

  const comment = useMemo(() => {
    const comments = viewedUser?.comments || [];
    const replies = viewedUser?.replies || [];

    return [...comments, ...replies]
      .filter((item) => item && item.createdAt)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [viewedUser]);

  const isOwnProfile =
    loggedInUser?.name === viewedUser?.name ||
    loggedInUser?.username === viewedUser?.username;

  return (
    <div className="flex flex-col gap-3">
      {comment.length > 0 ? (
        comment.map((com) =>
          !com?.replies ? (
            <ReplyComponent
              key={com.id || com._id}
              reply={com}
              op={com?.user?.name}
            />
          ) : (
            <CommentComponent
              key={com.id || com._id}
              comment={com}
              op={com?.user?.name}
              setOpenComment={() => {}}
            />
          ),
        )
      ) : (
        <div className="flex flex-col gap-2">
          <h2>
            {isOwnProfile
              ? "You don't have any comments yet"
              : `${viewedUser?.name || ""} hasn't commented yet`}
          </h2>
          {isOwnProfile && (
            <p>
              Once you comment on a post, it'll show up here. If you'd rather
              hide your comments, update your settings.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default UserComment;
