"use client";

import React, { useEffect, useState } from "react";
import {
  ShieldCheck,
  Flag,
  Users,
  Building2,
  Check,
  X,
  AlertTriangle,
  ExternalLink,
} from "lucide-react";
import { useAdminStore } from "@/features/adminStore/adminStore";

export default function AdminPage() {
  const {
    activeTab,
    setActiveTab,
    reports,
    reportsLoading: loading,
    reportsError: error,
    fetchReports,
    resolveReport,
  } = useAdminStore();

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const handleResolveReport = async (
    reportId,
    status,
    deleteContent = false,
  ) => {
    await resolveReport(reportId, status, deleteContent);
  };

  return (
    <div className="min-h-screen bg-[#DAE0E6] text-[#1c1c1c] font-sans">
      <header className="bg-white border-b border-[#cccccc] px-6 h-14 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-[#ff4500] text-white p-1.5 rounded-full flex items-center justify-center font-bold shadow-sm">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-wide text-gray-900 flex items-center gap-2">
              Mod Hub{" "}
              <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-mono">
                ADMIN
              </span>
            </h1>
          </div>
        </div>
        <a
          href="/"
          className="text-xs font-semibold text-[#0079d3] hover:underline flex items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-200"
        >
          Exit to Reddit <ExternalLink size={12} />
        </a>
      </header>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row p-6 gap-6">
        <aside className="w-full md:w-64 flex flex-col gap-1">
          <div className="text-[10px] font-bold tracking-wider text-gray-500 px-3 py-2 uppercase">
            Queues & Moderation
          </div>
          <button
            onClick={() => setActiveTab("reports")}
            className={`flex items-center justify-between px-3 py-2.5 rounded-md text-xs font-semibold transition-colors ${
              activeTab === "reports"
                ? "bg-[#0079d3]/10 text-[#0079d3] border-l-4 border-[#0079d3]"
                : "hover:bg-gray-200 text-gray-700"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Flag size={16} />
              <span>Report Queue</span>
            </div>
            {reports.length > 0 && (
              <span className="bg-[#ff4500] text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                {reports.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("users")}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-md text-xs font-semibold transition-colors ${
              activeTab === "users"
                ? "bg-[#0079d3]/10 text-[#0079d3] border-l-4 border-[#0079d3]"
                : "hover:bg-gray-200 text-gray-700"
            }`}
          >
            <Users size={16} />
            <span>User Directory</span>
          </button>

          <button
            onClick={() => setActiveTab("communities")}
            className={`flex items-center gap-2.5 px-3 py-2.5 rounded-md text-xs font-semibold transition-colors ${
              activeTab === "communities"
                ? "bg-[#0079d3]/10 text-[#0079d3] border-l-4 border-[#0079d3]"
                : "hover:bg-gray-200 text-gray-700"
            }`}
          >
            <Building2 size={16} />
            <span>Communities</span>
          </button>
        </aside>

        <main className="flex-1 bg-white border border-[#ccc] rounded-md shadow-sm overflow-hidden">
          {error && (
            <div className="p-4 m-4 bg-red-50 border border-red-200 text-red-600 rounded-md text-xs flex items-center gap-2">
              <AlertTriangle size={16} />
              <span>{error}</span>
            </div>
          )}

          {activeTab === "reports" && (
            <div>
              <div className="px-4 py-3 border-b border-[#edeff1] flex justify-between items-center bg-gray-50">
                <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Unresolved Reports ({reports.length})
                </h2>
                <span className="text-[11px] text-gray-400">
                  Sorted by newest
                </span>
              </div>

              {loading ? (
                <div className="p-12 text-center text-xs text-gray-400">
                  Loading mod queue...
                </div>
              ) : reports.length === 0 ? (
                <div className="text-center py-16 px-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                    <Check size={24} />
                  </div>
                  <p className="font-semibold text-sm text-gray-800">
                    Mod queue is clean!
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    There are no pending user reports requiring moderator
                    intervention.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#edeff1]">
                  {reports.map((report) => (
                    <div
                      key={report.id}
                      className="p-4 hover:bg-gray-50/50 transition-colors flex flex-col gap-3"
                    >
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-gray-800 hover:underline cursor-pointer">
                            r/{report.community?.name}
                          </span>
                          <span>•</span>
                          <span>
                            Reported by{" "}
                            <strong className="text-gray-700">
                              u/{report.reporter?.name}
                            </strong>
                          </span>
                        </div>
                        <span className="bg-[#ff4500]/10 text-[#ff4500] border border-[#ff4500]/30 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                          {report.targetType}
                        </span>
                      </div>

                      <div className="bg-[#f6f7f8] border border-[#edeff1] p-3 rounded text-xs">
                        <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">
                          User report reason:
                        </span>
                        <p className="text-gray-800 font-medium">
                          {report.reason}
                        </p>
                      </div>

                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          onClick={() =>
                            handleResolveReport(report.id, "DISMISSED")
                          }
                          className="px-3 py-1.5 rounded-full border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-100 transition-colors flex items-center gap-1"
                        >
                          <X size={14} className="text-gray-400" /> Ignore
                        </button>
                        <button
                          onClick={() =>
                            handleResolveReport(report.id, "APPROVED", true)
                          }
                          className="px-3 py-1.5 rounded-full bg-[#ff4500] hover:bg-[#e03d00] text-white text-xs font-bold transition-colors shadow-sm flex items-center gap-1"
                        >
                          <Check size={14} /> Remove Content & Approve
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "users" && (
            <div className="p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">
                User Directory
              </h2>
              <p className="text-xs text-gray-400 mb-4">
                Manage site-wide member statuses and administrative privileges.
              </p>
              <div className="border border-dashed border-gray-300 rounded-lg p-8 text-center text-xs text-gray-400">
                User directory search module active.
              </div>
            </div>
          )}

          {activeTab === "communities" && (
            <div className="p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">
                Community Oversight
              </h2>
              <p className="text-xs text-gray-400 mb-4">
                Monitor active subreddits, review archive status, and oversee
                community moderators.
              </p>
              <div className="border border-dashed border-gray-300 rounded-lg p-8 text-center text-xs text-gray-400">
                Community management module active.
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
