"use client";

import { useUserStore } from "@/features/userStore/userStore";
import React, { useMemo } from "react";
import PostComponent from "../post/PostComponent";

const UserPosts = () => {
  const loggedInUser = useUserStore((state) => state.user);
  const viewedUser = useUserStore((state) => state.viewedUser);

  const posts = useMemo(() => {
    return [...(viewedUser?.posts || [])].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    );
  }, [viewedUser]);

  const isOwnProfile =
    loggedInUser?.name === viewedUser?.name ||
    loggedInUser?.username === viewedUser?.username;

  return (
    <div className="flex flex-col gap-5">
      {posts.length > 0 ? (
        posts.map((post) => <PostComponent key={post?.id} postThread={post} />)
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

export default UserPosts;
