import React from "react";
import SectionLayout from "../SectionLayout";
import Image from "next/image";
import { SparklesCore } from "@/components/ui/sparkles";
import { Scales } from "@/components/ui/scales";
import { EncryptedText } from "@/components/ui/encrypted-text";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";

export default function HomeSection() {
  return (
    <SectionLayout id="home">
      <div className="h-full w-full flex flex-col items-center justify-center overflow-hidden rounded-[1rem] relative z-10 pt-20">

        <div className="relative z-20 flex flex-col items-center">
          {/* Wrapped Profile Image with Highlighted Scales */}
          <div className="relative mx-auto flex w-full items-center justify-center overflow-hidden py-10 md:py-20 mb-[-2rem]">
            <div className="relative h-48 w-44 rounded-lg bg-gray-100 dark:bg-neutral-800/50 group">
              {/* Highlighted Scales with Colors */}
              <div className="absolute -inset-y-[30%] -left-6 h-[160%] w-6 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                <Scales size={6} className="rounded-lg" color="var(--color-indigo-500)" />
              </div>
              <div className="absolute -inset-y-[30%] -right-6 h-[160%] w-6 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                <Scales size={6} className="rounded-lg" color="var(--color-indigo-500)" />
              </div>
              <div className="absolute -inset-x-[30%] -top-6 h-6 w-[160%] opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                <Scales size={6} className="rounded-lg" color="var(--color-sky-500)" />
              </div>
              <div className="absolute -inset-x-[30%] -bottom-6 h-6 w-[160%] opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                <Scales size={6} className="rounded-lg" color="var(--color-sky-500)" />
              </div>
              
              {/* Image Container with Glow */}
              <div className="relative z-10 h-full w-full overflow-hidden rounded-xl bg-white shadow-2xl ring-2 ring-indigo-500/20 shadow-indigo-500/10 dark:bg-neutral-900 dark:ring-indigo-400/30">
                <Image 
                  src="/assets/profile.jpeg" 
                  alt="Dr. Roma Mam" 
                  width={180} 
                  height={180} 
                  className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  priority
                />
              </div>
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold max-w-7xl mx-auto text-center relative z-20 py-4 dark:text-white text-black tracking-tight">
            Dr. Roma Saxena <br /> <span className="text-3xl md:text-5xl font-light tracking-wide mt-2 text-neutral-600 dark:text-neutral-400">Associate Professor</span>
          </h2>

          <EncryptedText
            text="Dedicated educator & researcher specializing in AI, WSN, and IoT."
            className="block max-w-2xl mx-auto text-lg md:text-xl mt-4 mb-8 font-medium z-20 relative"
            encryptedClassName="text-neutral-500"
            revealedClassName="dark:text-neutral-300 text-neutral-700"
            revealDelayMs={30}
          />

          <p style={{ opacity: 0.8 }} className="dark:text-neutral-400 text-neutral-600 font-medium z-20 relative">
            <em>Click the grid icon below to explore the portfolio sections!</em>
          </p>
        </div>

        {/* Background Ripple Effect */}
        <div className="absolute inset-0 z-0">
          <BackgroundRippleEffect rows={15} cols={35} cellSize={50} />
        </div>

        {/* Sparkles Background Effect replacing the collision beams */}
        <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-end z-[1]">
          <div className="w-[40rem] h-40 relative mt-auto">
            {/* Gradients */}
            <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
            <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
            <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
            <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />

            {/* Core component */}
            <SparklesCore
              background="transparent"
              minSize={0.4}
              maxSize={1}
              particleDensity={1200}
              className="w-full h-full"
              particleColor="#8b5cf6"
            />

            {/* Radial Gradient to prevent sharp edges */}
            <div className="absolute inset-0 w-full h-full bg-[var(--section-bg-odd)] [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>
          </div>
        </div>

      </div>
    </SectionLayout>
  );
}
