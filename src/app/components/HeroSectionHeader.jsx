"use client";

import IconCloud from "@/components/magicui/icon-cloud";
import Particles from "@/components/magicui/particles";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { useAuthStore } from "@/store/Auth";
import Link from "next/link";

// just for SEO
const slugs = [
  "typescript",
  "javascript",
  "dart",
  "java",
  "react",
  "flutter",
  "android",
  "html5",
  "css3",
  "nodedotjs",
  "express",
  "nextdotjs",
  "prisma",
  "amazonaws",
  "postgresql",
  "firebase",
  "nginx",
  "vercel",
  "testinglibrary",
  "jest",
  "cypress",
  "docker",
  "git",
  "jira",
  "github",
  "gitlab",
  "visualstudiocode",
  "androidstudio",
  "sonarqube",
  "figma",
];

const HeroSectionHeader = () => {
  const { session } = useAuthStore();

  return (
    <div className="container mx-auto px-4">
      <Particles
        className="fixed inset-0 h-full w-full"
        quantity={500}
        ease={100}
        color="#2563EB"
        refresh
      />
      <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex items-center justify-center">
          <div className="space-y-4 text-center">
            <h1 className="pointer-events-none z-10 whitespace-pre-wrap bg-gradient-to-r from-[#040874] via-[#3136b3] to-[#040874] bg-clip-text text-center text-7xl font-bold leading-none tracking-tighter text-transparent">
              StackFlow
            </h1>
            <p className="text-center text-xl font-serif leading-none tracking-tighter text-slate-700">
              Having a question in mind? Ask here, and get answers from the
              community.
            </p>

            <div className="flex justify-center text-slate-700">
              <p className="rounded-2xl border border-blue-100 bg-white/80 p-2 text-center text-[12px] tracking-wide shadow-lg shadow-pink-500/25 backdrop-blur-sm sm:text-[14px]">
                A StackOverflow Clone{" "}
                <span className="italic font-bold">built with love.</span>
              </p>
            </div>

            <div className="flex items-center justify-center gap-4">
              {session ? (
                <Link href="/questions/ask">
                  <ShimmerButton
                    background="rgba(37, 99, 235, 1)"
                    className="!bg-blue-600 shadow-xl shadow-blue-500/25"
                  >
                    <span className="whitespace-pre-wrap text-center text-[16px] font-medium leading-none tracking-tight text-white lg:text-lg">
                      Ask a question
                    </span>
                  </ShimmerButton>
                </Link>
              ) : (
                <>
                  <Link href="/register">
                    <ShimmerButton
                      background="rgba(37, 99, 235, 1)"
                      className="shadow-xl bg-[#2563EB]! shadow-blue-500/25"
                    >
                      <span className="whitespace-pre-wrap text-center text-[16px] font-medium leading-none tracking-tight text-white lg:text-lg">
                        Sign up
                      </span>
                    </ShimmerButton>
                  </Link>
                  <Link
                    href="/login"
                    className="relative rounded-full border border-slate-300 px-8 py-2.5 font-medium text-slate-700 transition-colors hover:bg-white/80"
                  >
                    <span>Login</span>
                    <span className="absolute inset-x-0 -bottom-px mx-auto h-px w-1/2 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="relative flex max-w-[36rem] items-center justify-center overflow-hidden">
            <IconCloud iconSlugs={slugs} showControl={false} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSectionHeader;
