"use client";

import React from "react";
import SectionLayout from "../SectionLayout";
import { Timeline } from "@/components/ui/timeline";
import { GraduationCap, Award, BookOpen, School, BrainCircuit, ShieldCheck } from "lucide-react";

export default function EducationSection() {
  const data = [
    {
      title: "2025",
      content: (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="text-blue-500" size={24} />
            <h4 className="text-xl md:text-2xl font-bold dark:text-white">Doctor of Philosophy (Ph.D.)</h4>
          </div>
          <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base mb-4 font-medium italic">
            "Multi-Objective Optimized Routing Scheme for Wireless Sensor Networks"
          </p>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base leading-relaxed">
            Awarded on March 3, 2025, by <strong>M.J.P. Rohilkhand University (MJPRU), Bareilly</strong>. This research contributes to energy-efficient data transmission and network longevity in intelligent sensing environments.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs font-semibold text-blue-400">WSN Architecture</span>
            <span className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-xs font-semibold text-purple-400">Optimization Models</span>
          </div>
        </div>
      ),
    },
    {
      title: "2023 - 2024",
      content: (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <BrainCircuit className="text-purple-500" size={24} />
            <h4 className="text-xl md:text-2xl font-bold dark:text-white">Professional Certifications & FDPs</h4>
          </div>
          <div className="space-y-6">
            <div>
              <p className="font-bold text-neutral-800 dark:text-neutral-200">ML & Deep Learning Trends</p>
              <p className="text-xs text-neutral-500">Softpro India / 2025 (Feb)</p>
            </div>
            <div>
              <p className="font-bold text-neutral-800 dark:text-neutral-200">Academic Research Writing</p>
              <p className="text-xs text-neutral-500">Teaching Learning Centre, Ramanujan College (DU)</p>
            </div>
            <div>
              <p className="font-bold text-neutral-800 dark:text-neutral-200">Faculty Induction & Orientation</p>
              <p className="text-xs text-neutral-500">28-Day Comprehensive Programme / 2023</p>
            </div>
            <div>
              <p className="font-bold text-neutral-800 dark:text-neutral-200">Microsoft Azure AI Fundamentals</p>
              <p className="text-xs text-neutral-500">Official Microsoft Workshop / 2023</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2018",
      content: (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="text-green-500" size={24} />
            <h4 className="text-xl md:text-2xl font-bold dark:text-white">UGC NET Qualification</h4>
          </div>
          <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base leading-relaxed">
            Successfully qualified the <strong>National Eligibility Test (NET)</strong> in <strong>Computer Science and Applications</strong>, conducting body: UGC.
          </p>
        </div>
      ),
    },
    {
      title: "2012",
      content: (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Award className="text-orange-500" size={24} />
            <h4 className="text-xl md:text-2xl font-bold dark:text-white">Master of Technology (M.Tech.)</h4>
          </div>
          <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base mb-2">
            Specialization in <strong>Software Engineering</strong> from Gautam Buddh Technical University (GBTU), Lucknow.
          </p>
          <div className="inline-block px-3 py-1 bg-orange-500/10 border border-orange-500/20 rounded-lg">
             <span className="text-xs font-bold text-orange-500 tracking-wider">FIRST DIVISION WITH HONORS</span>
          </div>
        </div>
      ),
    },
    {
      title: "2000 - 2001",
      content: (
        <div>
          <div className="flex flex-col gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <BookOpen className="text-cyan-500" size={20} />
                <h4 className="text-lg font-bold dark:text-white">Master of Computer Applications (MCA)</h4>
              </div>
              <p className="text-xs text-neutral-500">Gurukul Kangri Vishwavidyalaya / 2001</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <School className="text-cyan-500" size={20} />
                <h4 className="text-lg font-bold dark:text-white">Advanced Diploma in NCC</h4>
              </div>
              <p className="text-xs text-neutral-500">NIIT / 2000</p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 italic">Network-Centered Computing</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "1992 - 1997",
      content: (
        <div>
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-bold dark:text-white">Bachelor of Science (B.Sc.)</h4>
              <p className="text-xs text-neutral-500 mb-2">MJPRU, Bareilly / 1997</p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-snug">
                Subjects: Physics, Chemistry, Mathematics. Graduated in First Division.
              </p>
            </div>
            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
               <h4 className="text-lg font-bold dark:text-white">Secondary Education</h4>
               <p className="text-xs text-neutral-500">U.P. Board / 1992 - 1994</p>
               <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-snug mt-1">
                 Completed Intermediate (10+2) in 1994 and Matriculation in 1992, both with First Division honors.
               </p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <SectionLayout id="education" backgroundVariant="dotted">
      <Timeline data={data} />
    </SectionLayout>
  );
}
