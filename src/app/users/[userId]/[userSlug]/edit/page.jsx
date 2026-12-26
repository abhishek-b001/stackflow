"use client";

import { useAuthStore } from "@/store/Auth";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect } from "react";

const Page = () => {
  const { user, hydrated } = useAuthStore();
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    if (!hydrated) return;
    if (!user) {
      router.push("/login");
    } else if (user.$id !== params.userId) {
      router.push(`/users/${params.userId}/${params.userSlug}`);
    }
  }, [hydrated, user, params.userId, params.userSlug, router]);

  if (!hydrated || user?.$id !== params.userId) return null;

  return (
    <div className="container mx-auto space-y-4 px-4 pb-20 pt-32">
      <h1>Edit</h1>
      <h2>Homework</h2>
    </div>
  );
};

export default Page;
