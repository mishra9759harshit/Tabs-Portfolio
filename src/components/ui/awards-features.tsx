"use client";
import React from "react";
import { LayoutGrid } from "@/components/ui/layout-grid";

export default function AwardsFeatures() {
  return (
    <div className="h-full py-10 w-full">
      <div className="px-8 mb-10 text-center">
        <h4 className="text-3xl font-medium tracking-tight text-black lg:text-5xl lg:leading-tight dark:text-white">
          Academic Milestones
        </h4>
        <p className="mt-4 text-sm font-normal text-neutral-500 lg:text-base dark:text-neutral-300 max-w-2xl mx-auto">
          A visual chronicle of prestigious recognitions, keynote highlights, and professional leadership roles.
        </p>
      </div>
      <div className="h-[80vh] w-full">
        <LayoutGrid cards={cards} />
      </div>
    </div>
  );
}

const MilestoneOne = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Keynote Highlight
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Keynote speaker at the Pre-PhD course work session, Department of Drawing, Bareilly College. Sharing insights with the next generation of researchers.
      </p>
    </div>
  );
};

const MilestoneTwo = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Academic Leadership
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Actively participating and contributing to various departmental functions and ceremonies, fostering a culture of academic excellence.
      </p>
    </div>
  );
};

const MilestoneThree = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Debate & Intellectual Growth
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Serving as a judge for the debate competition at the Medical Department, encouraging critical thinking and public speaking skills.
      </p>
    </div>
  );
};

const MilestoneFour = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Community Engagement
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Guest of Honor at the Fresher&apos;s Party, welcoming new scholars into the academic fraternity with warmth and inspiration.
      </p>
    </div>
  );
};

const cards = [
  {
    id: 1,
    content: <MilestoneOne />,
    className: "md:col-span-2",
    thumbnail: "/assets/hero.jpg",
  },
  {
    id: 2,
    content: <MilestoneTwo />,
    className: "col-span-1",
    thumbnail: "/assets/award.jpeg",
  },
  {
    id: 3,
    content: <MilestoneThree />,
    className: "col-span-1",
    thumbnail: "/assets/award1.jpeg",
  },
  {
    id: 4,
    content: <MilestoneFour />,
    className: "md:col-span-2",
    thumbnail: "/assets/award3.jpeg",
  },
];
