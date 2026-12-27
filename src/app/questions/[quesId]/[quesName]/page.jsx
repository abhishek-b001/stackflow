import Answers from "@/components/Answers";
import Comments from "@/components/Comments";
import { MarkdownPreview } from "@/components/RTE";
import VoteButtons from "@/components/VoteButtons";
import Particles from "@/components/magicui/particles";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { avatars } from "@/models/client/config";
import {
  answerCollection,
  db,
  voteCollection,
  questionCollection,
  commentCollection,
  questionAttachmentBucket,
} from "@/models/name";
import { tablesDB, users } from "@/models/server/config";
import { storage } from "@/models/client/config";
import convertDateToRelativeTime from "@/utils/relativeTime";
import slugify from "@/utils/slugify";
import Link from "next/link";
import { Query } from "node-appwrite";
import DeleteQuestion from "./DeleteQuestion";
import EditQuestion from "./EditQuestion";
import { TracingBeam } from "@/components/ui/tracing-beam";

const toPlain = (data) => JSON.parse(JSON.stringify(data));

const Page = async ({ params }) => {
  params = await params;
  const [question, answers, upvotes, downvotes, comments] = await Promise.all([
    tablesDB.getRow({
      databaseId: db,
      tableId: questionCollection,
      rowId: params.quesId,
    }),
    tablesDB.listRows({
      databaseId: db,
      tableId: answerCollection,
      queries: [
        Query.orderDesc("$createdAt"),
        Query.equal("questionId", params.quesId),
      ],
    }),
    tablesDB.listRows({
      databaseId: db,
      tableId: voteCollection,
      queries: [
        Query.equal("typeId", params.quesId),
        Query.equal("type", "question"),
        Query.equal("voteStatus", "upvoted"),
        Query.limit(1), // for optimization
      ],
    }),
    tablesDB.listRows({
      databaseId: db,
      tableId: voteCollection,
      queries: [
        Query.equal("typeId", params.quesId),
        Query.equal("type", "question"),
        Query.equal("voteStatus", "downvoted"),
        Query.limit(1), // for optimization
      ],
    }),
    tablesDB.listRows({
      databaseId: db,
      tableId: commentCollection,
      queries: [
        Query.equal("type", "question"),
        Query.equal("typeId", params.quesId),
        Query.orderDesc("$createdAt"),
      ],
    }),
  ]);

  // since it is dependent on the question, we fetch it here outside of the Promise.all
  const author = await users.get({ userId: question.authorId });
  [comments.rows, answers.rows] = await Promise.all([
    Promise.all(
      comments.rows.map(async (comment) => {
        const author = await users.get({ userId: comment.authorId });
        return {
          ...comment,
          author: {
            $id: author.$id,
            name: author.name,
            reputation: author.prefs.reputation,
          },
        };
      }),
    ),
    Promise.all(
      answers.rows.map(async (answer) => {
        const [author, comments, upvotes, downvotes] = await Promise.all([
          users.get({ userId: answer.authorId }),
          tablesDB.listRows({
            databaseId: db,
            tableId: commentCollection,
            queries: [
              Query.equal("typeId", answer.$id),
              Query.equal("type", "answer"),
              Query.orderDesc("$createdAt"),
            ],
          }),
          tablesDB.listRows({
            databaseId: db,
            tableId: voteCollection,
            queries: [
              Query.equal("typeId", answer.$id),
              Query.equal("type", "answer"),
              Query.equal("voteStatus", "upvoted"),
              Query.limit(1), // for optimization
            ],
          }),
          tablesDB.listRows({
            databaseId: db,
            tableId: voteCollection,
            queries: [
              Query.equal("typeId", answer.$id),
              Query.equal("type", "answer"),
              Query.equal("voteStatus", "downvoted"),
              Query.limit(1), // for optimization
            ],
          }),
        ]);

        comments.rows = await Promise.all(
          comments.rows.map(async (comment) => {
            const author = await users.get({ userId: comment.authorId });
            return {
              ...comment,
              author: {
                $id: author.$id,
                name: author.name,
                reputation: author.prefs.reputation,
              },
            };
          }),
        );

        return {
          ...answer,
          comments,
          upvotesDocuments: upvotes,
          downvotesDocuments: downvotes,
          author: {
            $id: author.$id,
            name: author.name,
            reputation: author.prefs.reputation,
          },
        };
      }),
    ),
  ]);

  return (
    <TracingBeam className="container pl-6">
      <Particles
        className="fixed inset-0 h-full w-full"
        quantity={500}
        ease={100}
        color="#93c5fd"
        refresh
      />
      <div className="relative mx-auto px-4 pb-20 pt-36">
        <div className="flex">
          <div className="w-full">
            <h1 className="mb-1 text-3xl font-bold">{question.title}</h1>
            <div className="flex gap-4 text-sm">
              <span>
                Asked {convertDateToRelativeTime(new Date(question.$createdAt))}
              </span>
              <span>Answer {answers.total}</span>
              <span>Votes {upvotes.total + downvotes.total}</span>
            </div>
          </div>
          <Link href="/questions/ask" className="ml-auto inline-block shrink-0">
            <ShimmerButton
              background="rgba(37, 99, 235, 1)"
              className="shadow-xl shadow-blue-500/20"
            >
              <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white dark:from-white dark:to-slate-900/10 lg:text-lg">
                Ask a question
              </span>
            </ShimmerButton>
          </Link>
        </div>
        <hr className="my-4 border-blue-100" />
        <div className="flex gap-4">
          <div className="flex shrink-0 flex-col items-center gap-4">
            <VoteButtons
              type="question"
              id={question.$id}
              className="w-full"
              upvotes={toPlain(upvotes)}
              downvotes={toPlain(downvotes)}
            />
            <EditQuestion
              questionId={question.$id}
              questionTitle={question.title}
              authorId={question.authorId}
            />
            <DeleteQuestion
              questionId={question.$id}
              authorId={question.authorId}
            />
          </div>
          <div className="w-full overflow-auto">
            <MarkdownPreview
              className="rounded-xl p-4"
              source={question.content}
            />
            <picture>
              <img
                src={storage.getFileView({
                  bucketId: questionAttachmentBucket,
                  fileId: question.attachmentId,
                })}
                alt={question.title}
                className="mt-3 rounded-lg"
              />
            </picture>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
              {question.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/questions?tag=${tag}`}
                  className="inline-block rounded-lg bg-blue-50 px-2 py-0.5 text-blue-700 duration-200 hover:bg-blue-100"
                >
                  #{tag}
                </Link>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-end gap-1">
              <picture>
                <img
                  src={
                    avatars.getInitials({
                      name: author.name,
                      width: 36,
                      height: 36,
                    })
                  }
                  alt={author.name}
                  className="rounded-lg"
                />
              </picture>
              <div className="block leading-tight">
                <Link
                  href={`/users/${author.$id}/${slugify(author.name)}`}
                  className="text-blue-700 hover:text-blue-800"
                >
                  {author.name}
                </Link>
                <p>
                  <strong>{author.prefs.reputation}</strong>
                </p>
              </div>
            </div>
            <Comments
              comments={toPlain(comments)}
              className="mt-4"
              type="question"
              typeId={question.$id}
            />
            <hr className="my-4 border-blue-100" />
          </div>
        </div>
        <Answers answers={toPlain(answers)} questionId={question.$id} />
      </div>
    </TracingBeam>
  );
};

export default Page;
