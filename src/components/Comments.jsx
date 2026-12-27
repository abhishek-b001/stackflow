"use client";

import { tablesDB } from "@/models/client/config";
import { commentCollection, db } from "@/models/name";
import { useAuthStore } from "@/store/Auth";
import { cn } from "@/lib/utils";
import convertDateToRelativeTime from "@/utils/relativeTime";
import slugify from "@/utils/slugify";
import { IconTrash } from "@tabler/icons-react";
import { ID } from "appwrite";
import Link from "next/link";
import React from "react";

const Comments = ({ comments: initialComments, type, typeId, className }) => {
  const [comments, setComments] = React.useState(initialComments);
  const [newComment, setNewComment] = React.useState("");
  const { user } = useAuthStore();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!newComment || !user) return;

    try {
      const response = await tablesDB.createRow({
        databaseId: db,
        tableId: commentCollection,
        rowId: ID.unique(),
        data: {
          content: newComment,
          authorId: user.$id,
          type,
          typeId,
        },
      });

      setNewComment("");
      setComments((previous) => ({
        total: previous.total + 1,
        rows: [{ ...response, author: user }, ...previous.rows],
      }));
    } catch (error) {
      window.alert(error?.message || "Error creating comment");
    }
  };

  const deleteComment = async (commentId) => {
    try {
      await tablesDB.deleteRow({
        databaseId: db,
        tableId: commentCollection,
        rowId: commentId,
      });

      setComments((previous) => ({
        total: previous.total - 1,
        rows: previous.rows.filter((comment) => comment.$id !== commentId),
      }));
    } catch (error) {
      window.alert(error?.message || "Error deleting comment");
    }
  };

  return (
    <div className={cn("flex flex-col gap-2 pl-4", className)}>
      {comments.rows.map((comment) => (
        <React.Fragment key={comment.$id}>
          <hr className="border-blue-100" />
          <div className="flex gap-2">
            <p className="text-sm">
              {comment.content} -{" "}
              <Link
                href={`/users/${comment.authorId}/${slugify(comment.author.name)}`}
                className="text-blue-700 hover:text-blue-800"
              >
                {comment.author.name}
              </Link>{" "}
              <span className="opacity-60">
                {convertDateToRelativeTime(new Date(comment.$createdAt))}
              </span>
            </p>
            {user?.$id === comment.authorId ? (
              <button
                onClick={() => deleteComment(comment.$id)}
                className="shrink-0 text-red-500 hover:text-red-600"
              >
                <IconTrash className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </React.Fragment>
      ))}
      <hr className="border-blue-100" />
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <textarea
          className="w-full rounded-md border border-blue-100 bg-white p-2 text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
          rows={1}
          placeholder="Add a comment..."
          value={newComment}
          onChange={(event) => setNewComment(event.target.value)}
        />
        <button className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700">
          Add Comment
        </button>
      </form>
    </div>
  );
};

export default Comments;
