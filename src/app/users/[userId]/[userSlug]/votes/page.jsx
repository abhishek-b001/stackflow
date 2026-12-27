import Pagination from "@/components/Pagination";
import {
  answerCollection,
  db,
  questionCollection,
  voteCollection,
} from "@/models/name";
import { tablesDB } from "@/models/server/config";
import convertDateToRelativeTime from "@/utils/relativeTime";
import slugify from "@/utils/slugify";
import Link from "next/link";
import { Query } from "node-appwrite";
import React from "react";

const Page = async ({ params, searchParams }) => {
  params = await params;
  searchParams = await searchParams;
  searchParams.page ||= "1";

  const query = [
    Query.equal("votedById", params.userId),
    Query.orderDesc("$createdAt"),
    Query.offset((+searchParams.page - 1) * 25),
    Query.limit(25),
  ];

  if (searchParams.voteStatus)
    query.push(Query.equal("voteStatus", searchParams.voteStatus));

  const votes = await tablesDB.listRows({
    databaseId: db,
    tableId: voteCollection,
    queries: query,
  });

  votes.rows = await Promise.all(
    votes.rows.map(async (vote) => {
      const questionOfTypeQuestion =
        vote.type === "question"
          ? await tablesDB.getRow({
              databaseId: db,
              tableId: questionCollection,
              rowId: vote.typeId,
              queries: [Query.select(["title"])],
            })
          : null;

      if (questionOfTypeQuestion) {
        return {
          ...vote,
          question: questionOfTypeQuestion,
        };
      }

      const answer = await tablesDB.getRow({
        databaseId: db,
        tableId: answerCollection,
        rowId: vote.typeId,
      });
      const questionOfTypeAnswer = await tablesDB.getRow({
        databaseId: db,
        tableId: questionCollection,
        rowId: answer.questionId,
        queries: [Query.select(["title"])],
      });

      return {
        ...vote,
        question: questionOfTypeAnswer,
      };
    }),
  );

  return (
    <div className="px-4">
      <div className="mb-4 flex justify-between">
        <p>{votes.total} votes</p>
        <ul className="flex gap-1">
          <li>
            <Link
              href={`/users/${params.userId}/${params.userSlug}/votes`}
              className={`block w-full rounded-full px-3 py-0.5 duration-200 ${
              !searchParams.voteStatus ? "bg-blue-100 text-blue-800" : "text-slate-600 hover:bg-blue-50"
              }`}
            >
              All
            </Link>
          </li>
          <li>
            <Link
              href={`/users/${params.userId}/${params.userSlug}/votes?voteStatus=upvoted`}
              className={`block w-full rounded-full px-3 py-0.5 duration-200 ${
                searchParams?.voteStatus === "upvoted"
                ? "bg-blue-100 text-blue-800"
                : "text-slate-600 hover:bg-blue-50"
              }`}
            >
              Upvotes
            </Link>
          </li>
          <li>
            <Link
              href={`/users/${params.userId}/${params.userSlug}/votes?voteStatus=downvoted`}
              className={`block w-full rounded-full px-3 py-0.5 duration-200 ${
                searchParams?.voteStatus === "downvoted"
                ? "bg-blue-100 text-blue-800"
                : "text-slate-600 hover:bg-blue-50"
              }`}
            >
              Downvotes
            </Link>
          </li>
        </ul>
      </div>
      <div className="mb-4 max-w-3xl space-y-6">
        {votes.rows.map((vote) => (
          <div
            key={vote.$id}
            className="rounded-xl border border-blue-100 bg-white/85 p-4 shadow-sm duration-200 hover:bg-white"
          >
            <div className="flex">
              <p className="mr-4 shrink-0">{vote.voteStatus}</p>
              <p>
                <Link
                  href={`/questions/${vote.question.$id}/${slugify(vote.question.title)}`}
                  className="text-blue-700 hover:text-blue-800"
                >
                  {vote.question.title}
                </Link>
              </p>
            </div>
            <p className="text-right text-sm">
              {convertDateToRelativeTime(new Date(vote.$createdAt))}
            </p>
          </div>
        ))}
      </div>
      <Pagination total={votes.total} limit={25} />
    </div>
  );
};

export default Page;
