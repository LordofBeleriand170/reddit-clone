import React from "react";
import Link from "next/link";
import { User as UserIcon } from "lucide-react";
import Image from "next/image";

const PersonPreview = ({ person }) => {
  if (!person) return null;

  const username = person?.name || "Anonymous";
  const userImage = person?.image;

  return (
    <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:border-gray-300 transition">
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center shrink-0">
          {userImage ? (
            <Image
              src={userImage}
              alt={username}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-orange-400 to-amber-500 flex items-center justify-center text-white font-bold text-sm">
              {username.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        <div>
          <span className="font-semibold text-gray-900 text-sm block">
            u/{username}
          </span>
          <span className="text-xs text-gray-500">
            {person?.email ? person.email : "Reddit User"}
          </span>
        </div>
      </div>

      <Link
        href={`/user/${username}`}
        className="px-4 py-1.5 text-xs font-semibold text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-full transition"
      >
        View Profile
      </Link>
    </div>
  );
};

export default PersonPreview;
