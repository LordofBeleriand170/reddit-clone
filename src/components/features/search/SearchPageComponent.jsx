"use client";

import React, { useRef, useState } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import SearchResults from "./SearchResults";

const SearchPageComponent = () => {
  const router = useRouter();
  const params = useParams();
  const options = useSearchParams();

  const postRef = useRef();
  const [openOption, setOpenOption] = useState(false);

  const search = options.get("q");
  const type = options.get("type") || "posts";
  const option = options.get("sort") || "best";

  const community = params?.type;
  const isUserScope = Boolean(params?.user);

  const handleTabChange = (newType) => {
    const targetUrl =
      !community && !isUserScope
        ? `/search?q=${search}&type=${newType}&sort=${option}`
        : `/${isUserScope ? "user" : "r"}/${community || params?.user}/search?q=${search}&type=${newType}&sort=${option}`;

    router.push(targetUrl);
  };

  const handleSortChange = (newSort) => {
    setOpenOption(false);
    const targetUrl =
      !community && !isUserScope
        ? `/search?q=${search}&type=${type}&sort=${newSort}`
        : `/${isUserScope ? "user" : "r"}/${community || params?.user}/search?q=${search}&type=${newSort}&sort=${option}`;

    router.push(targetUrl);
  };

  return (
    <div className="relative flex flex-col px-15 mt-10 flex-10">
      <section>
        <div className="flex gap-2 text-xs font-bold">
          <button
            onClick={() => handleTabChange("posts")}
            className={`cursor-pointer px-5 py-2 rounded-full ${
              type === "posts" ? "bg-gray-800" : ""
            }`}
          >
            Posts
          </button>

          {!community && (
            <button
              onClick={() => handleTabChange("communities")}
              className={`cursor-pointer px-5 py-2 rounded-full ${
                type === "communities" ? "bg-gray-800" : ""
              }`}
            >
              Communities
            </button>
          )}

          {!isUserScope && (
            <button
              onClick={() => handleTabChange("people")}
              className={`cursor-pointer px-5 py-2 rounded-full ${
                type === "people" ? "bg-gray-800" : ""
              }`}
            >
              People
            </button>
          )}

          <button
            onClick={() => handleTabChange("comments")}
            className={`cursor-pointer px-5 py-2 rounded-full ${
              type === "comments" ? "bg-gray-800" : ""
            }`}
          >
            Comments
          </button>

          <button
            onClick={() => handleTabChange("media")}
            className={`cursor-pointer px-5 py-2 rounded-full ${
              type === "media" ? "bg-gray-800" : ""
            }`}
          >
            Media
          </button>
        </div>

        <div className="flex items-center px-10 gap-2 mt-4">
          <label className="text-xs dark:text-white">Sort by:</label>
          <div ref={postRef} className="relative flex items-center">
            <span
              className="text-xs rounded-lg px-3 py-2 cursor-pointer border-gray-800 bg-gray-800"
              onClick={() => setOpenOption(!openOption)}
            >
              {option.charAt(0).toUpperCase() + option.substring(1)}
            </span>

            {openOption && (
              <div className="absolute z-50 top-8 bg-gray-900 border-gray-900 rounded-lg shadow-md">
                <div className="flex flex-col text-sm">
                  <span
                    className="py-2 px-4 cursor-pointer hover:bg-gray-900"
                    onClick={() => handleSortChange("best")}
                  >
                    Best
                  </span>
                  <span
                    className="py-2 px-4 cursor-pointer hover:bg-gray-900"
                    onClick={() => handleSortChange("top")}
                  >
                    Top
                  </span>
                  <span
                    className="py-2 px-4 cursor-pointer hover:bg-gray-900"
                    onClick={() => handleSortChange("new")}
                  >
                    New
                  </span>
                  <span
                    className="py-2 px-4 cursor-pointer hover:bg-gray-900"
                    onClick={() => handleSortChange("controversial")}
                  >
                    Controversial
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mt-5">
        <SearchResults type={type} />
      </section>
    </div>
  );
};

export default SearchPageComponent;
