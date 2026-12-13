"use client";

import { useCommentStore } from "@/features/commentStore/commentStore";
import { useSession } from "next-auth/react";
import React, { useState } from "react";

const CommentForm = ({ openComment, setOpenComment, post }) => {
  const [comment, setComment] = useState("");
  const { data: session } = useSession();
  const postComment = useCommentStore((state) => state.postComment);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (comment.trim() === "") {
      return;
    }

    let username = session?.user?.name;

    try {
      await postComment(comment, username, post);
      setComment("");
      setOpenComment(false);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.stopPropagation();
        handleSubmit(e);
      }}
      id="commentForm"
      className="bg-white dark:bg-[#1a1a1b] border border-[#343536] rounded-xl w-full overflow-hidden focus-within:border-[#818384]"
    >
      <textarea
        className="w-full bg-transparent text-gray-100 placeholder-gray-500 text-sm outline-none px-4 pt-3 pb-2 min-h-[90px] resize-y"
        rows="3"
        placeholder="What are your thoughts?"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      ></textarea>

      <div className="flex justify-end items-center gap-2 px-3 py-2 bg-white dark:bg-[#1a1a1b] border-t border-[#343536]/40">
        <button
          type="button"
          id="cancelButton"
          className="rounded-full hover:bg-[#272729] text-gray-400 hover:text-white text-xs font-semibold px-4 py-1.5 cursor-pointer"
          onClick={() => {
            setOpenComment(false);
          }}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!comment.trim()}
          className="rounded-full bg-[#D93900] hover:bg-[#b83100] disabled:opacity-40 disabled:hover:bg-[#D93900] text-white text-xs font-semibold px-4 py-1.5 cursor-pointer"
        >
          Comment
        </button>
      </div>
    </form>
  );
};

export default CommentForm;
