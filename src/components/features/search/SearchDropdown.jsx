import React from "react";
import { Search } from "lucide-react";
import CommunityItem from "../community/CommunityItem";

const SearchDropdown = ({
  communitiesFound,
  searchOption,
  searchQuery,
  loading,
  onSearchSubmit,
  onSelectCommunity,
}) => {
  const hasQuery = searchQuery?.trim().length > 0;
  const hasCommunities =
    Array.isArray(communitiesFound) && communitiesFound.length > 0;

  if (!searchOption || (!hasQuery && !hasCommunities)) {
    return null;
  }

  return (
    <div className="absolute left-0 right-0 top-full flex flex-col overflow-hidden bg-white dark:bg-[#1A282D] border-x border-b border-gray-200 dark:border-[#344950] text-[#1A1A1B] dark:text-[#F2F4F5] rounded-b-2xl shadow-2xl z-[9999]">
      {hasCommunities && (
        <>
          <div className="px-4 pt-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Communities
          </div>
          <div className="flex flex-col py-1">
            {communitiesFound.slice(0, 5).map((community, i) => (
              <div
                key={community?._id || community?.id || i}
                className="px-4 py-2 transition-colors cursor-pointer hover:bg-gray-100 dark:hover:bg-[#223237]"
              >
                <CommunityItem community={community} location={"search"} />
              </div>
            ))}
          </div>
        </>
      )}

      {loading && !hasCommunities && (
        <div className="px-4 py-2.5 text-xs text-gray-500 dark:text-gray-400">
          Searching communities...
        </div>
      )}

      {hasQuery && (
        <button
          type="button"
          onClick={onSearchSubmit}
          className={`flex items-center gap-3 px-4 py-3 text-left text-sm hover:bg-gray-100 dark:hover:bg-[#223237] transition-colors cursor-pointer ${
            hasCommunities
              ? "border-t border-gray-100 dark:border-[#344950]"
              : ""
          }`}
        >
          <Search
            size={16}
            className="text-gray-500 dark:text-gray-400 shrink-0"
          />
          <span className="truncate">
            Search for{" "}
            <strong className="font-semibold">"{searchQuery.trim()}"</strong>
          </span>
        </button>
      )}
    </div>
  );
};

export default SearchDropdown;
