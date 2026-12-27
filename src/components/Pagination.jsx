"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const Pagination = ({ className, total, limit }) => {
  const searchParams = useSearchParams();
  const page = Math.max(
    1,
    Number.parseInt(searchParams.get("page") || "1", 10) || 1,
  );
  const totalPages = Math.ceil(total / limit);
  const router = useRouter();
  const pathname = usePathname();

  const navigateToPage = (pageNumber) => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("page", String(pageNumber));
    router.push(`${pathname}?${newSearchParams}`);
  };

  const prev = () => {
    if (page <= 1) return;
    navigateToPage(page - 1);
  };

  const next = () => {
    if (page >= totalPages) return;
    navigateToPage(page + 1);
  };

  return (
    <div className="flex items-center justify-center gap-4">
      <button
        className={`${className} rounded-lg border border-blue-100 bg-white px-3 py-1 text-slate-700 shadow-sm duration-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50`}
        onClick={prev}
        disabled={page <= 1}
      >
        Previous
      </button>
      <span>
        {page} of {totalPages || "1"}
      </span>
      <button
        className={`${className} rounded-lg border border-blue-100 bg-white px-3 py-1 text-slate-700 shadow-sm duration-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50`}
        onClick={next}
        disabled={page >= totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
