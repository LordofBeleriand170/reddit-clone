"use client";

import React, { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useSearchStore } from "@/features/searchStore/searchStore";
import PostSummary from "../post/PostSummary";
import PersonPreview from "../modals/PersonPreview";
import CommunitySearchPanel from "../community/CommunitySearchPanel";
import CommentComponent from "../comments/CommentComponent";

const SearchResults = ({ type }) => {
  const searchResult = useSearchStore((state) => state.searchResult);
  const communities = useSearchStore((state) => state.communities);
  const loading = useSearchStore((state) => state.loading);
  const search = useSearchStore((state) => state.search);

  const searchParams = useSearchParams();
  const searchQuery = searchParams?.get("q") || "";
  const typeQuery = searchParams.get("type") || type || "posts";
  const sortQuery = searchParams.get("sort") || "best";

  useEffect(() => {
    if (searchResult.length > 0 || communities.length > 0) return;

    const handleSearch = async () => {
      if (!searchQuery) return;
      try {
        await search(searchQuery, null, typeQuery, sortQuery);
      } catch (err) {
        console.log("ERR: ", err);
      }
    };

    handleSearch();
  }, [
    searchQuery,
    typeQuery,
    sortQuery,
    search,
    searchResult.length,
    communities.length,
  ]);

  if (loading) {
    return (
      <div className="py-8 text-sm text-gray-500 flex items-center justify-center">
        Loading results...
      </div>
    );
  }

  return (
    <div className="w-[60%] flex flex-col gap-5">
      {typeQuery === "posts" && (
        <div>
          {searchResult?.length > 0 ? (
            <>
              <h3 className="font-bold mb-3 dark:text-white">Posts</h3>
              <div className="flex flex-col gap-3">
                {searchResult.map((result, i) => (
                  <PostSummary key={result.id || i} post={result} />
                ))}
              </div>
            </>
          ) : (
            <div className="py-8 text-sm text-gray-500 bg-gray-50 dark:bg-gray-900/50 rounded-lg text-center border border-dashed border-gray-200 dark:border-gray-800">
              No posts found matching &quot;{searchQuery}&quot;
            </div>
          )}
        </div>
      )}

      {typeQuery === "communities" && (
        <div>
          {communities?.length > 0 ? (
            <CommunitySearchPanel />
          ) : (
            <div className="py-8 text-sm text-gray-500 bg-gray-50 dark:bg-gray-900/50 rounded-lg text-center border border-dashed border-gray-200 dark:border-gray-800">
              No communities found matching &quot;{searchQuery}&quot;
            </div>
          )}
        </div>
      )}

      {typeQuery === "people" && (
        <div>
          {searchResult?.length > 0 ? (
            <div className="flex flex-col gap-3">
              <h3 className="font-bold mb-1 dark:text-white">People</h3>
              {searchResult.map((result, i) => (
                <PersonPreview key={result.id || i} person={result} />
              ))}
            </div>
          ) : (
            <div className="py-8 text-sm text-gray-500 rounded-lg text-center border border-gray-200 dark:border-gray-800">
              No people found matching &quot;{searchQuery}&quot;
            </div>
          )}
        </div>
      )}

      {typeQuery === "comments" && (
        <div>
          {searchResult?.length > 0 ? (
            <div className="flex flex-col gap-3">
              <h3 className="font-bold mb-1 dark:text-white">Comments</h3>
              {searchResult.map((result, i) => (
                <CommentComponent key={result.id || i} comment={result} />
              ))}
            </div>
          ) : (
            <div className="py-8 text-sm text-gray-500 bg-gray-50 dark:bg-gray-900/50 rounded-lg text-center border border-dashed border-gray-200 dark:border-gray-800">
              No comments found matching &quot;{searchQuery}&quot;
            </div>
          )}
        </div>
      )}

      {typeQuery === "media" && (
        <div>
          {searchResult?.length > 0 ? (
            <div className="flex flex-col gap-3">
              <h3 className="font-bold mb-1 dark:text-white">Media</h3>
              {searchResult.map((result, i) => (
                <PostSummary key={result.id || i} post={result} />
              ))}
            </div>
          ) : (
            <div className="py-8 text-sm text-gray-500 bg-gray-50 dark:bg-gray-900/50 rounded-lg text-center border border-dashed border-gray-200 dark:border-gray-800">
              No media found matching &quot;{searchQuery}&quot;
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
