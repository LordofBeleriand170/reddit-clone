"use client";

import { create } from "zustand";

export const useSearchStore = create((set, get) => ({
  searchQuery: "",
  posts: [],
  searchResult: [],
  communities: [],
  communitiesFound: null,
  searchOption: false,
  error: null,
  loading: false,
  quickSearchLoading: false, 

  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setCommunity: (community) => set({ community }),
  setSearchOption: (searchOption) => set({ searchOption }),
  setCommunitiesFound: (communitiesFound) => set({ communitiesFound }),

  setSearchResults: (data) =>
    set({
      searchResult: data?.results || data?.data || [],
      communities: data?.communities || data?.communitiesExists || [],
      loading: false,
      error: null,
    }),

  search: async (searchQuery, community, type, sort = "best") => {
    set({ error: null, loading: true, searchResult: [] });

    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          search: searchQuery,
          community,
          type,
          sort,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to fetch search data");
      }

      const data = await res.json();

      set({
        searchResult: data?.data || [],
        communities: data?.communitiesExists || [],
        error: null,
        loading: false,
      });
    } catch (error) {
      console.log("Error fetching search data:", error);
      set({ error: error.message || "Unexpected error", loading: false });
    }
  },

  performSearch: async (searchQuery, isNavigating = false) => {
    if (!searchQuery || isNavigating) return;

    set({ quickSearchLoading: true });
    try {
      const res = await fetch("/api/search/getSearch", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ search: searchQuery }),
      });

      const data = await res.json();

      if (!isNavigating) {
        set({
          communitiesFound: data.communityExists,
          searchOption: searchQuery.length > 0,
          quickSearchLoading: false,
        });
      }
    } catch (err) {
      console.log("Error performing quick search:", err);
      set({ quickSearchLoading: false });
    }
  },

  resetSearch: () =>
    set({
      searchQuery: "",
      searchOption: false,
      communitiesFound: null,
      searchResult: [],
      quickSearchLoading: false,
    }),
}));
