"use client";

import React from "react";
import MainThread from "./MainThread";
import CommunityThread from "@/components/features/page/CommunityThread";
import Loading from "@/app/utils/Loading";
import { useParams } from "next/navigation";

const Thread = () => {
  const loading = false;

  const params = useParams();

  if (loading) {
    return (
      <div className="flex-1 flex justify-center items-center min-h-[50vh]">
        <Loading />
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-4">
      {params?.type ? <CommunityThread /> : <MainThread />}
    </div>
  );
};

export default Thread;
