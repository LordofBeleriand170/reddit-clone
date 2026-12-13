import { create } from "zustand";

export const useCommentStore = create((set) => ({
  comments: [],
  comment: null,
  loading: null,
  error: null,

  postReply: async (reply, username, commentId) => {
    set({ error: false, loading: true });
    try {
      const res = await fetch("/api/reply/postReply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ reply, username, commentId }),
      });

      set({ error: false, loading: false });
    } catch (err) {
      console.log(err);
      set({ error: false, loading: false });
    }
  },

  postComment: async (comment, username, post) => {
    set({ loading: true, error: false });
    try {
      const res = await fetch("/api/comment/postComment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ comment, username, post }),
      });

      const data = await res.json();
      set({ error: false, loading: false });
    } catch (err) {
      console.log(err);
      set({ error: false, loading: false });
    }
  },
}));
