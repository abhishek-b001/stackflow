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
        className={`${className} rounded-lg bg-white/10 px-2 py-0.5 duration-200 hover:bg-white/20`}
        onClick={prev}
        disabled={page <= 1}
      >
        Previous
      </button>
      <span>
        {page} of {totalPages || "1"}
      </span>
      <button
        className={`${className} rounded-lg bg-white/10 px-2 py-0.5 duration-200 hover:bg-white/20`}
        onClick={next}
        disabled={page >= totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
