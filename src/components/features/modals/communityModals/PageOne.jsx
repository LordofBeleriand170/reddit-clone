"use client";

import React from "react";

const PageOne = ({ community, setCommunity, description, setDescription }) => {
  return (
    <>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        A name and description help people understand what your community is all
        about.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-4">
          <div
            className={`flex flex-col border rounded-xl p-3 transition-colors`}
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Community name
            </span>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-gray-400 font-medium">r/</span>
              <input
                onChange={(e) => setCommunity(e.target.value)}
                value={community}
                type="text"
                className="w-full bg-transparent outline-none text-sm font-medium text-black dark:text-white"
                required
                maxLength={21}
              />
            </div>
          </div>
          <div className="flex justify-between items-center text-xs text-gray-500 px-1">
            <span>Names cannot change</span>
            <span>{21 - community.length}</span>
          </div>

          <div className="flex flex-col border rounded-xl p-3 transition-color">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Description
            </span>
            <textarea
              onChange={(e) => setDescription(e.target.value)}
              value={description}
              rows="5"
              className="w-full bg-transparent outline-none resize-none text-sm mt-1"
              required
            />
          </div>
          <div className="flex justify-between items-center text-xs px-1">
            {description.length > 500 ? (
              <span className="text-red-500 font-medium">
                Description is too long
              </span>
            ) : (
              <span />
            )}
            <span
              className={
                description.length > 500
                  ? "text-red-500 font-medium"
                  : "text-gray-500"
              }
            >
              {description.length}/500
            </span>
          </div>
        </div>

        <div className="p-4 rounded-xl border flex flex-col gap-2 h-fit">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
            Preview
          </span>
          <div className="font-bold text-sm text-black dark:text-white">
            r/{community || "communityname"}
          </div>
          <div className="flex gap-2 text-xs text-gray-500">
            <span>1 member</span>
            <span>•</span>
            <span>1 online</span>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400 break-words h-38 overflow-y-auto">
            {description || "Your community description will show here."}
          </p>
        </div>
      </div>
    </>
  );
};

export default PageOne;
