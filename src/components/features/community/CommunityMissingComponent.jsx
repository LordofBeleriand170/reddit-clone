"use client";

import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Modals from "../modals/CommunityCreateModal";

const CommunityMissingModel = () => {
  const router = useRouter();

  const [modal, setModal] = useState(false);

  return (
    <div className="absolute z-100 inset-0 flex items-center justify-center">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div
        id="modal"
        className="relative flex flex-col gap-5 bg-white rounded-xl px-4 py-4"
      >
        <div className="flex justify-between">
          <h2>We couldn't find that community</h2>
          <button
            className="cursor-pointer bg-gray-200 hover:bg-gray-300 rounded-full p-1"
            onClick={() => router.push("/")}
          >
            <X />
          </button>
        </div>
        <div className="flex gap-2">
          <button
            className="px-3 py-2 rounded-3xl hover:bg-gray-300 cursor-pointer"
            onClick={() => setModal(true)}
          >
            Create New Community
          </button>
          <button
            id="searchButton"
            className="px-3 py-2 rounded-3xl  cursor-pointer"
            onClick={() => router.push(`/search`)}
          >
            Search Reddit
          </button>
        </div>
      </div>
      {modal && <Modals setModal={setModal} />}
    </div>
  );
};

export default CommunityMissingModel;
