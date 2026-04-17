"use client";

import React from "react";
import { IconBrandLinkedin, IconWorld, IconMail } from "@tabler/icons-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-3 mt-auto border-t border-white/5 glassmorphism relative z-[60]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-2 text-center md:text-left">
        
        {/* Left Side: Developer Credit */}
        <div className="order-3 md:order-1">
          <p className="text-[10px] text-neutral-600 font-medium">
            Developed by{" "}
            <a
              href="https://whoisharshit.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-purple-400 transition-colors"
            >
              Harshit Mishra
            </a>
          </p>
        </div>

        {/* Center/Right: Socials & Main Copyright */}
        <div className="flex flex-col md:flex-row items-center gap-4 order-1 md:order-2">
          <div className="flex items-center gap-4 text-neutral-500">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
              aria-label="LinkedIn"
            >
              <IconBrandLinkedin size={14} />
            </a>
            <a
              href="https://scholar.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition-colors"
              aria-label="Google Scholar"
            >
              <IconWorld size={14} />
            </a>
            <a
              href="mailto:contact@example.com"
              className="hover:text-purple-400 transition-colors"
              aria-label="Email"
            >
              <IconMail size={14} />
            </a>
          </div>
          
          <p className="text-[10px] text-neutral-600 font-medium tracking-wide">
            © {currentYear}{" "}
            <a
              href="https://bitrolabs.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-blue-400 transition-colors"
            >
              Bitro Lab&apos;s
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
