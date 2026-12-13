"use client";

import { useEffect, useLayoutEffect } from "react";
import { useThemeStore } from "@/features/store/useThemeStore";

export default function ThemeProvider({ children }) {
  const darkMode = useThemeStore((state) => state.darkMode);

  useEffect(() => {
    useThemeStore.persist.rehydrate();
  }, []);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return children;
}
