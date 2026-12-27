"use client";

import { avatars } from "@/models/client/config";
import { useAuthStore } from "@/store/Auth";
import slugify from "@/utils/slugify";
import { IconTrash } from "@tabler/icons-react";
import Link from "next/link";
import React from "react";
import Comments from "./Comments";
import RTE, { MarkdownPreview } from "./RTE";
import VoteButtons from "./VoteButtons";

const Answers = ({ answers: initialAnswers, questionId }) => {
  const [answers, setAnswers] = React.useState(initialAnswers);
  const [newAnswer, setNewAnswer] = React.useState("");
  const { user } = useAuthStore();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!newAnswer || !user) return;

    try {
      const response = await fetch("/api/answer", {
        method: "POST",
        body: JSON.stringify({
          questionId,
          answer: newAnswer,
          authorId: user.$id,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw result;

      const answer = result.data;
      setNewAnswer("");
      setAnswers((previous) => ({
        total: previous.total + 1,
        rows: [
          {
            ...answer,
            author: {
              $id: user.$id,
              name: user.name,
              reputation: user.prefs?.reputation,
            },
            upvotesDocuments: { rows: [], total: 0 },
            downvotesDocuments: { rows: [], total: 0 },
            comments: { rows: [], total: 0 },
          },
          ...previous.rows,
        ],
      }));
    } catch (error) {
      window.alert(error?.message || "Error creating answer");
    }
  };

  const deleteAnswer = async (answerId) => {
    try {
      const response = await fetch("/api/answer", {
        method: "DELETE",
        body: JSON.stringify({ answerId }),
      });
      const result = await response.json();
      if (!response.ok) throw result;

      setAnswers((previous) => ({
        total: previous.total - 1,
        rows: previous.rows.filter((answer) => answer.$id !== answerId),
      }));
    } catch (error) {
      window.alert(error?.message || "Error deleting answer");
    }
  };

  return (
    <>
      <h2 className="mb-4 text-xl">{answers.total} Answers</h2>
      {answers.rows.map((answer) => (
        <div key={answer.$id} className="flex gap-4">
          <div className="flex shrink-0 flex-col items-center gap-4">
            <VoteButtons
              type="answer"
              id={answer.$id}
              upvotes={answer.upvotesDocuments}
              downvotes={answer.downvotesDocuments}
            />
            {user?.$id === answer.authorId ? (
              <button
                className="flex h-10 w-10 items-center justify-center rounded-full border border-red-500 p-1 text-red-500 duration-200 hover:bg-red-500/10"
                onClick={() => deleteAnswer(answer.$id)}
              >
                <IconTrash className="h-4 w-4" />
              </button>
            ) : null}
          </div>
          <div className="w-full overflow-auto">
            <MarkdownPreview className="rounded-xl p-4" source={answer.content} />
            <div className="mt-4 flex items-center justify-end gap-1">
              <picture>
                <img
                  src={
                    avatars.getInitials({
                      name: answer.author.name,
                      width: 36,
                      height: 36,
                    })
                  }
                  alt={answer.author.name}
                  className="rounded-lg"
                />
              </picture>
              <div className="block leading-tight">
                <Link
                  href={`/users/${answer.author.$id}/${slugify(answer.author.name)}`}
                  className="text-blue-700 hover:text-blue-800"
                >
                  {answer.author.name}
                </Link>
                <p>
                  <strong>{answer.author.reputation}</strong>
                </p>
              </div>
            </div>
            <Comments
              comments={answer.comments}
              className="mt-4"
              type="answer"
              typeId={answer.$id}
            />
            <hr className="my-4 border-blue-100" />
          </div>
        </div>
      ))}
      <hr className="my-4 border-blue-100" />
      <form onSubmit={handleSubmit} className="space-y-2">
        <h2 className="mb-4 text-xl">Your Answer</h2>
        <RTE value={newAnswer} onChange={(value) => setNewAnswer(value || "")} />
        <button className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700">
          Post Your Answer
        </button>
      </form>
    </>
  );
};

export default Answers;
