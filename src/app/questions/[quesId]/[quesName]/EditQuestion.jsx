"use client";

import { useAuthStore } from "@/store/Auth";
import slugify from "@/utils/slugify";
import { IconEdit } from "@tabler/icons-react";
import Link from "next/link";
import React from "react";

const EditQuestion = ({ questionId, questionTitle, authorId }) => {
  const { user } = useAuthStore();

  return user?.$id === authorId ? (
    <Link
      href={`/questions/${questionId}/${slugify(questionTitle)}/edit`}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 bg-white p-1 text-slate-600 duration-200 hover:bg-blue-50 hover:text-blue-700"
    >
      <IconEdit className="h-4 w-4" />
    </Link>
  ) : null;
};

export default EditQuestion;
