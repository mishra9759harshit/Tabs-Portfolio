"use client";

import React, { useEffect } from "react";
import { useExpose } from "./ExposeContext";
import { LayoutGrid } from "lucide-react";
import HomeSection from "@/components/sections/HomeSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";
import WritingSection from "@/components/sections/WritingSection";
import LinksSection from "@/components/sections/LinksSection";
import EducationSection from "@/components/sections/EducationSection";
import { AuroraBackground } from "@/components/ui/aurora-background";
import Footer from "@/components/Footer";

export default function MainClientArea() {
  const { isExposed, setIsExposed, activeSection } = useExpose();

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isExposed) {
        setIsExposed(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isExposed, setIsExposed]);

  return (
    <AuroraBackground showRadialGradient className="min-h-screen">
      <main data-exposed={isExposed} className="relative bg-transparent dark:bg-transparent w-full">
        <HomeSection />
        <ProjectsSection />
        <WritingSection />
        <LinksSection />
        <EducationSection />
        <ContactSection />
      </main>

      <button
        className="launch-btn z-50 relative"
        onClick={() => setIsExposed(!isExposed)}
        aria-label="Toggle Expose view"
      >
        <LayoutGrid />
      </button>

      {/* Fake Nav representation from user's design */}
      <div className={`fake-nav ${isExposed ? "translate-y-0" : "-translate-y-full"}`} style={{ transition: 'translate 0.3s ease', translate: isExposed ? '0 0' : '0 -100%' }}>
        <ul>
          <li>
            <strong>Dr. Roma Saxena</strong>
          </li>
          {isExposed && <li>Select a section below or press Esc to return</li>}
        </ul>
      </div>

      <Footer />
    </AuroraBackground>
  );
}
