import QuestionCard from "@/components/QuestionCard";
import {
  answerCollection,
  db,
  questionCollection,
  voteCollection,
} from "@/models/name";
import { tablesDB, users } from "@/models/server/config";
import { Query } from "node-appwrite";
import React from "react";

const LatestQuestions = async () => {
  const questions = await tablesDB.listRows({
    databaseId: db,
    tableId: questionCollection,
    queries: [Query.limit(5), Query.orderDesc("$createdAt")],
  });
  console.log("Fetched Questions:", questions);

  questions.rows = await Promise.all(
    questions.rows.map(async (ques) => {
      const [author, answers, votes] = await Promise.all([
        users.get({ userId: ques.authorId }),
        tablesDB.listRows({
          databaseId: db,
          tableId: answerCollection,
          queries: [
            Query.equal("questionId", ques.$id),
            Query.limit(1), // for optimization
          ],
        }),
        tablesDB.listRows({
          databaseId: db,
          tableId: voteCollection,
          queries: [
            Query.equal("type", "question"),
            Query.equal("typeId", ques.$id),
            Query.limit(1), // for optimization
          ],
        }),
      ]);

      return {
        ...ques,
        totalAnswers: answers.total,
        totalVotes: votes.total,
        author: {
          $id: author.$id,
          reputation: author.prefs.reputation,
          name: author.name,
        },
      };
    }),
  );

  console.log("Latest question");
  console.log(questions);
  return (
    <div className="space-y-6">
      {questions.documents.map((question) => (
        <QuestionCard key={question.$id} ques={question} />
      ))}
    </div>
  );
};

export default LatestQuestions;
