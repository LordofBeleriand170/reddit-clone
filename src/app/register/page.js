"use client";

import PasswordStrengthMeter from "@/components/features/auth/PasswordStrength";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/features/authStore/authStore";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const router = useRouter();
  const { register, loading } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!username || !email || !password || !confirmPassword) {
      setErrorMessage("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    const result = await register({ username, email, password });

    if (result.success) {
      router.push("/verify");
    } else {
      setErrorMessage(result.error || "Failed to register account.");
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#F6F7F8] dark:bg-[#0B1416] px-4 py-8 text-[#0F1A1C] dark:text-[#F2F4F5]">
      <div className="w-full max-w-[400px] bg-white dark:bg-[#1A282D] border border-gray-200 dark:border-[#2C3E44] rounded-3xl p-8 shadow-xl">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-10 h-10 rounded-full bg-[#FF4500] flex items-center justify-center mb-3 shadow-sm">
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-6 h-6 text-white"
            >
              <path d="M16.67 10a1.46 1.46 0 00-2.47-1 7.12 7.12 0 00-3.85-1.23L11 4.65l2.14.45a1 1 0 10.13-.61L10.82 4a.31.31 0 00-.37.24l-.74 3.47a7.14 7.14 0 00-3.9 1.23 1.46 1.46 0 10-1.61 2.39 2.87 2.87 0 000 .44c0 2.24 2.61 4.06 5.83 4.06s5.83-1.82 5.83-4.06a2.87 2.87 0 000-.44 1.46 1.46 0 00.81-1.33zm-10 1a1 1 0 111 1 1 1 0 01-1-1zm5.81 2.75a3.84 3.84 0 01-2.47.77 3.84 3.84 0 01-2.47-.77.27.27 0 01.38-.38A3.27 3.27 0 0010 14a3.28 3.28 0 002.09-.61.27.27 0 11.39.4zm-.18-1.71a1 1 0 111-1 1 1 0 01-1 1z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Sign Up</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
            By continuing, you agree to our{" "}
            <span className="text-[#0045AC] dark:text-[#4FBCFF] hover:underline cursor-pointer">
              User Agreement
            </span>{" "}
            and acknowledge that you understand the{" "}
            <span className="text-[#0045AC] dark:text-[#4FBCFF] hover:underline cursor-pointer">
              Privacy Policy
            </span>
            .
          </p>
        </div>

        {errorMessage && (
          <div className="mb-4 px-4 py-2.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-medium text-center">
            {errorMessage}
          </div>
        )}

        <form className="flex flex-col gap-3.5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="sr-only">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3.5 text-sm rounded-2xl bg-[#EAEDEF] dark:bg-[#223237] text-[#0F1A1C] dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border border-transparent focus:border-[#0045AC] dark:focus:border-[#4FBCFF] focus:bg-white dark:focus:bg-[#1A282D] focus:outline-none transition-colors"
              required
            />
          </div>

          <div>
            <label htmlFor="username" className="sr-only">
              Username
            </label>
            <input
              type="text"
              id="username"
              placeholder="Username *"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3.5 text-sm rounded-2xl bg-[#EAEDEF] dark:bg-[#223237] text-[#0F1A1C] dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border border-transparent focus:border-[#0045AC] dark:focus:border-[#4FBCFF] focus:bg-white dark:focus:bg-[#1A282D] focus:outline-none transition-colors"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="sr-only">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Password *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3.5 text-sm rounded-2xl bg-[#EAEDEF] dark:bg-[#223237] text-[#0F1A1C] dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border border-transparent focus:border-[#0045AC] dark:focus:border-[#4FBCFF] focus:bg-white dark:focus:bg-[#1A282D] focus:outline-none transition-colors"
              required
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="sr-only">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirm Password *"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3.5 text-sm rounded-2xl bg-[#EAEDEF] dark:bg-[#223237] text-[#0F1A1C] dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border border-transparent focus:border-[#0045AC] dark:focus:border-[#4FBCFF] focus:bg-white dark:focus:bg-[#1A282D] focus:outline-none transition-colors"
              required
            />
          </div>

          {password && (
            <div className="px-1">
              <PasswordStrengthMeter password={password} />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`mt-2 w-full py-3 rounded-full text-sm font-semibold text-white transition-all cursor-pointer ${
              loading
                ? "bg-gray-400 dark:bg-gray-600 cursor-not-allowed"
                : "bg-[#FF4500] hover:bg-[#D93A00] active:scale-[0.99]"
            }`}
          >
            {loading ? "Creating account..." : "Continue"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#0045AC] dark:text-[#4FBCFF] hover:underline"
          >
            Log In
          </Link>
        </p>
      </div>
    </main>
  );
};

export default Register;
