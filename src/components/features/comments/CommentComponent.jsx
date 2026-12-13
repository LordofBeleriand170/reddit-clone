"use client";

import { getTimeAge } from "@/libs/getTimeAge";
import { useParams, usePathname, useRouter } from "next/navigation";
import {
  MessageCircle,
  Flag,
  MoreHorizontal,
  ShieldCheck,
  X,
} from "lucide-react";
import React, { useState } from "react";
import VoteComponent from "@/components/features/comments/VoteComponent";
import Link from "next/link";
import Image from "next/image";
import { useAdminStore } from "@/features/adminStore/adminStore";

const REPORT_REASONS = [
  "Spam or self-promotion",
  "Harassment or bullying",
  "Hate speech or discrimination",
  "Misinformation",
  "Breaks community rules",
];

const CommentComponent = ({ comment, op, isMod, setOpenComment }) => {
  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();

  const submitReport = useAdminStore((state) => state.submitReport);

  const [showMenu, setShowMenu] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedReason, setSelectedReason] = useState("");
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);

  const isUserPage = Boolean(params?.user) || pathname?.includes("/search");
  const isOP = op && comment?.user?.name === op;

  console.log("COMMENT HERE: ", comment);

  const handleSendReport = async () => {
    if (!selectedReason) return;
    setIsSubmittingReport(true);

    const success = await submitReport({
      targetType: "COMMENT",
      targetId: comment?.id,
      communityId: comment?.post?.communityId || comment?.communityId,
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
        id={`comment-${comment?.id}`}
        className={`group relative px-3 py-3 text-[#1c1c1c] ${
          isUserPage
            ? "border-t border-gray-200 dark:border-gray-800 rounded-md cursor-pointer mb-2"
            : ""
        }`}
        onClick={(e) => {
          e.stopPropagation();
          if (isUserPage) {
            router.push(
              `/r/${comment?.post?.community?.name}/comments/${comment?.post?.id}/${comment?.post?.title || comment?.post?.name}?commentId=${comment?.id}`,
            );
          }
        }}
      >
        <div className="flex gap-2">
          {!isUserPage && (
            <div className="flex-shrink-0 pt-0.5">
              <Link
                href={`/user/${comment?.user?.name}`}
                onClick={(e) => e.stopPropagation()}
                className="relative block w-7 h-7 rounded-full overflow-hidden bg-gray-200"
              >
                {comment?.user?.image ? (
                  <Image
                    src={comment?.user?.image}
                    alt={comment?.user?.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#0079d3] text-white flex items-center justify-center font-bold text-xs uppercase">
                    {comment?.user?.name?.[0] || "u"}
                  </div>
                )}
              </Link>
            </div>
          )}

          <div className="flex-1 flex flex-col gap-1 min-w-0">
            {isUserPage ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-1.5 text-xs">
                  {comment?.post?.community?.icon && (
                    <div className="relative w-4 h-4 rounded-full overflow-hidden">
                      <Image
                        src={comment?.post?.community?.icon}
                        alt={comment?.post?.community?.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <Link
                    href={`/r/${comment?.post?.community?.name}`}
                    onClick={(e) => e.stopPropagation()}
                    className="font-bold hover:underline text-gray-900"
                  >
                    r/{comment?.post?.community?.name}
                  </Link>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500 truncate">
                    {comment?.post?.title}
                  </span>
                </div>

                <div
                  className={`flex items-center gap-1.5 text-xs ${isUserPage && "px-5"} text-gray-500`}
                >
                  <Link
                    href={`/user/${comment?.user?.name}`}
                    onClick={(e) => e.stopPropagation()}
                    className="font-bold text-gray-800 hover:underline"
                  >
                    {comment?.user?.name}
                  </Link>
                  {isOP && (
                    <span className="text-[#0079d3] font-bold text-[10px] bg-blue-50 dark:bg-gray-900 px-1 rounded border border-blue-200">
                      OP
                    </span>
                  )}
                  <span>commented</span>
                  <span>{getTimeAge(comment?.createdAt)}</span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs">
                <Link
                  href={`/user/${comment?.user?.name}`}
                  onClick={(e) => e.stopPropagation()}
                  className="font-bold  hover:underline flex items-center gap-1"
                >
                  u/{comment?.user?.name}
                </Link>

                {isOP && (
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
                  {getTimeAge(comment?.createdAt)}
                </span>
              </div>
            )}

            <div
              className={`text-sm ${isUserPage && "px-5"} text-black dark:text-white leading-relaxed py-0.5 whitespace-pre-line`}
            >
              {comment?.text}
            </div>

            <div
              className={`flex items-center ${isUserPage && "px-5"} gap-1 pt-1 text-gray-500 text-xs select-none`}
            >
              <VoteComponent
                post={comment?.comments?.post || comment}
                location={"comment"}
              />

              <button
                type="button"
                className="flex items-center gap-1.5 px-2 py-1 rounded dark:hover:bg-gray-900 hover:bg-gray-200 cursor-pointer transition-colors text-xs font-semibold text-gray-600"
                onClick={(e) => {
                  e.stopPropagation();
                  !isUserPage && setOpenComment && setOpenComment(comment?.id);
                }}
              >
                <MessageCircle size={14} className="text-gray-500" />
                <span>Reply</span>
              </button>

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
                      Report Comment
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
                    Why are you reporting this comment?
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
                          name="reportReason"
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

export default CommentComponent;
