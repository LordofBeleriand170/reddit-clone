"use client";

import { create } from "zustand";

export const useCommunityStore = create((set, get) => ({
  posts: null,
  post: null,
  error: null,
  loading: null,
  communityInfo: null,
  similar: [],
  members: null,
  recentlyVisited: [],

  setPost: (post) => set({ post, communityInfo: post?.community || null }),

  getCommunity: async (community, user) => {
    set({ loading: true, error: null });

    try {
      const res = await fetch("/api/getCommunity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          community: community,
          user: user?.name,
        }),
      });
      const data = await res.json();
      console.log("DATAd: ", data);

      if (data.error) {
        set({
          error:
            typeof data.error === "string" ? data.error : data.error.message,
          loading: false,
        });
        return;
      }

      set({
        error: null,
        loading: false,
        posts: Array.isArray(data?.posts) ? data.posts : [],
        communityInfo: data?.community || null,
        members: data?.community?.members || [],
        recentlyVisited: data?.recentlyVisited || [],
      });
    } catch (err) {
      set({
        error: err?.message || "Error while getting community",
        loading: false,
      });
      console.error(err);
    }
  },

  joinCommunity: async (username, joinedState, communityId) => {
    try {
      const res = await fetch("/api/member", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          joined: joinedState,
          communityId,
        }),
      });

      const data = await res.json();
      return data;
    } catch (err) {
      console.log(err);
    }
  },

  createCommunity: async (communityData, username) => {
    set({ error: null, loading: true });

    try {
      const res = await fetch("/api/createCommunity", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ communityData, username }),
      });

      if (!res?.ok) {
      }

      set({ error: null, loading: false });

      return { success: true };
    } catch (err) {
      console.error(err);
      set({ error: null, loading: false });
    }
  },

  getSimilar: async (filtered) => {
    set({ loading: true, error: null, similar: [] });
    try {
      const res = await fetch("/api/getSimilar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ filtered }),
      });

      const data = await res.json();

      set({ similar: data?.posts || null, error: null, loading: false });
    } catch (err) {
      set({ error: err, loading: false });
      console.log(err);
    }
  },

  getPost: async (id, username) => {
    set({ loading: true, error: false, post: null, communityInfo: null });
    try {
      const res = await fetch("/api/post/getPost", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, username }),
      });

      const data = await res.json();

      set({
        post: data?.post,
        communityInfo: data?.post?.community,
        loading: false,
        error: false,
      });

      return data?.post || [];
    } catch (err) {
      set({ error: err, loading: false });
    }
  },

  getCommunityPosts: async (name) => {
    set({ error: null, loading: true });
    try {
      const res = await fetch("/api/getPosts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create post");
      }

      const newPost = data?.posts[0];
      console.log("DATA: ", data?.posts);

      set({
        posts: [newPost, ...(get().posts || [])],
        loading: false,
        error: null,
      });

      return { success: true, post: newPost };
    } catch (err) {
      console.error(err);
    }
  },

  createPost: async (postData) => {
    set({ error: null, loading: true });
    try {
      const res = await fetch("/api/post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ postData }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create post");
      }

      const newPost = data?.data || data;

      set({
        posts: [newPost, ...(get().posts || [])],
        post: newPost,
        loading: false,
        error: null,
      });

      return { success: true, post: newPost };
    } catch (err) {
      console.error(err);
    }
  },

  setCommunityData: (data) =>
    set({
      communityInfo: data.communityInfo,
      posts: data.posts,
      members: data.members,
      loading: false,
      error: null,
    }),
}));
