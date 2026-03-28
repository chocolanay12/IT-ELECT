"use client";

import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/features/home/SectionHeader";
import { ChevronDown, ChevronUp } from "lucide-react";
import { skills } from "@/constants/skills";
import { education } from "@/constants/education";
import { useState } from "react";

export function Skills() {
  const [showAllSkills, setShowAllSkills] = useState(false);

  return (
    <Section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="px-6 lg:px-20">

        {/* 2-COLUMN LAYOUT */}
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* ================= LEFT: SKILLS ================= */}
          <div>
            <SectionHeading
              title="Skills & Technologies"
              description="Technologies I work with on a daily basis."
            >
              <button
                onClick={() => setShowAllSkills(prev => !prev)}
                className="flex items-center gap-1 text-xs font-semibold border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 hover:border-blue-500 hover:text-blue-500 transition"
              >
                {showAllSkills ? (
                  <>
                    <ChevronUp className="h-4 w-4" /> Show Less
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-4 w-4" /> Show More
                  </>
                )}
              </button>
            </SectionHeading>

            <h3 className="font-semibold text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-4">
              Tech Stack
            </h3>

            {/* Frontend */}
            <h2 className="font-medium mt-3 mb-1 text-gray-700 dark:text-gray-200">Frontend</h2>
            <div className="flex flex-wrap gap-3 mb-4">
              {(showAllSkills
                ? skills.filter(s => s.type === "Frontend")
                : skills.filter(s => s.type === "Frontend").slice(0, 4)
              ).map(skill => (
                <span
                  key={skill.name}
                  className="px-3 py-1 text-sm font-medium bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm hover:bg-blue-50 dark:hover:bg-blue-900 hover:text-blue-600 transition"
                >
                  {skill.name}
                </span>
              ))}
            </div>

            {/* Expanded */}
            {showAllSkills && (
              <>
                <h2 className="font-medium mt-3 mb-1 text-gray-700 dark:text-gray-200">Backend</h2>
                <div className="flex flex-wrap gap-3 mb-4">
                  {skills.filter(s => s.type === "Backend").map(skill => (
                    <span
                      key={skill.name}
                      className="px-3 py-1 text-sm font-medium bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm hover:bg-blue-50 dark:hover:bg-blue-900 hover:text-blue-600 transition"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>

                <h2 className="font-medium mt-3 mb-1 text-gray-700 dark:text-gray-200">Database</h2>
                <div className="flex flex-wrap gap-3 mb-4">
                  {skills.filter(s => s.type === "Database").map(skill => (
                    <span
                      key={skill.name}
                      className="px-3 py-1 text-sm font-medium bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm hover:bg-blue-50 dark:hover:bg-blue-900 hover:text-blue-600 transition"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* ================= RIGHT: EDUCATION ================= */}
          <div>
            <SectionHeading
              title="Education Background"
              description="My academic journey and qualifications."
            />

            <div className="space-y-6 mt-4">
              {education.map((item, index) => (
                <div key={index} className="flex flex-col bg-white dark:bg-gray-800 p-4 rounded-md shadow-sm hover:shadow-md transition">
                  <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{item.level}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{item.school}</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">{item.period}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </Section>
  );
}