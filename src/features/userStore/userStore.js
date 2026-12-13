import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useUserStore = create(
  persist(
    (set, get) => ({
      user: null,
      viewedUser: null,
      viewedUserLoading: false,
      history: [],
      communities: [],
      recentlyVisited: [],
      community: null,
      error: null,
      loading: null,
      isAuthenticated: false,
      isLoading: false,

      getUser: async (session) => {
        if (!get().user) {
          set({
            error: null,
            loading: true,
            user: null,
            history: [],
            communities: [],
            recentlyVisited: [],
          });
        } else {
          set({ error: null, loading: true });
        }

        try {
          const res = await fetch("/api/getUser", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              user: session?.user?.username,
            }),
          });

          if (!res.ok) {
            const errData = await res.json();
            throw new Error(errData.message || "Failed to fetch user data");
          }

          const data = await res.json();

          set({
            user: data?.user || null,
            history: data?.user?.history || [],
            communities: data?.user?.communities || [],
            recentlyVisited: data?.user?.recentlyVisited || [],
            error: null,
            loading: false,
          });
        } catch (error) {
          set({ error: error.message || "Unexpected error", loading: false });
        }
      },

      getUserProfile: async (username) => {
        console.log("USERNAME: ", username);
        if (!username) return;

        const currentUser = get().user;
        if (
          currentUser?.name === username ||
          currentUser?.username === username
        ) {
          set({
            viewedUser: currentUser,
            viewedUserLoading: false,
            error: null,
          });
          return;
        }

        set({ viewedUser: null, viewedUserLoading: true, error: null });

        console.log("HERRRRRREEEEEE");
        try {
          const res = await fetch("/api/getUser", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              user: decodeURIComponent(username),
            }),
          });

          if (!res.ok) {
            const errData = await res.json();
            throw new Error(errData.message || "Failed to fetch profile data");
          }

          const data = await res.json();

          set({
            viewedUser: data?.user || null,
            viewedUserLoading: false,
            error: null,
          });
        } catch (error) {
          set({
            viewedUser: null,
            viewedUserLoading: false,
            error: error.message || "Unexpected error",
          });
        }
      },

      logout: async () => {
        set({
          isLoading: true,
          error: null,
        });

        try {
          const res = await fetch("/api/auth/logout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
          });

          if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || "Error logging out");
          }

          const data = await res.json();

          set({
            isAuthenticated: false,
            isLoading: false,
            error: null,
            user: null,
          });

          return data;
        } catch (error) {
          set({
            error: error.message || "Error verifying email",
            isLoading: false,
          });
          throw error;
        }
      },

      clearHistory: async (session) => {
        set({ error: null, loading: true });
        try {
          const res = await fetch("/api/clearHistory", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              user: session?.user?.username,
            }),
          });

          if (!res.ok) {
            const errData = await res.json();
            throw new Error(errData.message || "Failed to clear history");
          }

          set({
            history: [],
            error: null,
            loading: false,
          });
        } catch (error) {
          set({ error: error.message || "Unexpected error", loading: false });
        }
      },

      postHistory: async (username, postId) => {
        try {
          const res = await fetch("/api/postHistory", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ username, postId }),
          });

          if (!res.ok) {
            const errData = await res.json();
            throw new Error(errData.message || "Failed to post history");
          }

          const data = await res.json();

          set({
            history: [data?.history, ...(get().history || [])],
            error: null,
            loading: false,
          });
        } catch (err) {
          set({ error: err.message || "Unexpected error", loading: false });
        }
      },
      setViewedUser: (viewedUser) => set({ viewedUser }),
      setCommunity: (community) => set({ community }),
    }),
    {
      name: "user-storage",
      partialize: (state) => ({
        user: state.user,
        history: state.history,
        communities: state.communities,
        recentlyVisited: state.recentlyVisited,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
