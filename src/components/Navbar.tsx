"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export function Navbar() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    // Only show navbar once user scrolls past 50% of the viewport height (past the Hero text)
    if (latest > (typeof window !== "undefined" ? window.innerHeight * 0.5 : 500)) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center justify-between mix-blend-difference text-[#efede6] ${visible ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <div className="font-sans font-medium text-xl uppercase tracking-tighter">
        <Link href="/">SkillVerse.</Link>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        <Link href="#problem" className="hover:opacity-60 transition-opacity">
          Problem
        </Link>
        <Link href="#platform" className="hover:opacity-60 transition-opacity">
          Platform
        </Link>
        <Link href="#pricing" className="hover:opacity-60 transition-opacity">
          Pricing
        </Link>
      </div>
      <div>
        <button className="flex items-center gap-2 text-sm font-medium uppercase border border-[#efede6]/20 px-4 py-2 rounded-full hover:bg-[#efede6] hover:text-[#111] transition-all">
          Explore <ArrowRight size={16} />
        </button>
      </div>
    </motion.nav>
  );
}
