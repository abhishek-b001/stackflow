"use client";

import { tablesDB } from "@/models/client/config";
import { db, voteCollection } from "@/models/name";
import { useAuthStore } from "@/store/Auth";
import { cn } from "@/lib/utils";
import {
  IconCaretDownFilled,
  IconCaretUpFilled,
} from "@tabler/icons-react";
import { Query } from "appwrite";
import { useRouter } from "next/navigation";
import React from "react";

const VoteButtons = ({ type, id, upvotes, downvotes, className }) => {
  const [votedRow, setVotedRow] = React.useState();
  const [voteResult, setVoteResult] = React.useState(
    upvotes.total - downvotes.total,
  );
  const { user } = useAuthStore();
  const router = useRouter();

  React.useEffect(() => {
    let cancelled = false;

    const loadVote = async () => {
      if (!user) return;
      const response = await tablesDB.listRows({
        databaseId: db,
        tableId: voteCollection,
        queries: [
          Query.equal("type", type),
          Query.equal("typeId", id),
          Query.equal("votedById", user.$id),
        ],
      });
      if (!cancelled) setVotedRow(response.rows[0] || null);
    };

    loadVote();
    return () => {
      cancelled = true;
    };
  }, [user, id, type]);

  const toggleVote = async (voteStatus) => {
    if (!user) {
      router.push("/login");
      return;
    }
    if (votedRow === undefined) return;

    try {
      const response = await fetch("/api/vote", {
        method: "POST",
        body: JSON.stringify({
          votedById: user.$id,
          voteStatus,
          type,
          typeId: id,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw result;

      setVoteResult(result.data.voteResult);
      setVotedRow(result.data.document);
    } catch (error) {
      window.alert(error?.message || "Something went wrong");
    }
  };

  return (
    <div className={cn("flex shrink-0 flex-col items-center justify-start gap-y-4", className)}>
      <button
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 bg-white p-1 text-slate-600 duration-200 hover:bg-blue-50",
          votedRow?.voteStatus === "upvoted"
            ? "border-blue-600 text-blue-600"
            : "",
        )}
        onClick={() => toggleVote("upvoted")}
      >
        <IconCaretUpFilled />
      </button>
      <span>{voteResult}</span>
      <button
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 bg-white p-1 text-slate-600 duration-200 hover:bg-blue-50",
          votedRow?.voteStatus === "downvoted"
            ? "border-blue-600 text-blue-600"
            : "",
        )}
        onClick={() => toggleVote("downvoted")}
      >
        <IconCaretDownFilled />
      </button>
    </div>
  );
};

export default VoteButtons;
