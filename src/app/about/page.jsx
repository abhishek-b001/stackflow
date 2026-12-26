import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-6 px-4 pb-20 pt-36">
      <h1 className="text-3xl font-bold">About RiverFlow</h1>
      <p className="text-neutral-300">
        RiverFlow is a developer Q&amp;A community built with Next.js and
        Appwrite where developers ask questions, share answers, vote on helpful
        solutions, and build reputation.
      </p>
      <div>
        <Link
          href="/questions"
          className="text-orange-500 hover:text-orange-400"
        >
          Browse Questions &rarr;
        </Link>
      </div>
    </div>
  );
}
