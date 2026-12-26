"use client";

import QuestionForm from "@/components/QuestionForm";
import { useAuthStore } from "@/store/Auth";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

const AskQuestionPage = () => {
  const { user, hydrated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (hydrated && !user) {
      router.push("/login");
    }
  }, [hydrated, user, router]);

  if (!hydrated) {
    return (
      <div className="container mx-auto px-4 pb-20 pt-32">
        <p className="text-neutral-400">Loading...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="block pb-20 pt-32">
      <div className="container mx-auto px-4">
        <h1 className="mb-10 mt-4 text-2xl font-bold">Ask a public question</h1>

        <div className="flex flex-wrap md:flex-row-reverse">
          <div className="w-full md:w-1/3" />
          <div className="w-full md:w-2/3">
            <QuestionForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AskQuestionPage;
