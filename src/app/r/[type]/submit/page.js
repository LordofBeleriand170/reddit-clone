"use client";

import React, { useState } from "react";
import PostForm from "@/components/features/post/PostForm";
import MainLayout from "@/components/features/layout/MainLayout";

const PostPage = () => {
  const [sidebar, setSidebar] = useState(true);

  return (
    <MainLayout contentMaxWidth="max-w-[1000px]">
      <div className="p-4 md:p-6 overflow-y-auto">
        <div className="w-full">
          <PostForm setSidebar={setSidebar} sidebar={sidebar} />
        </div>
      </div>
    </MainLayout>
  );
};

export default PostPage;
