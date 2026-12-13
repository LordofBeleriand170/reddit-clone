"use client";

import React from "react";
import Thread from "@/components/features/page/Thread";
import PostHistory from "@/components/features/post/PostHistory";
import { useSession } from "next-auth/react";
import { useUserStore } from "@/features/userStore/userStore";
import MainLayout from "@/components/features/layout/MainLayout";

const HomePage = () => {
  const { data: session } = useSession();
  const history = useUserStore((state) => state.history);

  return (
    <MainLayout contentMaxWidth="">
      <div className="flex gap-6">
        <div className="flex-1">
          <Thread />
        </div>

        {session?.user && history?.length > 0 && (
          <aside className="hidden lg:block shrink-0">
            <PostHistory />
          </aside>
        )}
      </div>
    </MainLayout>
  );
};

export default HomePage;
