"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Send,
  ArrowLeft,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useAdminStore } from "@/features/adminStore/adminStore";

function ComposeForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const toParam = searchParams.get("to") || "";

  const sendMessage = useAdminStore((state) => state.sendMessage);

  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (toParam) {
      setTo(toParam);
    }
  }, [toParam]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!to || !subject || !message) {
      setStatus({
        type: "error",
        text: "Please fill out all required fields.",
      });
      return;
    }

    setIsSending(true);
    setStatus(null);

    try {
      await sendMessage({ to, subject, message });

      setStatus({
        type: "success",
        text: "Your message has been sent successfully!",
      });
      setTimeout(() => {
        router.back();
      }, 1500);
    } catch (err) {
      setStatus({ type: "error", text: err.message });
    } finally {
      setIsSending(false);
    }
  };
  const isModmail = to.toLowerCase().startsWith("r/");

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6">
      <button
        type="button"
        onClick={() => router.back()}
        className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-800 mb-4 transition-colors"
      >
        <ArrowLeft size={14} /> Back
      </button>

      <div className="bg-white border border-[#ccc] rounded-md shadow-sm overflow-hidden">
        <div className="bg-[#f6f7f8] px-6 py-4 border-b border-[#edeff1] flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-gray-900 flex items-center gap-2">
              Send a Private Message
              {isModmail && (
                <span className="bg-blue-50 text-[#0079d3] border border-blue-200 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
                  <ShieldAlert size={12} /> Modmail
                </span>
              )}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              {isModmail
                ? "This message will be dispatched directly to the subreddit moderation team."
                : "Send a direct private message to a Reddit user."}
            </p>
          </div>
        </div>

        {status && (
          <div
            className={`mx-6 mt-4 p-3 rounded-md border text-xs flex items-center gap-2 ${
              status.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : "bg-red-50 border-red-200 text-red-600"
            }`}
          >
            {status.type === "success" ? (
              <CheckCircle2 size={16} />
            ) : (
              <AlertCircle size={16} />
            )}
            <span className="font-semibold">{status.text}</span>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="p-6 flex flex-col gap-4 text-xs"
        >
          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-gray-700 uppercase text-[10px] tracking-wider">
              From / To
            </label>
            <input
              type="text"
              placeholder="r/communityname or u/username"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full px-3 py-2 bg-[#f6f7f8] border border-[#edeff1] rounded focus:border-[#0079d3] focus:bg-white outline-none font-semibold text-gray-900 transition-colors"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-gray-700 uppercase text-[10px] tracking-wider">
              Subject
            </label>
            <input
              type="text"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3 py-2 bg-[#f6f7f8] border border-[#edeff1] rounded focus:border-[#0079d3] focus:bg-white outline-none text-gray-900 transition-colors"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-bold text-gray-700 uppercase text-[10px] tracking-wider">
              Message
            </label>
            <textarea
              rows={6}
              placeholder="Write your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 bg-[#f6f7f8] border border-[#edeff1] rounded focus:border-[#0079d3] focus:bg-white outline-none text-gray-900 leading-relaxed transition-colors resize-y"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-[#edeff1] mt-2">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-4 py-1.5 rounded-full border border-gray-300 font-bold hover:bg-gray-100 text-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSending}
              className="px-5 py-1.5 rounded-full bg-[#0079d3] hover:bg-[#005fa3] text-white font-bold disabled:opacity-50 transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Send size={13} />
              {isSending ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ComposeMessagePage() {
  return (
    <div className="min-h-screen bg-[#DAE0E6] py-8 text-[#1c1c1c] font-sans">
      <Suspense
        fallback={
          <div className="text-center p-8 text-xs text-gray-400">
            Loading compose form...
          </div>
        }
      >
        <ComposeForm />
      </Suspense>
    </div>
  );
}
