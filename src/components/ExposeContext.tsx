"use client";
import React, { createContext, useContext, useState } from "react";

type SectionId = "home" | "projects" | "writing" | "links" | "contact" | "education" | "awards";

interface ExposeContextType {
  isExposed: boolean;
  setIsExposed: (val: boolean) => void;
  activeSection: SectionId;
  setActiveSection: (id: SectionId) => void;
}

const ExposeContext = createContext<ExposeContextType | undefined>(undefined);

export function ExposeProvider({ children }: { children: React.ReactNode }) {
  const [isExposed, setIsExposed] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  return (
    <ExposeContext.Provider value={{ isExposed, setIsExposed, activeSection, setActiveSection }}>
      {children}
    </ExposeContext.Provider>
  );
}

export function useExpose() {
  const context = useContext(ExposeContext);
  if (!context) throw new Error("useExpose must be used within ExposeProvider");
  return context;
}
