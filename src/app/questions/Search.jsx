"use client";

import { Input } from "@/components/ui/input";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const Search = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [search, setSearch] = useState(searchParams.get("search") || "");

  useEffect(() => {
    function searchfn() {
      setSearch(() => searchParams.get("search") || "");
    }
    searchfn();
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("search", search);
    router.push(`${pathname}?${newSearchParams}`);
  };

  return (
    <form className="flex w-full flex-row gap-4" onSubmit={handleSearch}>
      <Input
        type="text"
        placeholder="Search questions"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-lg border-none bg-white/95 px-4 py-5 text-slate-900  shadow-slate-900/10 backdrop-blur-xl focus:outline-none focus:ring-0 shadow-[0_0_15px_rgba(0,0,0,0.15)]"
      />
      <button className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700">
        Search
      </button>
    </form>
  );
};

export default Search;
