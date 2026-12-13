"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { X } from "lucide-react";
import { useCommunityStore } from "@/features/communityStore/communityStore";
import PageOne from "./communityModals/PageOne";
import PageTwo from "./communityModals/PageTwo";
import PageThree from "./communityModals/PageThree";
import PageFour from "./communityModals/PageFour";
import { supabase } from "@/libs/supabaseClient";

const CommunityCreateModal = ({ setModal }) => {
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(1);
  const [community, setCommunity] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState(null);
  const [banner, setBanner] = useState("");
  const [topics, setTopics] = useState([]);
  const [mature, setMature] = useState(false);
  const [type, setType] = useState("public");
  const [loading, setLoading] = useState(false);
  const [bannerName, setBannerName] = useState("");
  const [iconName, setIconName] = useState(null);

  const createCommunity = useCommunityStore((state) => state?.createCommunity);

  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const ensureFileOrBlob = async (imageInput, fallbackName) => {
    if (!imageInput) return null;
    if (imageInput instanceof File || imageInput instanceof Blob) {
      return imageInput;
    }
    if (typeof imageInput === "string") {
      const response = await fetch(imageInput);
      const blob = await response.blob();
      return new File([blob], fallbackName || "image", { type: blob.type });
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (step < 4) {
      setStep(step + 1);
      return;
    }

    setLoading(true);

    try {
      let iconPublicUrl =
        typeof icon === "string" &&
        !icon.startsWith("blob:") &&
        !icon.startsWith("/")
          ? icon
          : null;
      let bannerPublicUrl =
        typeof banner === "string" &&
        !banner.startsWith("blob:") &&
        !banner.startsWith("/")
          ? banner
          : null;

      if (!iconPublicUrl && icon) {
        const fileObj = await ensureFileOrBlob(icon, iconName);
        if (fileObj) {
          const fileExt = fileObj.name.split(".").pop();
          const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
          const filePath = `communityImages/${fileName}`;

          const { error: iconError } = await supabase.storage
            .from("pictures")
            .upload(filePath, fileObj);

          if (iconError) throw iconError;

          const { data: iconPublicData } = supabase.storage
            .from("pictures")
            .getPublicUrl(filePath);

          iconPublicUrl = iconPublicData.publicUrl;
        }
      }

      if (!bannerPublicUrl && banner) {
        const fileObj = await ensureFileOrBlob(banner, bannerName);
        if (fileObj) {
          const fileExt = fileObj.name.split(".").pop();
          const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
          const filePath = `communityBanners/${fileName}`;

          const { error: bannerError } = await supabase.storage
            .from("pictures")
            .upload(filePath, fileObj);

          if (bannerError) throw bannerError;

          const { data: bannerPublicData } = supabase.storage
            .from("pictures")
            .getPublicUrl(filePath);

          bannerPublicUrl = bannerPublicData.publicUrl;
        }
      }

      const communityData = {
        community,
        description,
        icon: iconPublicUrl,
        iconName,
        banner: bannerPublicUrl,
        bannerName,
        topics: topics.map((t) => ({ name: t })),
        mature,
        type,
      };

      let username = session?.user?.name;
      const res = await createCommunity(communityData, username);

      if (res?.success) {
        setModal(false);
        router.push(`/r/${community}`);
      }
    } catch (err) {
      console.error("Error uploading to Supabase:", err);
    } finally {
      setLoading(false);
    }
  };

  const prevStep = () => {
    if (step === 1) {
      setModal(false);
    } else {
      setStep(step - 1);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative w-full bg-white dark:bg-black dark:border-gray-700 max-w-2xl p-6 rounded-2xl shadow-2xl border overflow-y-auto max-h-[90vh] z-10">
        <div className="flex justify-between">
          <h2>
            {step === 1
              ? "Tell us about your community"
              : step === 2
                ? "Style your community"
                : step === 3
                  ? "Add topics"
                  : "What kind of community is this?"}
          </h2>
          <div className="flex items-center justify-between">
            <button
              type="button"
              className="rounded-full p-2 transition-colors cursor-pointer"
              onClick={() => setModal(false)}
            >
              <X size={20} />
            </button>
          </div>
        </div>
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          {step === 1 && (
            <PageOne
              community={community}
              setCommunity={setCommunity}
              description={description}
              setDescription={setDescription}
            />
          )}
          {step === 2 && (
            <PageTwo
              community={community}
              description={description}
              banner={banner}
              setBanner={setBanner}
              setBannerName={setBannerName}
              icon={icon}
              setIcon={setIcon}
              setIconName={setIconName}
            />
          )}
          {step === 3 && <PageThree topics={topics} setTopics={setTopics} />}
          {step === 4 && (
            <PageFour
              type={type}
              setType={setType}
              mature={mature}
              setMature={setMature}
            />
          )}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-[#27373d]">
            <div className="flex gap-1.5">
              {Array.from({ length: 4 }).map((_, i) => (
                <span
                  key={i}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    step === i + 1
                      ? "bg-orange-600"
                      : "bg-gray-300 dark:bg-gray-700"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                className="px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer"
                onClick={prevStep}
              >
                Cancel
              </button>
              {step === 4 ? (
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-full text-sm font-semibold bg-orange-600 hover:bg-orange-700 text-white transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? "Creating..." : "Create Community"}
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full text-sm font-semibold bg-orange-600 hover:bg-orange-700 text-white transition-colors cursor-pointer"
                >
                  Next
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
};

export default CommunityCreateModal;
