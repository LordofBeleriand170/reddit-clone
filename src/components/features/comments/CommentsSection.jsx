import { useSession } from "next-auth/react";
import React, { useRef, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import CommentComponent from "./CommentComponent";
import { useCommentStore } from "@/features/commentStore/commentStore";
import ReplyComponent from "./ReplyComponent";


const CommentsSection = ({ comments, op }) => {
  const [openComment, setOpenComment] = useState();
  const [reply, setReply] = useState("");
  const [search, setSearch] = useState("");
  const [option, setOption] = useState("Best");
  const [openOption, setOpenOption] = useState(false);
  const { data: session, status } = useSession();

  const postReply = useCommentStore((state) => state.postReply);

  const router = useRouter();
  const params = useParams();
  const postRef = useRef();
  const options = useSearchParams();
  let currentOption = options.get("sort");

  const handleSubmit = async (comment) => {
    if (reply === "") {
      return;
    }

    const username = session?.user?.name;
    const commentId = comment?.id;

    try {
      await postReply(reply, username, commentId);
      setReply("");
      setOpenComment(false);
    } catch (err) {
      console.log(err);
    }
  };

  const goTo = (opt) => {
    setOpenOption(false);
    router.push(
      `/r/${params?.type}/comments/${params?.id}/${params?.title}/?sort=${opt}`,
    );
  };

  return (
    <div>
      <div className="flex items-center gap-2">
        <label id="button" className="text-xs">
          Sort by:
        </label>
        <div ref={postRef} className="relative flex items-center">
          <span
            id="postOption"
            className="text-xs rounded-lg px-3 py-2 cursor-pointer"
            onClick={(e) => {
              setOpenOption(!openOption);
            }}
          >
            {currentOption?.charAt(0)?.toUpperCase() +
              currentOption?.substring(1, currentOption.length) || "Best"}
          </span>

          {openOption && (
            <div className="absolute z-50   top-8 ">
              <div className="flex flex-col rounded-lg text-sm shadow-[0_6px_12px_2px_rgba(0,0,0,0.25)]">
                <span
                  id="postOption"
                  className={`py-4 px-4 cursor-pointer`}
                  onClick={() => {
                    setOption("Best");
                    goTo("best");
                    setOpenOption(false);
                  }}
                >
                  Best
                </span>
                <span
                  id="postOption"
                  className="py-4 px-4 cursor-pointer"
                  onClick={() => {
                    setOption("Top");
                    goTo("top");
                    setOpenOption(false);
                  }}
                >
                  Top
                </span>
                <span
                  id="postOption"
                  className="py-4 px-4 cursor-pointer"
                  onClick={() => {
                    setOption("New");
                    goTo("new");
                    setOpenOption(false);
                  }}
                >
                  New
                </span>

                <option value="controversial">Controversial</option>
              </div>
            </div>
          )}
          <input
            type="search"
            placeholder="Search Comments"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-3xl outline-none text-sm border dark:text-gray-500 border-gray-200 px-4 py-2"
          />
        </div>
      </div>
      {comments &&
        comments
          ?.filter((comment) =>
            comment?.text?.toLowerCase().trim().includes(search.toLowerCase()),
          )
          ?.sort((a, b) => {
            if (currentOption === "new") {
              return new Date(b.createdAt) - new Date(a.createdAt);
            }

            if (currentOption === "top") {
              const scoreA = a.upvotedBy.length - a.downvotedBy.length;
              const scoreB = b.upvotedBy.length - b.downvotedBy.length;
              return scoreB - scoreA;
            }

            return 0;
          })
          ?.map((comment, i) => (
            <div key={i} className="flex flex-col py-2">
              <CommentComponent
                comment={comment}
                op={op}
                setOpenComment={setOpenComment}
              />
              {openComment == comment?.id && (
                <form
                  id="communityButton"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit(comment);
                  }}
                  className="bg-[#1a1a1b] border border-[#343536] rounded-xl w-full overflow-hidden focus-within:border-[#818384]"
                >
                  <textarea
                    className="w-full bg-transparent text-gray-100 placeholder-gray-500 text-sm outline-none px-4 pt-3 pb-2 min-h-[80px] resize-y"
                    rows="2"
                    placeholder="What are your thoughts?"
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                  ></textarea>

                  <div className="flex justify-end items-center gap-2 px-3 py-2 bg-white dark:bg-[#1a1a1b] border-t border-gray-300 dark:border-[#343536]/40">
                    <button
                      type="button"
                      className="rounded-full hover:bg-gray-200 dark:hover:bg-gray-900 text-gray-400 hover:text-white border border-gray-300 dark:border-gray-600 text-xs font-semibold px-4 py-1.5 cursor-pointer"
                      onClick={() => {
                        if (openComment === undefined)
                          setOpenComment(comment?.id);
                        else setOpenComment(undefined);
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={!reply.trim()}
                      className="rounded-full bg-[#0079D3] hover:bg-[#1484D6] disabled:opacity-40 disabled:hover:bg-[#0079D3] text-white text-xs font-semibold px-4 py-1.5 cursor-pointer"
                    >
                      Comment
                    </button>
                  </div>
                </form>
              )}
              <div className="flex flex-col gap-2">
                {comment?.replies
                  ?.filter((reply) =>
                    reply?.text
                      ?.toLowerCase()
                      .trim()
                      .includes(search.toLowerCase()),
                  )
                  .map((reply, i) => (
                    <div key={i}>
                      <ReplyComponent reply={reply} op={op} />
                    </div>
                  ))}
              </div>
            </div>
          ))}
    </div>
  );
};

export default CommentsSection;
