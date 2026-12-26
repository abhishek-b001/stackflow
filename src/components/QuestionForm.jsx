"use client";

import RTE from "@/components/RTE";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { tablesDB, storage } from "@/models/client/config";
import {
  db,
  questionAttachmentBucket,
  questionCollection,
} from "@/models/name";
import { useAuthStore } from "@/store/Auth";
import slugify from "@/utils/slugify";
import { IconX } from "@tabler/icons-react";
import { ID } from "appwrite";
import { useRouter } from "next/navigation";
import React from "react";

const LabelInputContainer = ({ children, className }) => (
  <div
    className={`relative flex w-full flex-col space-y-2 overflow-hidden rounded-xl border border-white/20 bg-slate-950 p-4 ${className || ""}`}
  >
    {children}
  </div>
);

const QuestionForm = ({ question }) => {
  const { user } = useAuthStore();
  const [tag, setTag] = React.useState("");
  const router = useRouter();
  const [formData, setFormData] = React.useState({
    title: String(question?.title || ""),
    content: String(question?.content || ""),
    authorId: user?.$id,
    tags: new Set(question?.tags || []),
    attachment: null,
  });
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const create = async () => {
    if (!formData.attachment) throw new Error("Please upload an image");

    const storageResponse = await storage.createFile({
      bucketId: questionAttachmentBucket,
      fileId: ID.unique(),
      file: formData.attachment,
    });

    const response = await tablesDB.createRow({
      databaseId: db,
      tableId: questionCollection,
      rowId: ID.unique(),
      data: {
        title: formData.title,
        content: formData.content,
        authorId: formData.authorId,
        tags: Array.from(formData.tags),
        attachmentId: storageResponse.$id,
      },
    });

    return response;
  };

  const update = async () => {
    if (!question) throw new Error("Please provide a question");

    let attachmentId = question.attachmentId;
    if (formData.attachment) {
      await storage.deleteFile({
        bucketId: questionAttachmentBucket,
        fileId: question.attachmentId,
      });

      const file = await storage.createFile({
        bucketId: questionAttachmentBucket,
        fileId: ID.unique(),
        file: formData.attachment,
      });
      attachmentId = file.$id;
    }

    return tablesDB.updateRow({
      databaseId: db,
      tableId: questionCollection,
      rowId: question.$id,
      data: {
        title: formData.title,
        content: formData.content,
        authorId: formData.authorId,
        tags: Array.from(formData.tags),
        attachmentId,
      },
    });
  };

  const submit = async (event) => {
    event.preventDefault();

    if (!formData.title || !formData.content || !formData.authorId) {
      setError("Please fill out all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = question ? await update() : await create();
      router.push(`/questions/${response.$id}/${slugify(formData.title)}`);
    } catch (submitError) {
      setError(submitError?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={submit}>
      {error && (
        <LabelInputContainer>
          <div className="text-center">
            <span className="text-red-500">{error}</span>
          </div>
        </LabelInputContainer>
      )}
      <LabelInputContainer>
        <Label htmlFor="title">
          Title Address
          <br />
          <small>
            Be specific and imagine you&apos;re asking a question to another person.
          </small>
        </Label>
        <Input
          id="title"
          name="title"
          placeholder="e.g. Is there an R function for finding the index of an element in a vector?"
          type="text"
          value={formData.title}
          onChange={(event) =>
            setFormData((previous) => ({ ...previous, title: event.target.value }))
          }
        />
      </LabelInputContainer>
      <LabelInputContainer>
        <Label htmlFor="content">
          What are the details of your problem?
          <br />
          <small>
            Introduce the problem and expand on what you put in the title. Minimum 20
            characters.
          </small>
        </Label>
        <RTE
          value={formData.content}
          onChange={(value) =>
            setFormData((previous) => ({ ...previous, content: value || "" }))
          }
        />
      </LabelInputContainer>
      <LabelInputContainer>
        <Label htmlFor="image">
          Image
          <br />
          <small>
            Add image to your question to make it more clear and easier to understand.
          </small>
        </Label>
        <Input
          id="image"
          name="image"
          accept="image/*"
          type="file"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            setFormData((previous) => ({ ...previous, attachment: file }));
          }}
        />
      </LabelInputContainer>
      <LabelInputContainer>
        <Label htmlFor="tag">
          Tags
          <br />
          <small>
            Add tags to describe what your question is about. Start typing to see
            suggestions.
          </small>
        </Label>
        <div className="flex w-full gap-4">
          <div className="w-full">
            <Input
              id="tag"
              name="tag"
              placeholder="e.g. (java c objective-c)"
              type="text"
              value={tag}
              onChange={(event) => setTag(event.target.value)}
            />
          </div>
          <button
            className="relative shrink-0 rounded-full border border-slate-600 bg-slate-700 px-8 py-2 text-sm text-white transition duration-200 hover:shadow-2xl hover:shadow-white/[0.1]"
            type="button"
            onClick={() => {
              if (tag.length === 0) return;
              setFormData((previous) => ({
                ...previous,
                tags: new Set([...previous.tags, tag]),
              }));
              setTag("");
            }}
          >
            <div className="absolute inset-x-0 -top-px mx-auto h-px w-1/2 bg-gradient-to-r from-transparent via-teal-500 to-transparent shadow-2xl" />
            <span className="relative z-20">Add</span>
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {Array.from(formData.tags).map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="group relative inline-block rounded-full bg-slate-800 p-px text-xs font-semibold leading-6 text-white no-underline shadow-2xl shadow-zinc-900">
                <span className="absolute inset-0 overflow-hidden rounded-full">
                  <span className="absolute inset-0 rounded-full bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(56,189,248,0.6)_0%,rgba(56,189,248,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </span>
                <div className="relative z-10 flex items-center space-x-2 rounded-full bg-zinc-950 px-4 py-0.5 ring-1 ring-white/10">
                  <span>{item}</span>
                  <button
                    onClick={() =>
                      setFormData((previous) => ({
                        ...previous,
                        tags: new Set(
                          Array.from(previous.tags).filter((value) => value !== item),
                        ),
                      }))
                    }
                    type="button"
                  >
                    <IconX size={12} />
                  </button>
                </div>
                <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-emerald-400/0 via-emerald-400/90 to-emerald-400/0 transition-opacity duration-500 group-hover:opacity-40" />
              </div>
            </div>
          ))}
        </div>
      </LabelInputContainer>
      <button
        className="inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-6 font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
        type="submit"
        disabled={loading}
      >
        {question ? "Update" : "Publish"}
      </button>
    </form>
  );
};

export default QuestionForm;
