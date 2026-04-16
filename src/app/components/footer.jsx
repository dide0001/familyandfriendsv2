"use client";

import { useState } from "react";
import { AiOutlineHome } from "react-icons/ai";
import {
  MdOutlineStarBorder,
  MdChatBubbleOutline,
} from "react-icons/md";
import { CgProfile } from "react-icons/cg";

export default function Footer() {
  const [active, setActive] = useState("home");

  return (
    <footer className="fixed bottom-0 left-0 w-full bg-gray-200/80 backdrop-blur-md shadow-sm z-50 py-3 mt-4">
      <div className="max-w-screen-md mx-auto px-4 py-2">
        <nav className="flex justify-center items-center gap-10">
          <AiOutlineHome
            className={`text-2xl ${active === "home" ? "text-[#F2968F]" : "text-gray-500"}`}
            onClick={() => setActive("home")}
          />

          <MdOutlineStarBorder
            className={`text-2xl ${active === "favorites" ? "text-[#F2968F]" : "text-gray-500"}`}
            onClick={() => setActive("favorites")}
          />

          <MdChatBubbleOutline
            className={`text-2xl ${active === "chat" ? "text-[#F2968F]" : "text-gray-500"}`}
            onClick={() => setActive("chat")}
          />

          <CgProfile
            className={`text-2xl ${active === "profile" ? "text-[#F2968F]" : "text-gray-500"}`}
            onClick={() => setActive("profile")}
          />
        </nav>
      </div>
    </footer>
  );
}
