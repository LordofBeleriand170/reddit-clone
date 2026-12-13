"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  Image as ImageIcon,
  Link as LinkIcon,
  FileText,
  BarChart2,
  HelpCircle,
  X,
  Plus,
} from "lucide-react";
import { useCommunityStore } from "@/features/communityStore/communityStore";
import { supabase } from "@/libs/supabaseClient";

const PostForm = () => {
  const params = useParams();
  const searchParams = useSearchParams();
  const activeType = searchParams.get("type")?.toUpperCase() || "TEXT";
  const router = useRouter();
  const createPost = useCommunityStore((state) => state.createPost);

  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";

  const community = params.type;

  const tabs = [
    { type: "TEXT", label: "Text", icon: FileText },
    { type: "IMAGES", label: "Images", icon: ImageIcon },
    { type: "LINK", label: "Link", icon: LinkIcon },
    { type: "POLL", label: "Poll", icon: BarChart2 },
    { type: "AMA", label: "Ama", icon: HelpCircle },
  ];

  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [images, setImages] = useState([]);
  const [text, setText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleFileChange = async (file) => {
    if (!file) return;

    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `postImages/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("pictures")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: publicData } = supabase.storage
        .from("pictures")
        .getPublicUrl(filePath);

      const path = publicData.publicUrl;

      setImages((prev) => [...prev, { path, name: file.name }]);
    } catch (err) {
      console.error(err);
      alert("File upload failed. Try again.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    let created = new Date();

    let postData = {
      username: session?.user?.name,
      community: params.type,
      title: title,
      link: link,
      images: images,
      text: text,
      created: created,
      type: activeType?.toLowerCase(),
    };

    try {
      const data = await createPost(postData);

      if (data) {
        router.push(`/r/${params.type}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const isDisabled = (type) => {
    if (type === "TEXT") {
      return title.trim() === "" || text.trim() === "";
    } else if (type === "LINK") {
      return title.trim() === "" || link.trim() === "";
    } else if (type === "IMAGES") {
      return title.trim() === "" || images.length === 0;
    }
    return title.trim() === "";
  };

  return (
    <div className="w-full max-w-[740px] mx-auto py-6 ">
      <div
        className={`rounded-2xl border p-6 shadow-sm border-gray-300 dark:border-gray-800`}
      >
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-100 dark:border-[#27373d]">
          <h2 className="text-xl font-bold tracking-tight">Create Post</h2>
          <button
            type="button"
            className="text-xs font-semibold text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            Drafts
          </button>
        </div>

        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <div>
            {community ? (
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border border-gray-300`}
              >
                <span>r/{community}</span>
              </div>
            ) : (
              <input
                type="text"
                placeholder="Select a Community"
                className={`w-full sm:w-80 px-4 py-2.5 rounded-full border text-sm outline-none`}
              />
            )}
          </div>

          <div className="flex border-b border-gray-100 dark:border-[#27373d] gap-2 overflow-x-auto">
            {tabs.map(({ type, label, icon: Icon }) => (
              <Link
                key={type}
                href={`/r/${community}/submit/?type=${type}`}
                className={`flex items-center gap-2 pb-3 px-4 font-semibold text-sm relative whitespace-nowrap ${
                  activeType === type &&
                  "text-orange-600 border-b-2 border-orange-600"
                }`}
              >
                <Icon size={16} />
                <span>{label}</span>
              </Link>
            ))}
          </div>

          <div
            className={`flex flex-col border rounded-xl p-3  border-gray-300 dark:border-gray-800`}
          >
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                Title *
              </span>
              <span className="text-xs text-gray-500">{title.length}/300</span>
            </div>
            <input
              type="text"
              maxLength={300}
              placeholder="Title"
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              className="w-full bg-transparent text-sm outline-none font-medium"
            />
          </div>

          {activeType === "IMAGES" && (
            <div
              className={`relative w-full min-h-[220px] p-6 flex flex-col gap-4 justify-center items-center rounded-xl border border-dashed border-gray-300 dark:border-gray-800`}
            >
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  handleFileChange(file);
                }}
                className="text-xs file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-orange-50 file:text-orange-600 hover:file:bg-orange-100 cursor-pointer"
              />

              {images.length > 0 && (
                <div className="relative w-full max-w-md">
                  <img
                    src={images[currentIndex]?.path}
                    alt={images[currentIndex]?.name}
                    className="w-full h-64 object-cover rounded-xl shadow-md"
                  />

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black text-white px-2.5 py-1 rounded-full text-xs"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentIndex((prev) =>
                            prev === 0 ? images.length - 1 : prev - 1,
                          );
                        }}
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black text-white px-2.5 py-1 rounded-full text-xs"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentIndex((prev) =>
                            prev === images.length - 1 ? 0 : prev + 1,
                          );
                        }}
                      >
                        ›
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white text-xs px-2.5 py-1 rounded-full"
                    onClick={(e) => {
                      e.preventDefault();
                      setImages((prev) => {
                        const newImages = prev.filter(
                          (_, i) => i !== currentIndex,
                        );
                        setCurrentIndex((prevIndex) =>
                          prevIndex >= newImages.length
                            ? Math.max(0, newImages.length - 1)
                            : prevIndex,
                        );
                        return newImages;
                      });
                    }}
                  >
                    Delete
                  </button>

                  <div className="flex justify-center mt-3 gap-1.5">
                    {images.map((_, i) => (
                      <div
                        key={i}
                        onClick={() => setCurrentIndex(i)}
                        className={`w-2 h-2 rounded-full cursor-pointer ${
                          i === currentIndex ? "bg-orange-600" : "bg-gray-400"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {images.length === 0 && (
                <p className="text-xs text-gray-500 font-medium">
                  Drag and drop images or click to upload
                </p>
              )}
            </div>
          )}

          {activeType === "LINK" && (
            <div
              className={`flex flex-col border rounded-xl p-3 border-gray-300 dark:border-gray-800 `}
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                URL *
              </span>
              <input
                type="url"
                placeholder="https://url.com"
                onChange={(e) => setLink(e.target.value)}
                value={link}
                className="w-full bg-transparent text-sm outline-none font-medium"
              />
            </div>
          )}

          <div
            className={`flex flex-col border rounded-xl overflow-hidden  border-gray-300 dark:border-gray-800`}
          >
            <div className="px-3 pt-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Body (optional)
            </div>
            <textarea
              rows="6"
              className="w-full bg-transparent outline-none px-3 py-2 resize-none text-sm font-medium"
              placeholder="Text (optional)"
              onChange={(e) => setText(e.target.value)}
              value={text}
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-[#27373d]">
            <button
              type="button"
              className={`px-5 py-2 rounded-full text-sm font-semibold`}
            >
              Save Draft
            </button>
            <button
              type="submit"
              disabled={isDisabled(activeType)}
              className={`px-6 py-2 rounded-full text-sm font-semibold cursor-pointer ${
                isDisabled(activeType)
                  ? "bg-gray-300 dark:bg-gray-800 text-gray-500 cursor-not-allowed opacity-60"
                  : "bg-orange-600 hover:bg-orange-700 text-white"
              }`}
            >
              Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostForm;
