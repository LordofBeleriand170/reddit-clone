"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Toastify from "toastify-js";
import { useAuthStore } from "@/features/authStore/authStore";

const CODE_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 60;

const VerifyPage = () => {
  const [code, setCode] = useState(Array(CODE_LENGTH).fill(""));
  const [errorMsg, setErrorMsg] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN_SECONDS);
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const searchParams = useSearchParams();

  const inputRefs = useRef([]);
  const isSubmittingRef = useRef(false);
  const router = useRouter();

  const username = Array.from(searchParams.keys())[0];

  const { verifyCode, loading } = useAuthStore();

  const resendVerificationCode = useAuthStore(
    (state) => state.resendVerificationCode,
  );

  useEffect(() => {
    if (cooldown <= 0) return;

    const interval = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [cooldown]);

  const showToast = (text, isError = false) => {
    try {
      Toastify({
        text,
        duration: 3000,
        backgroundColor: isError ? "#f44336" : "#2e7d32",
      }).showToast();
    } catch {}
  };

  const showError = (msg) => {
    setStatusMsg("");
    setErrorMsg(msg);
    showToast(msg, true);
  };

  const submitVerification = async (fullCode) => {
    if (isSubmittingRef.current || loading) return;
    isSubmittingRef.current = true;
    setErrorMsg("");
    setStatusMsg("");

    try {
      const result = await verifyCode(fullCode);
      if (result?.success) {
        router.push("/login");
      } else {
        showError(result?.error || "Error occurred during verifying.");
      }
    } catch {
      showError("Error occurred during verifying.");
    } finally {
      isSubmittingRef.current = false;
    }
  };

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const handleResend = async () => {
    if (countdown > 0 || resending) return;
    try {
      setResending(true);

      const res = await resendVerificationCode(username);
      if (res?.user) {
        showToast("success", "Code resent.");
        setCountdown(60);
      } else {
        showToast("error", res?.error);
      }
    } catch (err) {
      const errorMessage = "Error occurred during verification code resend.";
      showToast("error", errorMessage);
    } finally {
      setResending(false);
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    const verificationCode = code.join("");
    if (verificationCode.length < CODE_LENGTH) {
      showError("Please enter all 6 digits.");
      return;
    }
    await submitVerification(verificationCode);
  };

  const setInputRef = (index) => (el) => {
    inputRefs.current[index] = el;
  };

  const handleChange = (index, rawValue) => {
    setErrorMsg("");
    setStatusMsg("");
    const cleaned = rawValue.replace(/\s+/g, "");

    if (cleaned.length > 1) {
      const pastedDigits = cleaned.slice(0, CODE_LENGTH).split("");
      const nextCode = Array(CODE_LENGTH)
        .fill("")
        .map((_, idx) => pastedDigits[idx] || "");
      setCode(nextCode);

      const focusIndex = Math.min(pastedDigits.length, CODE_LENGTH - 1);
      inputRefs.current[focusIndex]?.focus();
      return;
    }

    const nextCode = [...code];
    nextCode[index] = cleaned;
    setCode(nextCode);

    if (cleaned && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData?.getData("text")?.trim() || "";
    if (!pasted) return;

    const digits = pasted.slice(0, CODE_LENGTH).split("");
    const nextCode = Array(CODE_LENGTH)
      .fill("")
      .map((_, idx) => digits[idx] || "");
    setCode(nextCode);

    const focusIndex = Math.min(digits.length, CODE_LENGTH - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (code[index]) {
        const nextCode = [...code];
        nextCode[index] = "";
        setCode(nextCode);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  useEffect(() => {
    const isComplete = code.every((digit) => digit.trim() !== "");
    if (isComplete) {
      submitVerification(code.join(""));
    }
  }, [code]);

  return (
    <main className="min-h-screen pt-24 pb-12 px-4 flex items-start justify-center bg-[#DAE0E6] dark:bg-[#0E1416] text-[#1A1A1B] dark:text-[#F2F4F5]">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#1A282D] border border-[#EDEFF1] dark:border-[#344950] p-6 sm:p-8 shadow-sm flex flex-col gap-5">
        <div className="flex flex-col gap-1.5 text-center">
          <h1 className="text-xl font-bold tracking-tight">
            Verify your email
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Enter the 6-digit verification code sent to your inbox.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex items-center justify-center gap-2 sm:gap-2.5">
            {code.map((digit, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={6}
                value={digit}
                disabled={loading || resending}
                ref={setInputRef(index)}
                onPaste={handlePaste}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                aria-label={`Verification digit ${index + 1}`}
                className="w-11 h-12 sm:w-12 sm:h-14 text-center text-xl sm:text-2xl font-bold rounded-xl bg-[#F6F7F8] dark:bg-[#223237] text-[#1A1A1B] dark:text-white border border-gray-300 dark:border-[#344950] focus:border-[#0045AC] dark:focus:border-[#4FBCFF] focus:bg-white dark:focus:bg-[#1A282D] focus:outline-none transition-colors disabled:opacity-60"
              />
            ))}
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-center text-red-600 dark:text-red-400">
              {errorMsg}
            </p>
          )}

          {statusMsg && !errorMsg && (
            <p className="text-xs font-medium text-center text-emerald-600 dark:text-emerald-400">
              {statusMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || resending || code.some((d) => !d.trim())}
            className="w-full py-2.5 px-4 rounded-full text-sm font-semibold bg-[#FF4500] hover:bg-[#D93A00] disabled:opacity-50 disabled:cursor-not-allowed text-white transition-colors cursor-pointer"
          >
            {loading ? "Verifying..." : "Verify Email"}
          </button>
        </form>

        <div className="flex items-center justify-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
          <span>Didn&apos;t receive the code?</span>
          <button
            type="button"
            onClick={handleResend}
            disabled={cooldown > 0 || resending || loading}
            className="font-semibold text-[#0045AC] dark:text-[#4FBCFF] hover:underline disabled:no-underline disabled:text-gray-400 dark:disabled:text-gray-500 disabled:cursor-not-allowed cursor-pointer"
          >
            {resending
              ? "Sending..."
              : cooldown > 0
                ? `Resend in ${cooldown}s`
                : "Resend code"}
          </button>
        </div>
      </div>
    </main>
  );
};

export default VerifyPage;
