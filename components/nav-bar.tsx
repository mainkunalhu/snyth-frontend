"use client";

import { useState } from "react";
import Link from "next/link";
import CustomLogo from "./logo";
import { Github, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const linkClasses =
    "transition-colors hover:text-white text-zinc-400 font-medium text-sm";

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-white/10  backdrop-blur-xl    font-mono">
        <div className="flex h-14 max-w-6xl mx-auto items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center space-x-2">
              <CustomLogo size={24} />
              <span className="font-bold text-white">SNYTH</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className={linkClasses}>
                Components
              </Link>
              <Link href="/" className={linkClasses}>
                Contact Us
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4">
              <Link
                href="https://github.com/kunal-fushiguro"
                target="_blank"
                className="text-zinc-400 hover:text-white transition-colors"
              >
                <Github size={20} />
              </Link>
              <Link
                href="/"
                className="inline-flex h-8 items-center justify-center rounded-full bg-primary px-4 text-sm font-medium text-white shadow transition-colors hover:bg-primary/85 hover:text-white/85"
              >
                Get Started
              </Link>
            </div>

            <button
              onClick={toggleMenu}
              className="md:hidden text-zinc-400 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile  */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden fixed top-14 left-0 w-full border-b border-white/10 overflow-hidden z-40 backdrop-blur-xl font-mono"
          >
            <div className="flex flex-col p-6 space-y-4">
              <Link
                href="/"
                onClick={toggleMenu}
                className="text-zinc-400 hover:text-white text-lg font-medium"
              >
                Components
              </Link>
              <Link
                href="/"
                onClick={toggleMenu}
                className="text-zinc-400 hover:text-white text-lg font-medium"
              >
                Contact Us
              </Link>
              <Link
                href="/"
                onClick={toggleMenu}
                className="text-zinc-400 hover:text-white text-lg font-medium"
              >
                Github
              </Link>

              <div className="pt-4">
                <Link
                  href="/"
                  onClick={toggleMenu}
                  className="flex w-full items-center justify-center rounded-full bg-primary h-10 text-base font-medium text-white hover:bg-zinc-200"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
