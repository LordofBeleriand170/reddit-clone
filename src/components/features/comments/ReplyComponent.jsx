"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import VoteComponent from "./VoteComponent";
import Link from "next/link";
import { getTimeAge } from "@/libs/getTimeAge";
import { Flag, MoreHorizontal, ShieldCheck, X } from "lucide-react";
import Image from "next/image";
import { useAdminStore } from "@/features/adminStore/adminStore";

const REPORT_REASONS = [
  "Spam or self-promotion",
  "Harassment or bullying",
  "Hate speech or discrimination",
  "Misinformation",
  "Breaks community rules",
];

const ReplyComponent = ({ reply, op, isMod }) => {
  const params = useParams();
  const pathname = usePathname();

  const router = useRouter();

  console.log("REPLY: ", reply);
  const submitReport = useAdminStore((state) => state.submitReport);

  const [showMenu, setShowMenu] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedReason, setSelectedReason] = useState("");
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);

  const isUserPage = Boolean(params?.user) || pathname?.includes("/search");

  const isOP = op && reply?.comment?.user?.name === op;

  const handleSendReport = async () => {
    if (!selectedReason) return;
    setIsSubmittingReport(true);

    const success = await submitReport({
      targetType: "COMMENT",
      targetId: reply?.id,
      communityId: reply?.comment?.post?.communityId || reply?.communityId,
      reason: selectedReason,
    });

    if (success) {
      setReportSuccess(true);
      setTimeout(() => {
        setShowReportModal(false);
        setReportSuccess(false);
        setSelectedReason("");
      }, 1500);
    }

    setIsSubmittingReport(false);
  };

  return (
    <>
      <div
        id={`reply-${reply?.id}`}
        className={`group relative flex flex-col gap-1 py-3 text-[#1c1c1c] ${
          isUserPage
            ? "rounded-md border-t border-gray-200 dark:border-gray-800 cursor-pointer mb-2"
            : "pl-10"
        }`}
        onClick={(e) => {
          e.stopPropagation();
          if (isUserPage) {
            router.push(
              `/r/${reply?.comment?.post?.community?.name}/comments/${reply?.comment?.post?.id}/${reply?.comment?.post?.title}?replyId=${reply?.id}`,
            );
          }
        }}
      >
        <div className="flex gap-2">
          <div className="flex-shrink-0 pt-0.5">
            {!isUserPage ? (
              <Link
                href={`/user/${reply?.user?.name}`}
                onClick={(e) => e.stopPropagation()}
                className="relative block w-6 h-6 rounded-full overflow-hidden bg-gray-200"
              >
                {reply?.user?.image ? (
                  <Image
                    src={reply?.user?.image}
                    alt={reply?.user?.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#0079d3] text-white flex items-center justify-center font-bold text-[10px] uppercase">
                    {reply?.user?.name?.[0] || "u"}
                  </div>
                )}
              </Link>
            ) : null}
          </div>

          <div className="flex-1 flex flex-col gap-1 min-w-0">
            {isUserPage ? (
              <div className="flex flex-col gap-2">
                <div className="flex px-1 items-center gap-1.5 text-xs">
                  {reply?.comment?.post?.community?.icon && (
                    <div className="relative w-4 h-4 rounded-full overflow-hidden">
                      <Image
                        src={reply?.comment?.post?.community?.icon}
                        alt="community icon"
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <Link
                    href={`/r/${reply?.comment?.post?.community?.name}`}
                    onClick={(e) => e.stopPropagation()}
                    className="font-bold hover:underline text-gray-900"
                  >
                    r/
                    {reply?.post?.community?.name ||
                      reply?.comment?.post?.community?.name}
                  </Link>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500 truncate">
                    {reply?.post?.title || reply?.comment?.post?.title}
                  </span>
                </div>

                <div
                  className={`flex items-center gap-1.5 text-xs ${isUserPage && "px-6"} text-gray-500`}
                >
                  <Link
                    href={`/user/${reply?.user?.name}`}
                    onClick={(e) => e.stopPropagation()}
                    className="font-bold text-gray-800 hover:underline"
                  >
                    {reply?.user?.name}
                  </Link>
                  {isOP && (
                    <span className="text-[#0079d3] font-bold text-[10px] bg-blue-50 dark:bg-gray-900 px-1 rounded border border-blue-200">
                      OP
                    </span>
                  )}
                  <span>replied to</span>
                  <span className="font-bold">
                    {reply?.comment?.user?.name}
                  </span>
                  {reply?.user?.name === op && (
                    <span className="text-[#0079d3] font-bold text-[10px] bg-blue-50 dark:bg-gray-900 px-1 rounded border border-blue-200">
                      OP
                    </span>
                  )}
                  <span>{getTimeAge(reply?.createdAt)}</span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs">
                <Link
                  href={`/user/${reply?.user?.name}`}
                  onClick={(e) => e.stopPropagation()}
                  className="font-bold text-gray-900 hover:underline flex items-center gap-1"
                >
                  u/{reply?.user?.name}
                </Link>

                {reply?.user?.name === op && (
                  <span className="text-[#0079d3] font-bold text-[10px] bg-blue-50 dark:bg-gray-900 px-1 rounded border border-blue-200">
                    OP
                  </span>
                )}

                {isMod && (
                  <span className="text-[#097c56] font-bold text-[10px] bg-emerald-50 px-1 rounded border border-emerald-200 flex items-center gap-0.5">
                    <ShieldCheck size={10} /> MOD
                  </span>
                )}

                <span className="text-gray-400">•</span>
                <span className="text-[11px] text-gray-500">
                  {getTimeAge(reply?.createdAt)}
                </span>
              </div>
            )}

            <div
              className={`text-sm ${isUserPage && "px-6"} text-black dark:text-white leading-relaxed py-0.5 whitespace-pre-line`}
            >
              {reply?.text}
            </div>

            <div
              className={`flex ${isUserPage && "px-6"} items-center gap-2 pt-1 text-xs`}
            >
              <VoteComponent post={reply} location={"reply"} />

              <div className="relative">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMenu(!showMenu);
                  }}
                  className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800 cursor-pointer  text-gray-500"
                >
                  <MoreHorizontal size={14} />
                </button>

                {showMenu && (
                  <div
                    className="absolute left-0 mt-1 w-36 cursor-pointer bg-gray-200 dark:bg-gray-800 hover:bg-gray-400 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-900 rounded-md shadow-lg z-30 py-1 text-xs"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setShowMenu(false);
                        setShowReportModal(true);
                      }}
                      className="w-full px-3 py-2 text-left cursor-pointer  text-red-600 flex items-center gap-2 font-medium"
                    >
                      <Flag size={13} />
                      Report Reply
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showReportModal && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setShowReportModal(false)}
        >
          <div
            className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden text-xs text-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center px-4 py-3 border-b border-gray-200 bg-gray-50">
              <h3 className="font-bold text-sm text-gray-900 flex items-center gap-1.5">
                <Flag size={16} className="text-[#ff4500]" /> Submit a Report
              </h3>
              <button
                onClick={() => setShowReportModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4">
              {reportSuccess ? (
                <div className="py-8 text-center text-emerald-600 font-semibold">
                  Thank you. Your report has been submitted to the moderation
                  team.
                </div>
              ) : (
                <>
                  <p className="text-gray-600 mb-3 font-medium">
                    Why are you reporting this reply?
                  </p>
                  <div className="flex flex-col gap-2">
                    {REPORT_REASONS.map((reason) => (
                      <label
                        key={reason}
                        className={`flex items-center gap-2.5 p-2.5 rounded border cursor-pointer transition-colors ${
                          selectedReason === reason
                            ? "border-[#0079d3] bg-blue-50/50 font-semibold text-gray-900"
                            : "border-gray-200 hover:bg-gray-50 text-gray-700"
                        }`}
                      >
                        <input
                          type="radio"
                          name="replyReportReason"
                          value={reason}
                          checked={selectedReason === reason}
                          onChange={(e) => setSelectedReason(e.target.value)}
                          className="accent-[#0079d3]"
                        />
                        <span>{reason}</span>
                      </label>
                    ))}
                  </div>
                </>
              )}
            </div>

            {!reportSuccess && (
              <div className="flex justify-end gap-2 px-4 py-3 border-t border-gray-200 bg-gray-50">
                <button
                  type="button"
                  onClick={() => setShowReportModal(false)}
                  className="px-3 py-1.5 rounded-full border border-gray-300 font-bold hover:bg-gray-100 text-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!selectedReason || isSubmittingReport}
                  onClick={handleSendReport}
                  className="px-4 py-1.5 rounded-full bg-[#ff4500] hover:bg-[#e03d00] text-white font-bold disabled:opacity-50 transition-colors"
                >
                  {isSubmittingReport ? "Submitting..." : "Report"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ReplyComponent;
