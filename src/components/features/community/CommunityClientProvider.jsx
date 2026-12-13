"use client";

import { useEffect } from "react";
import { useCommunityStore } from "@/features/communityStore/communityStore";

export default function CommunityClientProvider({ initialData, children }) {
  const setCommunityData = useCommunityStore((state) => state.setCommunityData);

  useEffect(() => {
    if (initialData) {
      setCommunityData(initialData);
    }
  }, [initialData, setCommunityData]);

  return <>{children}</>;
}
