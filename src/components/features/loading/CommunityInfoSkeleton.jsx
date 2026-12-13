import React from "react";

const CommunityInfoSkeleton = () => {
  return (
    <div className="w-full animate-pulse">
      <div
        className={`w-full flex flex-col gap-5 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 transition-colors `}
      >
        <div className="h-5 w-32 bg-gray-300 dark:bg-gray-700 rounded" />
        <div className="h-4 w-full bg-gray-300 dark:bg-gray-700 rounded" />
        <div className="flex flex-col gap-2">
          <div className="h-3 w-40 bg-gray-300 dark:bg-gray-700 rounded" />
          <div className="h-3 w-20 bg-gray-300 dark:bg-gray-700 rounded" />
        </div>
        <div className="flex justify-between">
          <div className="flex flex-col gap-1">
            <div className="h-5 w-8 bg-gray-300 dark:bg-gray-700 rounded" />
            <div className="h-3 w-20 bg-gray-300 dark:bg-gray-700 rounded" />
          </div>
        </div>
        <div className="flex gap-2">
          <div className="h-6 w-20 bg-gray-300 dark:bg-gray-700 rounded-full" />
          <div className="h-6 w-20 bg-gray-300 dark:bg-gray-700 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default CommunityInfoSkeleton;
