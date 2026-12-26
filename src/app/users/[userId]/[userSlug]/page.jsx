import { tablesDB, users } from "@/models/server/config";
import React from "react";
import { MagicCard } from "@/components/magicui/magic-card";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { answerCollection, db, questionCollection } from "@/models/name";
import { Query } from "node-appwrite";

const Page = async ({ params }) => {
  params = await params;
  const [user, questions, answers] = await Promise.all([
    users.get({ userId: params.userId }),
    tablesDB.listRows({
      databaseId: db,
      tableId: questionCollection,
      queries: [
        Query.equal("authorId", params.userId),
        Query.limit(1), // for optimization
      ],
    }),
    tablesDB.listRows({
      databaseId: db,
      tableId: answerCollection,
      queries: [
        Query.equal("authorId", params.userId),
        Query.limit(1), // for optimization
      ],
    }),
  ]);

  return (
    <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-3">
      <MagicCard className="w-full cursor-pointer overflow-hidden rounded-xl shadow-2xl">
        <div className="flex min-h-[200px] w-full flex-col items-center justify-center gap-4 p-8 text-center">
          <h2 className="text-xl font-medium text-neutral-300">Reputation</h2>
          <p className="whitespace-nowrap text-5xl font-semibold text-white">
            <NumberTicker value={user.prefs?.reputation ?? 0} />
          </p>
        </div>
      </MagicCard>
      <MagicCard className="w-full cursor-pointer overflow-hidden rounded-xl shadow-2xl">
        <div className="flex min-h-[200px] w-full flex-col items-center justify-center gap-4 p-8 text-center">
          <h2 className="text-xl font-medium text-neutral-300">
            Questions asked
          </h2>
          <p className="whitespace-nowrap text-5xl font-semibold text-white">
            <NumberTicker value={questions.total} />
          </p>
        </div>
      </MagicCard>
      <MagicCard className="w-full cursor-pointer overflow-hidden rounded-xl shadow-2xl">
        <div className="flex min-h-[200px] w-full flex-col items-center justify-center gap-4 p-8 text-center">
          <h2 className="text-xl font-medium text-neutral-300">
            Answers given
          </h2>
          <p className="whitespace-nowrap text-5xl font-semibold text-white">
            <NumberTicker value={answers.total} />
          </p>
        </div>
      </MagicCard>
    </div>
  );
};

export default Page;
