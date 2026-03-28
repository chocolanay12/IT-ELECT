"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { Section } from "@/components/common/Section";

export function Hero() {
  const fullName = "Bern Justin Tajanlangit";

  return (
    <Section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* LEFT TEXT */}
        <div className="space-y-3 text-center md:text-left">
          {/* "Hello, I’m" on top */}
          <p className="text-2xl md:text-3xl font-semibold">Hello, I’m</p>

          {/* Name below */}
          <h1 className="text-4xl md:text-5xl font-bold">
            {fullName}
          </h1>

          <p className="text-lg text-muted-foreground">
            IT Student
          </p>

          <div className="flex gap-4 justify-center md:justify-start">
            <Link href="#projects">
              <Button size="lg">
                View Projects
              </Button>
            </Link>

            <Link href="mailto:hello@example.com">
              <Button variant="outline" size="lg">
                <Mail className="mr-2 h-4 w-4" />
                Email
              </Button>
            </Link>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center">
          <div className="w-[250px] h-[250px] border rounded-md flex items-center justify-center">
            <Image
              src="/bj.jpg"
              alt="Profile"
              width={250}
              height={250}
              className="object-cover w-full h-full rounded-md"
            />
          </div>
        </div>

      </div>
    </Section>
  );
}