import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/[0.1] backdrop-blur-md">
      <div className="max-w-7xl mx-auto relative border-x border-white/[0.1]">
        <div className="flex items-center justify-between py-6 px-8 md:px-16">
          <Link
            href="#home"
            className="text-2xl italic font-light tracking-tighter hover:text-zinc-400 transition-colors relative z-10"
          >
            JB
          </Link>

          <div className="hidden sm:flex gap-10 font-mono text-[10px] uppercase tracking-[0.3em] font-medium text-zinc-400 relative z-10">
            <Link href="#home" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link href="#about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link
              href="#projects"
              className="hover:text-white transition-colors"
            >
              Projects
            </Link>
            <Link
              href="#contact"
              className="hover:text-white transition-colors"
            >
              Contact
            </Link>
          </div>

          <button className="sm:hidden p-2 text-white relative z-10">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 8h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
