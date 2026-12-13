"use client";

import React, { useState } from "react";
import CategoryList from "../../Topics";
import { X } from "lucide-react";

const PageThree = ({ topics, setTopics }) => {
  const [filter, setFilter] = useState("");

  return (
    <>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Add up to 3 topics to help interested redditors find your community.
      </p>

      <input
        type="text"
        placeholder="Filter topics"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className={`w-full px-4 py-2.5 text-black dark:text-white rounded-full border text-sm outline-none transition-colors`}
      />

      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-gray-500">
          Topics {topics.length}/3
        </span>
        <div className="flex flex-wrap gap-2">
          {topics.map((topic, i) => (
            <div
              key={i}
              className={`flex items-center border-gray-500 dark:border-gray-500 gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold `}
            >
              <span>{topic}</span>
              <button
                type="button"
                onClick={() =>
                  setTopics((prev) => prev.filter((t) => t !== topic))
                }
                className="hover:text-red-500 transition-colors"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <CategoryList filter={filter} topics={topics} setTopics={setTopics} />
    </>
  );
};

export default PageThree;
