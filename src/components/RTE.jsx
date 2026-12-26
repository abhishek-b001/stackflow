"use client";

import dynamic from "next/dynamic";
import Editor from "@uiw/react-md-editor";
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";

const RTE = dynamic(
  () => import("@uiw/react-md-editor").then((module) => module.default),
  { ssr: false },
);

export const MarkdownPreview = Editor.Markdown;

export default RTE;
