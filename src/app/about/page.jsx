import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-6 px-4 pb-20 pt-36">
      <h1 className="text-3xl font-bold">About Stackflow</h1>
      <p className="text-slate-600">
        Stackflow is a developer Q&amp;A community built with Next.js and
        Appwrite where developers ask questions, share answers, vote on helpful
        solutions, and build reputation.
      </p>
      <div>
        <Link
          href="/questions"
          className="font-medium text-blue-700 hover:text-blue-800"
        >
          Browse Questions &rarr;
        </Link>
      </div>
    </div>
  );
}
