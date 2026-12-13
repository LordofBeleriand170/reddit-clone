import User from "@/components/features/user/User";
import React from "react";
import MainLayout from "../layout/MainLayout";

const UserPage = ({ params }) => {
  return (
    <MainLayout contentMaxWidth="max-w-[1200px]">
      <main id="page" className="flex min-h-screen">
        <User params={params} />
      </main>
    </MainLayout>
  );
};

export default UserPage;
