import Link from "next/link";
import { avatars } from "@/models/client/config";
import slugify from "@/utils/slugify";
import convertDateToRelativeTime from "@/utils/relativeTime";

const QuestionCard = ({ ques }) => (
  <div className="relative flex flex-col gap-4 overflow-hidden rounded-xl border border-blue-100 bg-white/85 p-4 shadow-sm shadow-slate-900/5 duration-200 hover:border-blue-200 hover:bg-white sm:flex-row">
    <div className="relative shrink-0 text-sm sm:text-right">
      <p>{ques.totalVotes} votes</p>
      <p>{ques.totalAnswers} answers</p>
    </div>
    <div className="relative w-full">
      <Link
        href={`/questions/${ques.$id}/${slugify(ques.title)}`}
        className="font-medium text-blue-700 duration-200 hover:text-blue-800"
      >
        <h2 className="text-xl">{ques.title}</h2>
      </Link>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        {ques.tags.map((tag) => (
          <Link
            key={tag}
            href={`/questions?tag=${tag}`}
            className="inline-block rounded-lg bg-blue-50 px-2 py-0.5 text-blue-700 duration-200 hover:bg-blue-100"
          >
            #{tag}
          </Link>
        ))}
        <div className="ml-auto flex items-center gap-1">
          <picture>
            <img
              src={
                avatars.getInitials({
                  name: ques.author.name,
                  width: 24,
                  height: 24,
                })
              }
              alt={ques.author.name}
              className="rounded-lg"
            />
          </picture>
          <Link
            href={`/users/${ques.author.$id}/${slugify(ques.author.name)}`}
            className="text-blue-700 hover:text-blue-800"
          >
            {ques.author.name}
          </Link>
          <strong>&quot;{ques.author.reputation}&quot;</strong>
        </div>
        <span>asked {convertDateToRelativeTime(new Date(ques.$createdAt))}</span>
      </div>
    </div>
  </div>
);

export default QuestionCard;
