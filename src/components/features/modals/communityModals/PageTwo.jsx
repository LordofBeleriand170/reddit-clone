"use client";
import Image from "next/image";
import React, { useState } from "react";

const PageTwo = ({
  community,
  description,
  banner,
  setBanner,
  setBannerName,
  icon,
  setIcon,
  setIconName,
}) => {
  const [bannerPreview, setBannerPreview] = useState(
    typeof banner === "string" ? banner : null,
  );
  const [iconPreview, setIconPreview] = useState(
    typeof icon === "string" ? icon : null,
  );

  const handleFileChange = (file, fileType) => {
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);

    if (fileType === "banner") {
      setBanner(file);
      setBannerName(file.name);
      setBannerPreview(previewUrl);
    }

    if (fileType === "icon") {
      setIcon(file);
      setIconName(file.name);
      setIconPreview(previewUrl);
    }
  };

  return (
    <>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Adding visual flair catches new members' attention and establishes your
        community's culture.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2 p-3 rounded-xl border">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Banner image
            </span>
            <input
              type="file"
              accept="image/*"
              className="text-xs text-black dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-orange-50 file:text-orange-600 hover:file:bg-orange-100 cursor-pointer"
              onChange={(e) =>
                handleFileChange(e.target.files?.[0] || null, "banner")
              }
            />
          </div>

          <div className="flex flex-col gap-2 p-3 rounded-xl border">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Icon image
            </span>
            <input
              type="file"
              accept="image/*"
              className="text-xs text-black dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-orange-50 file:text-orange-600 hover:file:bg-orange-100 cursor-pointer"
              onChange={(e) =>
                handleFileChange(e.target.files?.[0] || null, "icon")
              }
            />
          </div>
        </div>

        <div className="rounded-xl border overflow-hidden flex flex-col">
          <div
            className="h-24 bg-cover bg-center relative"
            style={{
              backgroundImage: bannerPreview ? `url(${bannerPreview})` : "none",
            }}
          >
            {!bannerPreview && (
              <div className="absolute inset-0 bg-orange-600 opacity-80" />
            )}
          </div>
          <div className="p-4 relative -mt-8 flex flex-col gap-2">
            <div className="w-12 h-12 relative rounded-full border-2 border-white dark:border-[#0b1416] bg-orange-600 overflow-hidden shadow-md flex items-center justify-center text-white font-bold">
              {iconPreview ? (
                <Image
                  src={iconPreview}
                  alt="Icon"
                  fill
                  className="object-cover"
                />
              ) : (
                "r/"
              )}
            </div>
            <h3 className="font-bold text-sm text-black dark:text-white">
              r/{community}
            </h3>
            <p className="text-xs text-gray-500 line-clamp-2">{description}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default PageTwo;
