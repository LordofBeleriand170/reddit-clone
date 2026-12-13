"use client";

import React from "react";

const PageFour = ({ type, setType, mature, setMature }) => {
  return (
    <>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Decide who can view and contribute in your community. Only public
        communities show up in search.
      </p>

      <div className="flex flex-col gap-3">
        {[
          {
            id: "public",
            title: "Public",
            desc: "Anyone can view, post, and comment to this community",
          },
          {
            id: "restricted",
            title: "Restricted",
            desc: "Anyone can view, but only approved users can contribute",
          },
          {
            id: "private",
            title: "Private",
            desc: "Only approved users can view and contribute",
          },
        ].map((item) => (
          <div
            key={item.id}
            onClick={() => setType(item.id)}
            className={`flex items-center bg-white dark:bg-black justify-between p-4 rounded-xl border cursor-pointer transition-colors ${
              type === item.id
                ? " border-orange-500"
                : " border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900"
            }`}
          >
            <div className="flex flex-col">
              <span className="font-semibold text-sm">{item.title}</span>
              <span className="text-xs text-gray-500">{item.desc}</span>
            </div>
            <input
              type="radio"
              name="communityType"
              checked={type === item.id}
              onChange={() => setType(item.id)}
              className="cursor-pointer accent-orange-600"
            />
          </div>
        ))}

        <div className="flex items-center justify-between p-4 rounded-xl border transition-colors">
          <div className="flex flex-col">
            <span className="font-semibold text-sm">Mature (18+)</span>
            <span className="text-xs text-gray-500">
              Users must be over 18 to view and contribute
            </span>
          </div>
          <div
            onClick={() => setMature(!mature)}
            className={`w-12 h-6 flex items-center rounded-full p-0.5 cursor-pointer transition-colors ${
              mature ? "bg-orange-600" : "bg-gray-300 dark:bg-gray-700"
            }`}
          >
            <div
              className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${
                mature ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default PageFour;
