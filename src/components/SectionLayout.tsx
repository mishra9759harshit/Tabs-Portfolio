"use client";

import React from "react";
import { useExpose } from "./ExposeContext";
import { cn } from "@/lib/utils";
import { DottedGlowBackground } from "./ui/dotted-glow-background";

interface SectionLayoutProps {
  id: "home" | "projects" | "writing" | "links" | "contact" | "education" | "awards";
  children: React.ReactNode;
  backgroundVariant?: 'glass' | 'dotted';
}

export default function SectionLayout({ id, children, backgroundVariant = 'glass' }: SectionLayoutProps) {
  const { isExposed, activeSection, setActiveSection, setIsExposed } = useExpose();

  const isCurrent = activeSection === id;

  const handleClick = () => {
    if (isExposed) {
      setActiveSection(id);
      setIsExposed(false);
    }
  };

  return (
    <section 
      id={id} 
      data-current={isCurrent && !isExposed} 
      onClick={handleClick}
    >
      <div className={cn(
        "section__content",
        backgroundVariant === 'dotted' && "section__content--dotted"
      )}>
        {backgroundVariant === 'dotted' && (
          <DottedGlowBackground 
            className="opacity-40"
            gap={14}
            radius={1.5}
            colorDarkVar="--color-neutral-800"
            glowColorDarkVar="--color-sky-800"
            speedMax={1.5}
          />
        )}
        <div className="section__header">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div style={{ flex: 1, padding: "2rem 0", height: '100%', position: 'relative', zIndex: 10 }}>
          {children}
        </div>
      </div>
    </section>
  );
}
