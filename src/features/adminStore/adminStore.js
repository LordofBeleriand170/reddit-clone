import { create } from "zustand";

export const useAdminStore = create((set, get) => ({
  activeTab: "reports",
  setActiveTab: (tab) => set({ activeTab: tab }),

  reports: [],
  reportsLoading: false,
  reportsError: null,

  fetchReports: async () => {
    set({ reportsLoading: true, reportsError: null });
    try {
      const res = await fetch("/api/admin/reports");
      if (!res.ok) throw new Error("Failed to fetch pending reports queue.");
      const data = await res.json();
      set({ reports: data, reportsLoading: false });
    } catch (err) {
      set({ reportsError: err.message, reportsLoading: false });
    }
  },
  sendMessage: async ({ to, subject, message }) => {
    try {
      const res = await fetch("/api/messages/compose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to, subject, message }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to send message.");
      }
      return true;
    } catch (err) {
      throw err;
    }
  },

  submitReport: async ({ targetType, targetId, communityId, reason }) => {
    try {
      const res = await fetch("/api/admin/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetType, targetId, communityId, reason }),
      });

      if (!res.ok) throw new Error("Failed to submit report");
      return true;
    } catch (err) {
      console.error("Failed to submit report:", err);
      return false;
    }
  },

  resolveReport: async (reportId, status, deleteContent = false) => {
    try {
      const res = await fetch("/api/admin/reports", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportId, status, deleteContent }),
      });

      if (!res.ok) throw new Error("Failed to update report status.");

      set((state) => ({
        reports: state.reports.filter((r) => r.id !== reportId),
      }));
    } catch (err) {
      set({ reportsError: err.message });
    }
  },

  communities: [],
  selectedCommunity: null,
  communitiesLoading: false,
  communitiesSearch: "",

  setCommunitiesSearch: (query) => set({ communitiesSearch: query }),
  setSelectedCommunity: (community) => set({ selectedCommunity: community }),

  fetchCommunities: async () => {
    set({ communitiesLoading: true });
    try {
      const res = await fetch("/api/admin/communities");
      const data = await res.json();
      set((state) => ({
        communities: data,
        selectedCommunity: state.selectedCommunity || data[0] || null,
        communitiesLoading: false,
      }));
    } catch (err) {
      set({ communitiesLoading: false });
    }
  },

  toggleArchiveCommunity: async (communityId, currentStatus) => {
    try {
      const res = await fetch(`/api/admin/communities/${communityId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isArchived: !currentStatus }),
      });

      if (res.ok) {
        set((state) => ({
          communities: state.communities.map((c) =>
            c.id === communityId ? { ...c, isArchived: !currentStatus } : c,
          ),
          selectedCommunity:
            state.selectedCommunity?.id === communityId
              ? { ...state.selectedCommunity, isArchived: !currentStatus }
              : state.selectedCommunity,
        }));
      }
    } catch (err) {
      console.error("Failed to toggle archive status:", err);
    }
  },

  removeModerator: async (communityId, userId) => {
    try {
      const res = await fetch(
        `/api/admin/communities/${communityId}/moderators`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId }),
        },
      );

      if (res.ok) {
        set((state) => {
          if (state.selectedCommunity?.id !== communityId) return state;
          const updatedMods = state.selectedCommunity.moderators.filter(
            (m) => m.userId !== userId,
          );
          return {
            selectedCommunity: {
              ...state.selectedCommunity,
              moderators: updatedMods,
            },
          };
        });
      }
    } catch (err) {
      console.error("Failed to remove moderator:", err);
    }
  },

  users: [],
  usersLoading: false,
  userSearchQuery: "",

  setUserSearchQuery: (query) => set({ userSearchQuery: query }),

  toggleUserBan: async (userId, isBanned, banReason = "") => {
    try {
      const res = await fetch("/api/admin/users/ban", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, isBanned: !isBanned, banReason }),
      });

      if (res.ok) {
        set((state) => ({
          users: state.users.map((u) =>
            u.id === userId ? { ...u, isBanned: !isBanned, banReason } : u,
          ),
        }));
      }
    } catch (err) {
      console.error("Failed to update ban status:", err);
    }
  },
}));
