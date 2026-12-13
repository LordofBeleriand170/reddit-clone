"use client";

import { useEffect } from "react";
import { useCommunityStore } from "@/features/communityStore/communityStore";

export default function PostClientProvider({ initialPost, children }) {
  const setPost = useCommunityStore((state) => state.setPost);

  useEffect(() => {
    setPost(initialPost);
  }, [initialPost, setPost]);

  return <>{children}</>;
}
