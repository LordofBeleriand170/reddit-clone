"use client";

import { useEffect } from "react";
import { useSearchStore } from "@/features/searchStore/searchStore";

export default function SearchClientProvider({ initialData, children }) {
  const setSearchResults = useSearchStore((state) => state.setSearchResults);

  useEffect(() => {
    if (initialData) {
      setSearchResults(initialData);
    }
  }, [initialData, setSearchResults]);

  return <>{children}</>;
}
