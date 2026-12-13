"use client";

import Link from "next/link";
import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    const callbackUrl =
      new URLSearchParams(window.location.search).get("callbackUrl") || "/";

    try {
      setLoading(true);
      const res = await signIn("credentials", {
        redirect: false,
        username,
        password,
        callbackUrl,
      });

      if (res?.ok) {
        router.replace(callbackUrl);
        router.refresh();
      } else {
        const error = res?.error || "Login failed";

        if (error === "User not verified") {
          router.push(`/verify?username=${username}`);
        } else {
          setErrorMessage("Incorrect username or password.");
        }
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#F6F7F8] dark:bg-[#0B1416] px-4 py-8 text-[#0F1A1C] dark:text-[#F2F4F5]">
      <div className="w-full max-w-[400px] bg-white dark:bg-[#1A282D] border border-gray-200 dark:border-[#2C3E44] rounded-3xl p-8 shadow-xl">
        <div className="flex flex-col items-center text-center mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Log In</h1>
        </div>

        <button
          type="button"
          onClick={() => signIn("google")}
          className="w-full py-2.5 px-4 rounded-full border border-gray-300 dark:border-[#344950] bg-white dark:bg-[#223237] hover:bg-gray-50 dark:hover:bg-[#2A3D43] text-sm font-medium text-[#0F1A1C] dark:text-[#F2F4F5] flex items-center justify-center gap-3 transition-colors cursor-pointer"
        >
          <img
            src="/google-logo.jpg"
            alt="Google"
            className="w-5 h-5 rounded-full object-cover"
          />
          Continue with Google
        </button>

        <div className="relative my-5 flex items-center justify-center">
          <div className="border-t border-gray-200 dark:border-[#2C3E44] w-full" />
          <span className="bg-white dark:bg-[#1A282D] px-3 text-[11px] font-semibold tracking-wider uppercase text-gray-400">
            or
          </span>
          <div className="border-t border-gray-200 dark:border-[#2C3E44] w-full" />
        </div>

        {errorMessage && (
          <div className="mb-4 px-4 py-2.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-medium text-center">
            {errorMessage}
          </div>
        )}

        <form className="flex flex-col gap-3.5" onSubmit={handleSubmit}>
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

          <button
            type="submit"
            disabled={loading}
            className={`mt-2 w-full py-3 rounded-full text-sm font-semibold text-white transition-all cursor-pointer ${
              loading
                ? "bg-gray-400 dark:bg-gray-600 cursor-not-allowed"
                : "bg-[#FF4500] hover:bg-[#D93A00] active:scale-[0.99]"
            }`}
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>
        <p className="mt-6 text-xs text-zinc-400 text-center">
          <Link
            href="/forgot-password"
            className="text-red-500  hover:text-red-400 hover:underline font-medium ml-1 cursor-pointer"
          >
            Forgot password?{" "}
          </Link>
        </p>

        <p className="mt-6 text-center text-xs text-gray-600 dark:text-gray-400">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#0045AC] dark:text-[#4FBCFF] hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
