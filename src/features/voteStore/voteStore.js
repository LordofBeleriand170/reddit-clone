import { create } from "zustand";

export const useVoteStore = create((set, get) => ({
  voteItem: async ({ type, id, username, location }) => {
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
        body: JSON.stringify({ type, id, username, location }),
      });

      if (!res.ok) throw new Error("Failed to register vote.");
      return true;
    } catch (err) {
      console.error("Error voting:", err);
      return false;
    }
  },

  checkVoteStatus: async ({ user, post, location }) => {
    try {
      const res = await fetch("/api/isVoted", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user, post, location }),
      });
      return await res.json();
    } catch (err) {
      console.error("Error checking vote status:", err);
      return null;
    }
  },
}));
