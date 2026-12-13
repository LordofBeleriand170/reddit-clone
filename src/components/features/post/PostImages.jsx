"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState } from "react";

const PostImages = ({ post }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const MAX_DOTS = 4;

  const total = post.images.length;

  const start =
    total <= MAX_DOTS
      ? 0
      : Math.min(
          Math.max(currentIndex - Math.floor(MAX_DOTS / 2), 0),
          total - MAX_DOTS,
        );

  const visibleDots = post.images.slice(start, start + MAX_DOTS);
  return (
    <div
      id="postImages"
      className="relative h-120 w-full cursor-pointer  flex flex-col gap-6 justify-center items-center rounded-2xl border border-gray-300"
    >
      {post?.images?.length > 0 && (
        <div className="relative h-120 w-full overflow-hidden rounded-xl">
          <div
            className="flex h-full transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {post.images.map((img, i) => (
              <div
                key={i}
                className="relative min-w-full h-full flex items-center justify-center overflow-hidden"
              >
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: img?.image ? `url(${img.image})` : "",
                    backgroundSize: "40000%",
                    backgroundPosition: "center",
                    filter: "blur(100px)",
                    transform: "scale(1.1)",
                  }}
                />

                <img
                  src={img.image}
                  alt={img.imageName}
                  className="relative z-10 h-full w-full object-contain shadow"
                />
              </div>
            ))}
          </div>

          {post.images.length > 1 && (
            <button
              id="imageSlideButton"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10
                   bg-white/80 border p-1 rounded-full cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setCurrentIndex((prev) =>
                  prev === 0 ? post.images.length - 1 : prev - 1,
                );
              }}
            >
              <ChevronLeft />
            </button>
          )}

          {post.images.length > 1 && (
            <button
              id="imageSlideButton"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10
                   bg-white/80 border p-1 rounded-full cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setCurrentIndex((prev) =>
                  prev === post.images.length - 1 ? 0 : prev + 1,
                );
              }}
            >
              <ChevronRight />
            </button>
          )}

          {post.images.length > 1 && (
            <div className="flex justify-center">
              <div className="absolute bottom-2 px-1 py-1 rounded-full bg-black/50 flex justify-center">
                {post?.images?.length > 1 &&
                  post.images.map((_, i) => (
                    <div
                      key={i}
                      onClick={() => setCurrentIndex(i)}
                      className={`w-2 h-2 rounded-full mx-1 cursor-pointer ${
                        i === currentIndex ? "bg-white" : "bg-gray-500"
                      }`}
                    />
                  ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PostImages;
