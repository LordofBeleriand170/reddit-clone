"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { showToast } from "@/components/ToastComponent";
import { useAuthStore } from "@/features/authStore/authStore";

const ForgotPassword = () => {
  const [identifier, setIdentifier] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const forgotPassword = useAuthStore((state) => state.forgotPassword);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!identifier) {
      showToast("error", "Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      const res = await forgotPassword(identifier);

      if (res?.user) {
        showToast("success", "Password reset.");
        setCountdown(60);
      } else {
        showToast("error", res?.error);
      }

      showToast(
        "success",
        "Password reset initiated successfully. You wil be redirected to reset page",
      );

      console.log("HEREEEERRRRREEEEEEE");

      router.push(`/reset-password?${identifier}`);
    } catch (err) {
      showToast("error", err?.message || "Failed to send reset instructions");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#0B1416] text-[#F2F4F5] px-4 font-sans">
      <div className="w-full max-w-[400px] bg-[#131F23] border border-[#223237] rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <Link
            href="/login"
            aria-label="Back to login"
            className="w-8 h-8 flex items-center justify-center rounded-full bg-[#1A282D] hover:bg-[#223237] text-[#F2F4F5] transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-4 h-4"
            >
              <path
                fillRule="evenodd"
                d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Reset your password
          </h1>
          <p className="text-sm text-[#8BA2AD] mt-2 leading-relaxed">
            Enter your email address or username and we’ll send you a link to
            reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="relative">
            <input
              id="identifier"
              name="identifier"
              type="text"
              placeholder=" "
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="peer w-full px-4 pt-5 pb-2 bg-[#1A282D] hover:bg-[#203036] focus:bg-[#1A282D] border border-transparent focus:border-[#4FBCFF] rounded-2xl focus:outline-none text-sm text-white transition-colors"
              required
            />
            <label
              htmlFor="identifier"
              className="absolute left-4 top-2 text-[11px] font-medium text-[#8BA2AD] transition-all pointer-events-none
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#8BA2AD]
                peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#4FBCFF]"
            >
              Email or username <span className="text-[#FF4500]">*</span>
            </label>
          </div>

          <div className="text-xs text-[#8BA2AD] mt-1">
            Don&apos;t have an email or need assistance logging in?{" "}
            <Link
              href="/help"
              className="text-[#4FBCFF] hover:underline font-medium"
            >
              Get help
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-3 cursor-pointer bg-[#D93900] hover:bg-[#FF4500] disabled:bg-[#1A282D] disabled:text-[#576F76] text-white font-semibold text-sm rounded-full transition-colors active:scale-[0.99]"
          >
            {loading ? "Sending..." : "Reset password"}
          </button>
        </form>

        <div className="mt-6 text-xs text-[#8BA2AD] text-center">
          <Link
            href="/login"
            className="text-[#4FBCFF] hover:underline font-semibold"
          >
            Log In
          </Link>
          <span className="mx-2 text-[#576F76]">•</span>
          <Link
            href="/signup"
            className="text-[#4FBCFF] hover:underline font-semibold"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ForgotPassword;
