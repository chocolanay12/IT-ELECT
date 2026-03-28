"use client";

import { Section } from "@/components/common/Section";
import Image from "next/image";
import { FaHtml5, FaCss3Alt, FaJs } from "react-icons/fa";

export function AboutHero() {
  return (
    <Section className="py-20">

      <div className="max-w-5xl mx-auto space-y-16">

        {/* ── ABOUT ME ── */}
        <div className="bg-white dark:bg-zinc-900 border rounded-xl p-8 shadow-sm">

          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">

            {/* IMAGE */}
            <div className="w-40 h-40 rounded-xl overflow-hidden border shadow-sm">
              <Image
                src="/bj.jpg"
                alt="Profile"
                width={160}
                height={160}
                className="object-cover w-full h-full"
              />
            </div>

            {/* TEXT */}
            <div className="flex-1 space-y-4 text-center md:text-left">
              <h2 className="text-2xl font-semibold">About Me</h2>

              <p className="text-muted-foreground text-sm leading-relaxed">
                Hi! I'm Bern Justin, an IT student passionate about building
                simple and useful applications.
              </p>

              <p className="text-muted-foreground text-sm leading-relaxed">
                I enjoy learning programming, exploring new tools, and improving
                my development skills.
              </p>
            </div>

          </div>
        </div>

        {/* ── SKILLS ── */}
        <div>
          <h3 className="text-xl font-semibold mb-8">Skills / Tools</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* HTML */}
            <div className="bg-white dark:bg-zinc-900 border rounded-xl p-6 text-center shadow-sm hover:shadow-md transition">
              <FaHtml5 className="text-5xl text-orange-500 mx-auto mb-4" />
              <p className="text-sm font-medium">HTML</p>
            </div>

            {/* CSS */}
            <div className="bg-white dark:bg-zinc-900 border rounded-xl p-6 text-center shadow-sm hover:shadow-md transition">
              <FaCss3Alt className="text-5xl text-blue-500 mx-auto mb-4" />
              <p className="text-sm font-medium">CSS</p>
            </div>

            {/* JS */}
            <div className="bg-white dark:bg-zinc-900 border rounded-xl p-6 text-center shadow-sm hover:shadow-md transition">
              <FaJs className="text-5xl text-yellow-400 mx-auto mb-4" />
              <p className="text-sm font-medium">JavaScript</p>
            </div>

          </div>
        </div>

        {/* ── EXPERIENCE ── */}
        <div>
          <h3 className="text-xl font-semibold mb-8">My Experience</h3>

          <div className="space-y-8">

            {/* EXPERIENCE ITEM */}
            <div className="flex gap-5 items-start">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div className="w-[2px] h-full bg-zinc-300"></div>
              </div>

              <div className="bg-white dark:bg-zinc-900 border rounded-lg p-4 shadow-sm w-full">
                <p className="text-sm font-semibold">Frontend Practice Projects</p>
                <p className="text-xs text-muted-foreground">
                  Built simple websites using HTML, CSS, and JavaScript to improve UI skills.
                </p>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div className="w-[2px] h-full bg-zinc-300"></div>
              </div>

              <div className="bg-white dark:bg-zinc-900 border rounded-lg p-4 shadow-sm w-full">
                <p className="text-sm font-semibold">School Projects</p>
                <p className="text-xs text-muted-foreground">
                  Developed small systems and applications as part of coursework.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* ── EDUCATION ── */}
        <div>
          <h3 className="text-xl font-semibold mb-8">Educational Attainment</h3>

          <div className="bg-white dark:bg-zinc-900 border rounded-lg p-6 shadow-sm">
            <p className="text-sm font-semibold">
              College
            </p>
            <p className="text-xs text-muted-foreground">
              Cordova Public College • 2022 - Present
            </p>
          </div>
           <div className="bg-white dark:bg-zinc-900 border rounded-lg p-6 shadow-sm">
            <p className="text-sm font-semibold">
              Senior HighSchool 
            </p>
            <p className="text-xs text-muted-foreground">
              Cordova National High School • 2022-2023
            </p>
          </div>
           <div className="bg-white dark:bg-zinc-900 border rounded-lg p-6 shadow-sm">
            <p className="text-sm font-semibold">
              Junior HighSchool 
            </p>
            <p className="text-xs text-muted-foreground">
              Cordova National High School • 2021-2022
            </p>
          </div>
           <div className="bg-white dark:bg-zinc-900 border rounded-lg p-6 shadow-sm">
            <p className="text-sm font-semibold">
              Elementary School 
            </p>
            <p className="text-xs text-muted-foreground">
              Cordova Central School • 2016-17
            </p>
          </div>
          
        </div>

        {/* ── FOOTER ── */}
        <div className="border-t pt-6 text-center text-sm text-muted-foreground">
          Social Links | Email | Phone | © 2026
        </div>

      </div>
    </Section>
  );
}